import { Camera, Node, RenderTarget, TextureNode, UniformNode } from "three/webgpu";

export interface SSRNodeOptions {
    /**
     * - When `false`, traces a single mirror reflection and softens roughness with a blur pass (first-generation SSR). When `true`, varies the reflection direction per pixel with stochastic GGX rays (second-generation SSR); higher quality on rough/glossy surfaces but noisier, so it expects a temporal/spatial denoiser downstream.
     */
    stochastic?: boolean | undefined;
    /**
     * - Per-pixel metalness. Only used when `stochastic=false` with `reflectNonMetals=false` for the non-metal early-out.
     */
    metalnessNode?: Node<"float"> | undefined;
    /**
     * - Per-pixel roughness. Drives GGX sampling and the blur mip selection.
     */
    roughnessNode?: Node<"float"> | undefined;
    /**
     * - Only used when `stochastic=false`. When `false`, non-metallic surfaces are discarded for a noticeable performance gain; set `true` to also reflect dielectrics (e.g. marble, polished wood, plastic).
     */
    reflectNonMetals?: boolean | undefined;
    /**
     * - Sub-step binary-search refinement of detected hits. Compile-time constant (baked into the shader at construction).
     */
    binaryRefine?: boolean | undefined;
    /**
     * - Camera the scene is rendered with. Inferred from the color pass when omitted.
     */
    camera?: Camera | undefined;
}

/**
 * Post processing node for computing screen space reflections (SSR).
 *
 * Outputs the reflected radiance premultiplied by its coverage, with the coverage in alpha and no BRDF
 * applied, for `builtinIndirectSpecularContext()`. Trace a `reprojectedBeauty()` to run before the beauty pass.
 *
 * Reference: {@link https://lettier.github.io/3d-game-shaders-for-beginners/screen-space-reflection.html}
 *
 * @augments Node
 * @three_import import { ssr } from 'three/addons/tsl/display/SSRNode.js';
 */
declare class SSRNode extends Node<"vec4"> {
    /**
     * Constructs a new SSR node.
     *
     * @param {Node<vec4>} colorNode - The node that represents the beauty pass.
     * @param {Node<float>} depthNode - A node that represents the beauty pass's depth.
     * @param {Node<vec3>} normalNode - A node that represents the beauty pass's unit view-space normals.
     * @param {SSRNodeOptions} [options] - Optional inputs for material data.
     */
    constructor(
        colorNode: Node<"vec4">,
        depthNode: Node<"float"> | Node<"vec4">,
        normalNode: Node<"vec3">,
        options?: SSRNodeOptions,
    );
    /**
     * When `true`, the reflection direction is varied per pixel with stochastic GGX rays
     * (second-generation SSR). When `false`, a single mirror reflection is traced and
     * roughness is softened with a blur pass (first-generation SSR).
     *
     * @type {boolean}
     */
    stochastic: boolean;
    /**
     * The node that represents the beauty pass.
     *
     * @type {Node<vec4>}
     */
    colorNode: Node<"vec4">;
    /**
     * A node that represents the beauty pass's depth.
     *
     * @type {Node<float>}
     */
    depthNode: Node<"float"> | Node<"vec4">;
    /**
     * A node that represents the beauty pass's normals.
     *
     * @type {Node<vec3>}
     */
    normalNode: Node<"vec3">;
    /**
     * Per-pixel metalness for the non-metal early-out of the mirror path. When `null`,
     * the shader treats surfaces as non-metallic.
     *
     * @type {?Node<float>}
     */
    metalnessNode: Node<"float"> | null;
    /**
     * Per-pixel roughness, used to drive the GGX reflection sampling and the blur mip
     * selection. When `null`, the shader treats surfaces as fully smooth.
     *
     * @type {?Node<float>}
     */
    roughnessNode: Node<"float"> | null;
    /**
     * The resolution scale. Valid values are in the range
     * `[0,1]`. `1` means best quality but also results in
     * more computational overhead. Setting to `0.5` means
     * the effect is computed in half-resolution.
     *
     * @type {number}
     * @default 1
     */
    resolutionScale: number;
    /**
     * Controls how far a fragment can reflect. Increasing this value result in more
     * computational overhead but also increases the reflection distance.
     *
     * @type {UniformNode<float>}
     */
    maxDistance: UniformNode<"float">;
    /**
     * Controls the cutoff between what counts as a possible reflection hit and what does not.
     *
     * @type {UniformNode<float>}
     */
    thickness: UniformNode<"float">;
    /**
     * A multiplier for the overall reflection intensity. `1` leaves the
     * reflections unchanged, lower values dim them and higher values boost them.
     *
     * @type {UniformNode<float>}
     * @default 1
     */
    intensity: UniformNode<"float">;
    /**
     * Screen-edge fade width, in UV units. As a screen-space hit approaches a screen
     * border, its coverage is faded over this distance so the material's environment
     * takes over. Only used by the stochastic path. `0` disables it.
     *
     * @type {UniformNode<float>}
     * @default 0.2
     */
    screenEdgeFade: UniformNode<"float">;
    /**
     * Absolute luminance cap. Hits above this are scaled down (hue preserved).
     *
     * @type {UniformNode<float>}
     * @default 10
     */
    maxLuminance: UniformNode<"float">;
    /**
     * This parameter controls how detailed the raymarching process works.
     * The value ranges is `[0,1]` where `1` means best quality (the maximum number
     * of raymarching iterations/samples) and `0` means no samples at all.
     *
     * A quality of `0.5` is usually sufficient for most use cases. Try to keep
     * this parameter as low as possible. Larger values result in noticeable more
     * overhead.
     *
     * @type {UniformNode<float>}
     */
    quality: UniformNode<"float">;
    /**
     * Mirror bias for the stochastic GGX sampling. Concentrates the reflected rays toward
     * the lobe's narrow (near-mirror) core, trading sampling bias for less noise.
     * `0` samples the full VNDF lobe; values toward `1` tighten the cone. Range `[0,1]`.
     *
     * @type {UniformNode<float>}
     * @default 0
     */
    mirrorBias: UniformNode<"float">;
    /**
     * The camera the scene is rendered with.
     *
     * @type {Camera}
     */
    camera: Camera;
    /**
     * Non-linear step distribution exponent (compile-time constant). See the backing
     * field for details. Assigning a new value recompiles the SSR material.
     *
     * @type {number}
     */
    get stepExponent(): number;
    set stepExponent(value: number);
    /**
     * Blur kernel size (compile-time constant). Assigning a new value recompiles the
     * blur material.
     *
     * @type {number}
     */
    get blurQuality(): number;
    set blurQuality(value: number);
    /**
     * Whether sub-step binary-search hit refinement is enabled (compile-time constant).
     * Assigning a new value rebuilds the SSR material.
     *
     * @type {boolean}
     */
    get binaryRefine(): boolean;
    set binaryRefine(value: boolean);
    /**
     * Whether dielectrics are reflected in the non-stochastic path (compile-time constant).
     * Assigning a new value rebuilds the SSR material.
     *
     * @type {boolean}
     */
    get reflectNonMetals(): boolean;
    set reflectNonMetals(value: boolean);
    /**
     * Returns the result of the effect as a texture node.
     *
     * @return {PassTextureNode} A texture node that represents the result of the effect.
     */
    getTextureNode(): TextureNode;
    /**
     * Returns the blurred reflections at the blur level of the given roughness. Only for `stochastic=false`.
     *
     * @param {Node<float>} roughnessNode - The roughness that selects the blur level, e.g. `roughness` when sampled by a material.
     * @return {PassTextureNode} A texture node that represents the blurred reflections.
     */
    getBlurredTextureNode(roughnessNode: Node<"float">): TextureNode;
    /**
     * Returns the world-space hit distance of the reflection, `ENV_RAY_LENGTH` for a miss and 0 without a reflection.
     * Only available when `stochastic` is `true`.
     *
     * @return {?PassTextureNode} A texture node that represents the hit distance.
     */
    getHitDistanceNode(): TextureNode | null;
    /**
     * Sets the size of the effect.
     *
     * @param {number} width - The width of the effect.
     * @param {number} height - The height of the effect.
     */
    setSize(width: number, height: number): void;
    getRenderTarget(): RenderTarget;
}

export default SSRNode;

export function ssr(
    colorNode: Node<"vec4">,
    depthNode: Node<"float"> | Node<"vec4">,
    normalNode: Node<"vec3">,
    options?: SSRNodeOptions,
): SSRNode;
