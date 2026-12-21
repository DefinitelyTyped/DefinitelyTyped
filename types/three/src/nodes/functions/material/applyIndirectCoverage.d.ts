import Node from "../../core/Node.js";
import NodeBuilder from "../../core/NodeBuilder.js";

/**
 * Adds the RGB of an indirect source to the value, scaled down by the coverage in its alpha.
 *
 * @param {Node<vec3>} value - The radiance or irradiance gathered by the material.
 * @param {?Node<vec4>} source - The indirect source, or `null` for none.
 * @return {Node<vec3>} The combined value.
 */
export const applyIndirectCoverage: (value: Node<"vec3">, source: Node<"vec4"> | null) => Node<"vec3">;
/**
 * Returns the indirect diffuse source of the context, see `builtinIndirectDiffuseContext()`. Materials with `transparent` enabled are skipped.
 *
 * @param {NodeBuilder} builder - The current node builder.
 * @return {?Node<vec4>} The indirect diffuse source, or `null` for none.
 */
export const getIndirectDiffuseNode: (builder: NodeBuilder) => Node<"vec4"> | null;
/**
 * Returns the indirect specular source of the context, see `builtinIndirectSpecularContext()`. Materials with `transparent` enabled are skipped.
 *
 * @param {NodeBuilder} builder - The current node builder.
 * @return {?Node<vec4>} The indirect specular source, or `null` for none.
 */
export const getIndirectSpecularNode: (builder: NodeBuilder) => Node<"vec4"> | null;
