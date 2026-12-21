import { Node } from "three/webgpu";

/**
 * Specular / microfacet BRDF helpers: VNDF sampling, GTR distribution, Smith geometry,
 * Fresnel, reflection importance sampling and parallax-corrected ray-length terms.
 * Pure TSL functions of their inputs (no scene/camera state).
 */
/**
 * Sentinel ray length the SSR pass writes for misses (no screen-space hit), set far above
 * any real hit distance so a single magnitude test separates misses from hits and survives `.max( 0 )`.
 *
 * @type {number}
 */
export const ENV_RAY_LENGTH: number;
/**
 * Classification threshold for {@link ENV_RAY_LENGTH}: above this is an env miss, below a real hit.
 * An order of magnitude under the sentinel, robust to fp16 storage and bilinear blending at borders.
 *
 * @type {number}
 */
export const ENV_RAY_LENGTH_THRESHOLD: number;
/**
 * Specular dominant factor for parallax-corrected ray length.
 * From REBLUR: A Hierarchical Recurrent Denoiser (NRD).
 */
export const getSpecularDominantFactor: (NoV: Node<"float">, roughness: Node<"float">) => Node<"float">;
/**
 * Importance-samples the GGX/VNDF specular lobe for one pixel and returns the reflected
 * view-space ray direction.
 *
 * @tsl
 * @param {Node<vec3>} N - View-space shading normal (normalized).
 * @param {Node<vec3>} V - View-space surface→camera direction (normalized).
 * @param {Node<float>} roughness - Perceptual roughness in `[0,1]`.
 * @param {Node<vec4>} Xi - Per-pixel random numbers; only `.xy` are used.
 * @return {Node<vec3>} The reflected direction.
 */
export const ggxReflectionSample: (
    N: Node<"vec3">,
    V: Node<"vec3">,
    roughness: Node<"float">,
    Xi: Node<"vec4">,
) => Node<"vec3">;
