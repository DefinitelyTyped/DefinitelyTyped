import { Camera, Node, TextureNode, UniformNode, Vector2 } from "three/webgpu";

/**
 * Post processing node for a fast, screen-space ambient occlusion (SSAO).
 *
 * It point-samples a per-pixel rotated Vogel disk and estimates obscurance with a single depth tap
 * per sample, trading the ground-truth accuracy of {@link GTAONode}'s horizon ray-marching for
 * lower cost. A built-in separable, depth-aware blur denoises the result so it can be used without
 * temporal accumulation.
 * ```js
 * const renderPipeline = new THREE.RenderPipeline( renderer );
 *
 * // pre-pass for normals and depth
 *
 * const prePass = pass( scene, camera );
 * prePass.transparent = false;
 * prePass.setMRT( mrt( {
 * 	output: normalView
 * } ) );
 *
 * const prePassNormal = prePass.getTextureNode();
 * const prePassDepth = prePass.getTextureNode( 'depth' );
 *
 * // scene pass
 *
 * const scenePass = pass( scene, camera );
 *
 * // ao
 *
 * const aoPass = ssao( prePassDepth, prePassNormal, camera );
 * const aoPassOutput = aoPass.getTextureNode();
 *
 * // apply the ambient occlusion to the scene
 *
 * scenePass.contextNode = builtinAOContext( aoPassOutput.sample( screenUV ).r );
 *
 * renderPipeline.outputNode = scenePass;
 * ```
 *
 * @augments Node
 * @three_import import { ssao } from 'three/addons/tsl/display/SSAONode.js';
 */
declare class SSAONode extends Node<"float"> {
    /**
     * Constructs a new SSAO node.
     *
     * @param {Node<float>} depthNode - A node that represents the scene's depth.
     * @param {Node<vec3>} normalNode - A node that represents the scene's normals.
     * @param {Camera} camera - The camera the scene is rendered with.
     */
    constructor(depthNode: Node, normalNode: Node, camera: Camera);
    /**
     * A node that represents the scene's depth.
     *
     * @type {Node<float>}
     */
    depthNode: Node;
    /**
     * A node that represents the scene's normals.
     *
     * @type {Node<vec3>}
     */
    normalNode: Node;
    /**
     * The resolution scale. The effect renders at a fraction of the drawing buffer
     * for extra speed; `0.5` is a good default for a low-frequency signal like AO.
     *
     * @type {number}
     * @default 0.5
     */
    resolutionScale: number;
    /**
     * The world-space radius the occlusion is gathered within.
     *
     * @type {UniformNode<float>}
     */
    radius: UniformNode<"float">;
    /**
     * The strength of the occlusion.
     *
     * @type {UniformNode<float>}
     */
    intensity: UniformNode<"float">;
    /**
     * An angle bias that suppresses self-occlusion on near-flat surfaces.
     *
     * @type {UniformNode<float>}
     */
    bias: UniformNode<"float">;
    /**
     * How many samples are used to estimate the occlusion. A higher value
     * results in a smoother result at a higher runtime cost.
     *
     * @type {UniformNode<float>}
     */
    samples: UniformNode<"float">;
    /**
     * Whether the depth-aware blur that denoises the raw AO is applied or not.
     *
     * @type {boolean}
     * @default true
     */
    blurEnabled: boolean;
    /**
     * How strongly the blur rejects samples across depth discontinuities,
     * relative to the AO radius. A higher value keeps edges crisper.
     *
     * @type {UniformNode<float>}
     */
    blurSharpness: UniformNode<"float">;
    /**
     * The resolution of the effect. Set from the drawing buffer size and `resolutionScale`.
     *
     * @type {Vector2}
     */
    resolution: Vector2;
    /**
     * Returns the result of the effect as a texture node.
     *
     * @return {PassTextureNode} A texture node that represents the result of the effect.
     */
    getTextureNode(): TextureNode;
    /**
     * Sets the size of the effect.
     *
     * @param {number} width - The width of the effect.
     * @param {number} height - The height of the effect.
     */
    setSize(width: number, height: number): void;
}

export default SSAONode;

export function ssao(depthNode: Node, normalNode: Node, camera: Camera): SSAONode;
