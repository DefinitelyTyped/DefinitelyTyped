import { PassNode, SampleNode } from "three/webgpu";

export default ReprojectedBeautyNode;
export function reprojectedBeauty(beautyPass: PassNode, prePass: PassNode): ReprojectedBeautyNode;
/**
 * Reprojects the beauty of the previous frame into the current one, so screen-space
 * effects like SSR or SSGI can trace it before the beauty of the current frame is
 * rendered. RGB holds the color, alpha the history support (zero if missing).
 *
 * The effect runs between a pre-pass and the beauty pass. The pre-pass provides the
 * depth and a `velocity` output with `vec3( velocity, velocityViewZ )`. The beauty
 * pass still holds the previous frame at that time, so it must not swap its output
 * via `getPreviousTextureNode()`. Use `rtt()` to cache the result when sampling it
 * many times per pixel.
 *
 * ```js
 * const prePass = pass( scene, camera );
 * prePass.setMRT( mrt( { normal: packNormalToOctahedral( normalView ), velocity: vec3( velocity, velocityViewZ ) } ) );
 *
 * const beautyPass = pass( scene, camera );
 * const beauty = reprojectedBeauty( beautyPass, prePass );
 *
 * const reflection = ssr( beauty, prePassDepth, prePassNormal, { camera } );
 * ```
 *
 * Note: This node can only be used with `WebGPURenderer`.
 *
 * @augments SampleNode
 * @three_import import { reprojectedBeauty } from 'three/addons/tsl/display/ReprojectedBeautyNode.js';
 */
declare class ReprojectedBeautyNode extends SampleNode<"vec4"> {
    /**
     * Constructs a new reprojected beauty node.
     *
     * @param {PassNode} beautyPass - The beauty pass. It is rendered after the effect.
     * @param {PassNode} prePass - The pre-pass providing the depth and velocity.
     */
    constructor(beautyPass: PassNode, prePass: PassNode);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isReprojectedBeautyNode: boolean;
    /**
     * The beauty pass.
     *
     * @type {PassNode}
     */
    beautyPass: PassNode;
    /**
     * The pre-pass providing the depth and velocity.
     *
     * @type {PassNode}
     */
    prePass: PassNode;
}
