import { Camera, Node, RenderTarget, TextureNode, UniformNode } from "three/webgpu";

export type DenoiseMode = "diffuse" | "specular";

export type DenoiseAlphaSource = "ao" | "none";

export interface RecurrentDenoiseNodeOptions {
    depth?: Node<"float"> | Node<"vec4"> | null | undefined;
    normal?: Node<"vec3"> | Node<"vec4"> | null | undefined;
    metalRoughness?: Node<"vec2"> | Node<"vec4"> | null | undefined;
    diffuse?: Node<"vec4"> | null | undefined;
    raw?: Node<"vec4"> | null | undefined;
    hitDistance?: TextureNode | null | undefined;
    mode?: DenoiseMode | undefined;
    accumulate?: boolean | undefined;
}

/**
 * Post processing node for denoising temporally-accumulated screen-space effects
 * such as SSGI (ambient occlusion / indirect diffuse) and SSR (specular reflections).
 *
 * The denoising kernel is selected at construction time via `mode`:
 * `'diffuse'` (SSGI) or `'specular'` (SSR). The kernel uses a fixed 8-sample Vogel disk.
 *
 * @augments Node
 * @three_import import { recurrentDenoise } from 'three/addons/tsl/display/RecurrentDenoiseNode.js';
 */
declare class RecurrentDenoiseNode extends Node<"vec4"> {
    readonly isRecurrentDenoiseNode: boolean;
    camera: Camera;

    /**
     * Denoising kernel type.
     *
     * @type {DenoiseMode}
     */
    mode: DenoiseMode;

    /**
     * When `true`, apply temporal blending after spatial denoising. When `false`, output spatially
     * filtered colour only (the frame weight is passed through from the input temporal pass).
     *
     * @type {boolean}
     */
    accumulate: boolean;

    textureNode: Node<"vec4">;

    /**
     * The frame weight of the input, `1 / frame count`, e.g. {@link TemporalReprojectNode#getFrameWeightNode}.
     *
     * @type {?Node<float>}
     */
    frameWeightNode: TextureNode | null;
    depthNode: Node<"float"> | Node<"vec4"> | null;
    normalNode: Node<"vec3"> | Node<"vec4"> | null;
    rawNode: TextureNode | null;
    hitDistanceNode: TextureNode | null;
    roughnessMetalnessNode: Node<"vec2"> | Node<"vec4"> | null;
    diffuseNode: Node<"vec4"> | null;

    lumaPhi: UniformNode<"float">;
    depthPhi: UniformNode<"float">;
    normalPhi: UniformNode<"float">;
    radius: UniformNode<"float">;
    alphaPhi: UniformNode<"float">;
    roughnessPhi: UniformNode<"float">;
    diffusePhi: UniformNode<"float">;
    adapt: UniformNode<"float">;
    smoothDisocclusions: UniformNode<"bool">;
    strength: UniformNode<"float">;
    maxFrames: UniformNode<"float">;

    /**
     * What the alpha of the raw texture holds for alpha-based edge stopping.
     * `'ao'` — alpha encodes AO factor; `'none'` — skip alpha-based edge stopping.
     *
     * @type {DenoiseAlphaSource}
     * @default 'none'
     */
    alphaSource: DenoiseAlphaSource;

    flickerSuppression: UniformNode<"float">;
    adaptiveTrust: UniformNode<"float">;

    constructor(inputTexture: Node<"vec4">, camera: Camera, options?: RecurrentDenoiseNodeOptions);

    getTextureNode(): TextureNode;

    getRenderTarget(): RenderTarget;
}

export default RecurrentDenoiseNode;

export const recurrentDenoise: (
    inputTexture: Node<"vec4">,
    camera: Camera,
    options?: RecurrentDenoiseNodeOptions,
) => RecurrentDenoiseNode;
