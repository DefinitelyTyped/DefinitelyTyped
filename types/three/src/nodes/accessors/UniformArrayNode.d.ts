import Node from "../core/Node.js";
import NodeBuilder from "../core/NodeBuilder.js";
import ArrayElementNode from "../utils/ArrayElementNode.js";
import BufferNode from "./BufferNode.js";

interface UniformArrayNodeInterface<TNodeType> {
    array: unknown[] | null;
    elementType: string | null;

    readonly isArrayBufferNode: true;

    getPaddedType(builder: NodeBuilder): string;

    updateBuffer(): void;

    element: (indexNode: Node | number) => ArrayElementNode<TNodeType>;
}

declare const UniformArrayNode: {
    new<TNodeType>(value: unknown[] | null, elementType?: TNodeType | null): UniformArrayNode<TNodeType>;
};

type UniformArrayNode<TNodeType> = UniformArrayNodeInterface<TNodeType> & BufferNode<TNodeType, unknown[]>;

export default UniformArrayNode;

export const uniformArray: <TNodeType>(
    values: unknown[] | null,
    nodeType?: TNodeType | null,
) => UniformArrayNode<TNodeType>;
