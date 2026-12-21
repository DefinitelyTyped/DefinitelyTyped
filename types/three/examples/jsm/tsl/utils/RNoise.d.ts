import { Node, UniformNode } from "three/webgpu";

/**
 * Returns a TSL function that samples texture-free analytic R² noise.
 * Index 0 uses continuous screen pixels; other indices tile-shift with an R²
 * sequence into a 64×64 period. Values are four independent R² dimensions
 * hashed from the sample coordinates.
 *
 * @param {UniformNode<Vector2>} resolution
 * @param {number} [seed=0] - Added to the coordinate hash so each pass gets an independent R² phase.
 */
export function bindAnalyticNoise(
    resolution: UniformNode<"vec2">,
    seed?: number,
): (uvCoord: Node<"vec2">, sampleIndex: Node | number) => Node<"vec4">;
/**
 * Per-dimension steps (0.32 fixed point) of the R1, R2, R3 and R4 generalized golden ratio
 * low-discrepancy sequences: `round( fract( 1 / phi_d ** k ) * 2 ** 32 )`, where `phi_d` is the
 * real root of `x ** ( d + 1 ) = x + 1`. Multiply by a sample index as a `uint` and scale by
 * `2 ** - 32` for the sample in [0, 1). See
 * {@link https://web.archive.org/web/20250301162105/https://extremelearning.com.au/unreasonable-effectiveness-of-quasirandom-sequences/}.
 */
export const R1_STEPS: number[];
export const R2_STEPS: number[];
export const R3_STEPS: number[];
export const R4_STEPS: number[];
/**
 * Returns the sample of the R1, R2, R3 or R4 sequence at an index, in [0, 1) per dimension.
 *
 * @param {Node<uint>} index - The sample index.
 * @param {number} dimensions - The number of dimensions, 1 to 4.
 * @return {Node<float>|Node<vec2>|Node<vec3>|Node<vec4>} The sample.
 */
export function rSequence(index: Node<"uint"> | Node<"int"> | number, dimensions: 1): Node<"float">;
export function rSequence(index: Node<"uint"> | Node<"int"> | number, dimensions: 2): Node<"vec2">;
export function rSequence(index: Node<"uint"> | Node<"int"> | number, dimensions: 3): Node<"vec3">;
export function rSequence(index: Node<"uint"> | Node<"int"> | number, dimensions: 4): Node<"vec4">;
export function rSequence(
    index: Node<"uint"> | Node<"int"> | number,
    dimensions: number,
): Node<"float"> | Node<"vec2"> | Node<"vec3"> | Node<"vec4">;
