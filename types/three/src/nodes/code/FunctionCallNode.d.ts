import Node from "../core/Node.js";
import NodeBuilder from "../core/NodeBuilder.js";
import { ProxiedObject } from "../tsl/TSLCore.js";
import FunctionNode, { FunctionNodeArguments } from "./FunctionNode.js";

export default class FunctionCallNode<P extends Array<Node | number> | { [name: string]: Node | number }> extends Node {
    functionNode: FunctionNode<P>;
    parameters: { [name: string]: Node };
    readonly isFunctionCallNode: true;

    constructor(functionNode?: FunctionNode<P>, parameters?: P);

    /**
     * Whether this call has been set up in the current build.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether this call has been set up.
     */
    isSetup(builder: NodeBuilder): boolean;

    /**
     * Whether the called function is pure, see {@link FunctionNode#isPure}.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether the called function is pure.
     */
    isPure(builder: NodeBuilder): boolean;

    setParameters(parameters: P): this;
    getParameters(): P;
}

export const call: <P extends FunctionNodeArguments>(
    functionNode?: FunctionNode<P>,
    parameters?: ProxiedObject<P>,
) => FunctionCallNode<P>;

declare module "../Nodes.js" {
    interface FunctionNode<P extends FunctionNodeArguments> {
        call: (parameters?: ProxiedObject<P>) => FunctionCallNode<P>;
    }
}
