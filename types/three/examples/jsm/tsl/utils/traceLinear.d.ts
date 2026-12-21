import { Node, TextureNode } from "three/webgpu";

export interface TraceLinearOptions {
    /**
     * - The number of samples.
     */
    steps: Node<"int"> | number;
    /**
     * - Returns the ray parameter of a sample index.
     */
    parameter: (index: Node<"float">) => Node<"float">;
    /**
     * - The camera's near value.
     */
    near: Node<"float">;
    /**
     * - The camera's far value.
     */
    far: Node<"float">;
    /**
     * - TSL predicate accepting (UV, parameter, raw depth). With `refine` it also
     * receives the parameter of the previous sample, to widen its tolerance to the step, and tests the refined hit without it.
     */
    acceptHit?:
        | ((
            uv: Node<"vec2">,
            parameter: Node<"float">,
            depth: Node<"float">,
            previousParameter?: Node<"float">,
        ) => Node<"bool">)
        | undefined;
    /**
     * - Whether a hit is bisected towards the sample before it, where the ray was in front.
     */
    refine?: boolean | undefined;
    /**
     * - TSL predicate (UV, parameter, raw depth): whether the ray can hit the surface it is behind at a bisection sample.
     */
    refineHit?: ((uv: Node<"vec2">, parameter: Node<"float">, depth: Node<"float">) => Node<"bool">) | undefined;
}

export interface TraceLinearResult {
    hit: Node<"bool">;
    uv: Node<"vec2">;
    depth: Node<"float">;
    parameter: Node<"float">;
}

/**
 * Marches a screen-space ray through the depth one sample at a time, inside the calling TSL function.
 *
 * @param {TextureNode} depthNode - The depth of the scene being traced.
 * @param {Node<vec3>} origin - Start UV and projected depth.
 * @param {Node<vec3>} end - End UV and projected depth.
 * @param {Object} options - Traversal configuration.
 * @return {Object} Hit flag, UV, raw depth and parameter.
 */
export function traceLinear(
    depthNode: TextureNode,
    origin: Node<"vec3">,
    end: Node<"vec3">,
    options: TraceLinearOptions,
): TraceLinearResult;
