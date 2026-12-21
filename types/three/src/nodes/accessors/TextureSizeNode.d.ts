import Node from "../core/Node.js";

declare class TextureSizeNode extends Node<"uvec2"> {
    readonly isTextureSizeNode: true;

    textureNode: Node;
    levelNode: Node | null;

    constructor(textureNode: Node, levelNode?: Node | null);
}

export default TextureSizeNode;

export const textureSize: (
    textureNode: Node,
    levelNode?: Node | number | null,
) => TextureSizeNode;
