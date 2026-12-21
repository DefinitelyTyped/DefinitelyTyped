import Node from "./Node.js";

interface VarNodeInterface<TNode> {
    node: TNode;
    name: string | null;

    readonly isVarNode: true;

    readOnly: boolean;

    addressSpace: "private" | null;

    setAssignable(value: boolean): this;
    getAssignable(): boolean;
}

declare const VarNode: {
    new<TNodeType, TNode>(
        node: TNode,
        name?: string | null,
        readOnly?: boolean,
        addressSpace?: "private" | null,
    ): VarNode<TNodeType, TNode>;
};

type VarNode<TNodeType, TNode> = Node<TNodeType> & VarNodeInterface<TNode>;

export default VarNode;

export const Var: <TNodeType, TNode extends Node<TNodeType>>(
    node: TNode,
    name?: string | null,
    addressSpace?: "private" | null,
) => VarNode<TNodeType, TNode>;

export const Const: <TNodeType, TNode extends Node<TNodeType>>(
    node: TNode,
    name?: string | null,
) => VarNode<TNodeType, TNode>;

declare module "./Node.js" {
    interface NodeExtensions<TNodeType> {
        toVar: (name?: string | null, addressSpace?: "private" | null) => VarNode<TNodeType, this>;

        toConst: (name?: string | null) => VarNode<TNodeType, this>;
    }
}
