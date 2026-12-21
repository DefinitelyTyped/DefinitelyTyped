import Node from "../../nodes/core/Node.js";
import NodeBuilder from "../../nodes/core/NodeBuilder.js";
import VolumetricLightingModel from "../../nodes/functions/VolumetricLightingModel.js";
import { MapColorPropertiesToColorRepresentations, MaterialParameters, MaterialProperties } from "../Material.js";
import NodeMaterial, { NodeMaterialNodeProperties } from "./NodeMaterial.js";

export interface VolumeNodeMaterialNodeProperties extends NodeMaterialNodeProperties {
    /**
     * Number of steps used for raymarching, taken by the longest ray through the
     * volume, the diagonal of its bounding box. Shorter rays take fewer steps at
     * the same distance between samples.
     *
     * @default 25
     */
    steps: number;
    /**
     * Offsets the distance a ray has been traveled through a volume, as a
     * fraction of one raymarching step. Can be used to implement dithering
     * (e.g. per-pixel noise in the range `[0,1)`) to reduce banding.
     *
     * @default null
     */
    offsetNode: Node | null;
    /**
     * Function used for scattering calculations. It receives `{ positionRay }`,
     * the current ray position in world space, and returns the density of
     * the volume for that raymarching step. The density defines how much
     * light is scattered and how much of what is behind is absorbed.
     *
     * @default null
     */
    scatteringNode: (params: { positionRay: Node<"vec3"> }) => Node | null;
    /**
     * Function used for emissive calculations. It receives `{ positionRay }`,
     * the current ray position in world space, and returns the light emitted
     * by the volume for that raymarching step, regardless of the lights in
     * the scene.
     *
     * @default null
     */
    scatteringEmissiveNode: ((params: { positionRay: Node<"vec3"> }) => Node) | null;
    /**
     * Defines how much light is scattered forward or backward, in the range
     * `[-1,1]`. The volume looks brighter when looking towards a light with
     * positive values, and away from it with negative values. By default, light
     * is scattered equally in all directions. Ignored by rect area lights.
     *
     * @default null
     */
    scatteringAnisotropyNode: Node | null;
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface VolumeNodeMaterialParameters
    extends Partial<MapColorPropertiesToColorRepresentations<VolumeNodeMaterialNodeProperties>>, MaterialParameters
{}

/**
 * Volume node material. Renders a raymarched volume that is only lit by
 * point, spot and rect area lights; directional, ambient and environment
 * lighting are ignored.
 *
 * The rays start where they enter the bounding box of the geometry, or at the
 * camera if it is inside.
 *
 * If {@link NodeMaterial#depthNode} is set, it is interpreted as the scene
 * depth at which the rays end, so that all steps are spent on the visible
 * part of the volume.
 */
declare class VolumeNodeMaterial extends NodeMaterial {
    /**
     * Constructs a new volume node material.
     *
     * @param {Object} [parameters] - The configuration parameter.
     */
    constructor(parameters?: VolumeNodeMaterialParameters);
    /**
     * This flag can be used for type testing.
     *
     * @default true
     */
    readonly isVolumeNodeMaterial: boolean;
    setValues(values?: VolumeNodeMaterialParameters): void;
    setupLightingModel(): VolumetricLightingModel;
    setupPremultipliedAlpha(builder: NodeBuilder, outputNode: Node): Node;
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface VolumeNodeMaterial extends VolumeNodeMaterialNodeProperties, MaterialProperties {}

export default VolumeNodeMaterial;
