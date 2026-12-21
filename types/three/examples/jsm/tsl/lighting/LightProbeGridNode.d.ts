import { AnalyticLightNode, Node, Texture3DNode } from "three/webgpu";
import { LightProbeGrid } from "../../lighting/LightProbeGrid.js";

export const ATLAS_PADDING: number;

export function evaluateGridIrradiance(
    atlas: Texture3DNode,
    uvw: Node<"vec3">,
    res: Node<"vec3">,
    normal: Node<"vec3">,
): Node<"vec3">;

export class LightProbeGridNode extends AnalyticLightNode<LightProbeGrid> {
    constructor(light?: LightProbeGrid | null);
}
