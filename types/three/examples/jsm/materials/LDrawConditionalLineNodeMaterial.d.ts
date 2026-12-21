import { Color } from "three";
import { NodeMaterial, NodeMaterialParameters } from "three/webgpu";

declare class LDrawConditionalLineMaterial extends NodeMaterial {
    readonly isLDrawConditionalLineMaterial: true;

    constructor(parameters?: NodeMaterialParameters);

    /**
     * The material's color.
     *
     * @default (1,1,1)
     */
    get color(): Color;
    set color(value: Color);
}

export { LDrawConditionalLineMaterial };
