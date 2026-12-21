import { Camera, Node, TextureNode, UniformNode } from "three/webgpu";
import RecurrentDenoiseNode from "./RecurrentDenoiseNode.js";

export type TemporalReprojectMode = "diffuse" | "specular";

export interface TemporalReprojectNodeOptions {
    mode?: TemporalReprojectMode | undefined;
    hitPointReprojection?: boolean | undefined;
    accumulate?: boolean | undefined;
    normalDecode?: ((value: Node<"vec4">) => Node<"vec3">) | undefined;
    hitDistance?: TextureNode | null | undefined;
}

declare class TemporalReprojectNode extends Node<"vec4"> {
    readonly isTemporalReprojectNode: boolean;

    beautyNode: Node<"vec4">;
    depthNode: TextureNode;
    normalNode: TextureNode;
    normalDecode: (value: Node<"vec4">) => Node<"vec3">;
    velocityNode: TextureNode;
    hitDistanceNode: TextureNode | null;
    camera: Camera;

    mode: TemporalReprojectMode;

    /**
     * When `true`, resolve output is copied into the internal history buffer each frame.
     * When `false`, history is supplied externally via {@link TemporalReprojectNode#setHistoryTexture}.
     *
     * @type {boolean}
     */
    accumulate: boolean;

    maxVelocityLength: number;

    maxFrames: UniformNode<"float">;
    hitPointReprojection: UniformNode<"bool">;
    clampIntensity: UniformNode<"float">;
    flickerSuppression: UniformNode<"float">;

    constructor(
        beautyNode: Node<"vec4">,
        depthNode: TextureNode,
        normalNode: TextureNode,
        velocityNode: TextureNode,
        camera: Camera,
        options?: TemporalReprojectNodeOptions,
    );

    /**
     * Returns the frame weight of the resolved history, `1 / frame count`.
     *
     * @return {PassTextureNode} The frame weight.
     */
    getFrameWeightNode(): TextureNode;

    /**
     * Supplies an external history source (e.g. a {@link RecurrentDenoiseNode}) whose render target
     * holds the color with coverage and the frame weight like this node's output. Only used when
     * {@link TemporalReprojectNode#accumulate} is `false`.
     *
     * @param {?RecurrentDenoiseNode} source
     */
    setHistoryTexture(source: RecurrentDenoiseNode | null): void;
}

export default TemporalReprojectNode;

export const temporalReproject: (
    beautyNode: Node<"vec4">,
    depthNode: TextureNode,
    normalNode: TextureNode,
    velocityNode: TextureNode,
    camera: Camera,
    options?: TemporalReprojectNodeOptions,
) => TemporalReprojectNode;
