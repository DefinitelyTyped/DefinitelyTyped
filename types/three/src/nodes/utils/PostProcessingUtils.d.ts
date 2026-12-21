import Node from "../core/Node.js";

/**
 * Returns `true` if the given depth value belongs to the background, i.e. the cleared
 * far plane.
 *
 * @param {Node<float>} depth - The depth value.
 * @return {Node<bool>} Whether the depth value belongs to the background.
 */
export const isBackgroundDepth: (depth: Node<"float">) => Node<"bool">;

/**
 * Returns `true` if the given depth value is in front of the reference depth value, i.e. closer
 * to the camera.
 *
 * @param {Node<float>} depth - The depth value.
 * @param {Node<float>} referenceDepth - The reference depth value.
 * @return {Node<bool>} Whether the depth value is in front of the reference depth value.
 */
export const isDepthInFront: (depth: Node<"float">, referenceDepth: Node<"float">) => Node<"bool">;

/**
 * Computes a position in view space based on a fragment's screen position expressed as uv coordinates, the fragments
 * depth value and the camera's inverse projection matrix.
 *
 * @param {vec2} screenPosition - The fragment's screen position expressed as uv coordinates.
 * @param {float} depth - The fragment's depth value.
 * @param {mat4} projectionMatrixInverse - The camera's inverse projection matrix.
 * @return {vec3} The fragments position in view space.
 */
export const getViewPosition: (
    screenPosition: Node,
    depth: Node,
    projectionMatrixInverse: Node,
) => Node<"vec3">;

/**
 * Computes a screen position expressed as uv coordinates based on a fragment's position in view space and the camera's
 * projection matrix
 *
 * @param {vec3} viewPosition - The fragments position in view space.
 * @param {mat4} projectionMatrix - The camera's projection matrix.
 * @return {vec2} The fragment's screen position expressed as uv coordinates.
 */
export const getScreenPosition: (
    viewPosition: Node,
    projectionMatrix: Node,
) => Node<"vec2">;

/**
 * Converts a clip-space position into a screen position expressed as uv coordinates.
 *
 * @param {vec4} clipPosition - The position in clip space.
 * @return {vec2} The screen position expressed as uv coordinates.
 */
export const getScreenPositionFromClip: (clipPosition: Node) => Node<"vec2">;

/**
 * Computes a screen position expressed as uv coordinates and the depth value based on a fragment's
 * position in view space and the camera's projection matrix. The inverse of {@link getViewPosition}.
 *
 * @param {Node<vec3>} viewPosition - The fragments position in view space.
 * @param {Node<mat4>} projectionMatrix - The camera's projection matrix.
 * @return {Node<vec3>} The screen position expressed as uv coordinates (xy) and the depth value (z).
 */
export const getScreenPositionAndDepth: (
    viewPosition: Node<"vec3">,
    projectionMatrix: Node<"mat4">,
) => Node<"vec3">;

/**
 * Computes a normal vector based on depth data. Can be used as a fallback when no normal render target is available or
 * if flat surface normals are required.
 *
 * @param {vec2} uv - The texture coordinate.
 * @param {DepthTexture} depthTexture - The depth texture.
 * @param {mat4} projectionMatrixInverse - The camera's inverse projection matrix.
 * @return {vec3} The computed normal vector.
 */
export const getNormalFromDepth: (
    uv: Node,
    depthTexture: Node,
    projectionMatrixInverse: Node,
) => Node<"vec3">;

export const interleavedGradientNoise: (position: Node) => Node<"float">;

export const safeHalfFloat: (color: Node<"vec4">) => Node<"vec4">;

export const vogelDiskSample: (
    sampleIndex: Node | number,
    samplesCount: Node | number,
    phi: Node | number,
) => Node<"vec2">;
