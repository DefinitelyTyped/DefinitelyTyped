import { Light } from "../../lights/Light.js";
import Node from "./Node.js";

declare class ContextNodeInterface<TNodeType> extends Node {
    readonly isContextNode: true;

    node: Node<TNodeType> | null;
    value: unknown;
}

declare const ContextNode: {
    new<TNodeType>(node?: Node<TNodeType> | null, value?: unknown): ContextNode<TNodeType>;
};

type ContextNode<TNodeType> = ContextNodeInterface<TNodeType> & Node<TNodeType>;

export default ContextNode;

interface ContextFunction {
    (value?: unknown): ContextNode<unknown>;
    <TNodeType>(node: Node<TNodeType>, value?: unknown): ContextNode<TNodeType>;
}

export const context: ContextFunction;

export const uniformFlow: <TNodeType>(node: Node<TNodeType>) => ContextNode<TNodeType>;

export const setName: <TNodeType>(node: Node<TNodeType>, label: string) => Node<TNodeType>;

export function builtinShadowContext(shadowNode: Node, light: Light, node?: Node | null): ContextNode<unknown>;

export function builtinAOContext(aoNode: Node, node?: Node | null): ContextNode<unknown>;

/**
 * TSL function for defining a built-in indirect diffuse context for a given node. The node holds
 * irradiance in RGB and coverage in alpha, e.g. global illumination. The materials add the irradiance
 * as is, without applying occlusion, and scale their own occluded irradiance by one minus the coverage.
 * The context skips materials with `transparent` enabled.
 */
export function builtinIndirectDiffuseContext(diffuseNode: Node, node?: Node | null): ContextNode<unknown>;

/**
 * TSL function for defining a built-in indirect specular context for a given node. The node holds
 * radiance in RGB and coverage in alpha, e.g. screen space reflections. The materials add the radiance
 * as is and scale their own radiance by one minus the coverage, then shade the sum with their BRDF.
 * The context skips materials with `transparent` enabled.
 */
export function builtinIndirectSpecularContext(specularNode: Node, node?: Node | null): ContextNode<unknown>;

/**
 * @deprecated "label()" has been deprecated. Use "setName()" instead.
 */
export function label<TNodeType>(node: Node<TNodeType>, label: string): Node<TNodeType>;

declare module "./Node.js" {
    interface NodeExtensions<TNodeType> {
        context: (context?: unknown) => ContextNode<TNodeType>;

        /**
         * @deprecated "label()" has been deprecated. Use "setName()" instead.
         */
        label: (label: string) => Node<TNodeType>;

        uniformFlow: () => ContextNode<TNodeType>;

        setName: (label: string) => Node<TNodeType>;

        builtinShadowContext: (shadowNode: Node, light: Light) => ContextNode<TNodeType>;

        builtinAOContext: (aoValue: Node) => ContextNode<TNodeType>;

        builtinIndirectDiffuseContext: (diffuseValue: Node) => ContextNode<TNodeType>;

        builtinIndirectSpecularContext: (specularValue: Node) => ContextNode<TNodeType>;
    }
}
