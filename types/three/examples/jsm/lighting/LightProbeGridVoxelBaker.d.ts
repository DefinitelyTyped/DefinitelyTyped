import { Color, Data3DTexture, Object3D, Scene, WebGPURenderer } from "three/webgpu";
import { LightProbeGrid } from "./LightProbeGrid.js";

export interface LightProbeGridVoxelBakerOptions {
    voxelSize?: number | undefined;
    rays?: number | undefined;
    bounces?: number | undefined;
    layersPerFrame?: number | undefined;
    seeds?: number[][] | null | undefined;
}

export interface LightProbeGridVoxelBakerVoxelizeSceneOptions {
    minOpacity?: number | undefined;
    exclude?: Set<Object3D> | null | undefined;
}

export interface LightProbeGridVoxelBakerBox {
    x: number;
    y: number;
    z: number;
    w: number;
    h: number;
    d: number;
    color: Color;
    emissive?: Color | null | undefined;
}

export interface LightProbeGridVoxelBakerStats {
    voxels: number;
    probes: number;
    validProbes: number;
    triangles: number;
}

/**
 * Voxel-traced L2 Spherical Harmonic baker that populates a {@link LightProbeGrid}.
 *
 * Voxelizes scene geometry (arbitrary meshes via CPU triangle rasterization, or procedural
 * AABB boxes) into a compact RGBA8 3D texture storing `sqrt`-encoded linear albedo (`rgb`)
 * and occupancy (`a`), traces Fibonacci-sphere DDA rays per probe on the GPU, projects the
 * results into L2 SH, runs GPU neighbor dilation over solid/sealed probes, and packs the
 * result directly into the target `LightProbeGrid`'s 3D SH atlas with zero CPU readback.
 *
 * Currently supports a single `DirectionalLight` or `SunLight`, sky illumination from a
 * `SkyMesh` or the scene's background, emissive surfaces (`emissive`, `emissiveIntensity`,
 * `emissiveMap`, and unlit `MeshBasicMaterial` / `MeshBasicNodeMaterial`), and diffuse surfaces
 * using `material.color`, `material.map`, `alphaTest`, `opacity`, and scalar `metalness`.
 *
 * Current limitations (use {@link LightProbeGrid#bake} when these are needed):
 * - No support for `PointLight`, `SpotLight`, `RectAreaLight`, `HemisphereLight`, or multiple directional lights.
 * - Procedural TSL `colorNode` and `emissiveNode` shaders and `metalnessMap` are not evaluated by `voxelizeScene()`.
 * - `voxelizeScene()` ignores vertex colors, instance colors and `geometry.drawRange`, voxelizes
 * skinned and morphed meshes in their rest pose, and does not support `BatchedMesh`.
 * - A voxel that a triangle passes through is solid, so geometry thinner than a voxel (window
 * tracery, railings, foliage) blocks light as a wall of voxels would. Leave it out with the
 * `exclude` option of `voxelizeScene()` where that matters.
 *
 * The sky capture, emissive voxels, the rays' radiance and the SH coefficients are kept in
 * half floats, so values beyond 65504 cannot be stored.
 *
 * @three_import import { LightProbeGridVoxelBaker } from 'three/addons/lighting/LightProbeGridVoxelBaker.js';
 */
export class LightProbeGridVoxelBaker {
    /**
     * Constructs a new voxel baker targeting `grid`.
     *
     * @param {LightProbeGrid} grid - The target probe grid whose 3D L2 SH atlas will be populated.
     * @param {Object} [options] - Configuration options.
     * @param {number} [options.voxelSize] - World size of one voxel (defaults to `max(w,h,d) / 128`).
     * @param {number} [options.rays=128] - Fibonacci-sphere rays traced per probe per pass.
     * @param {number} [options.bounces=2] - Number of indirect bounce passes after direct light.
     * @param {number} [options.layersPerFrame=8] - Number of Y probe layers traced per `step()` call.
     * @param {?Array<Array<number>>} [options.seeds=null] - Optional world-space open-air seed points for flood-fill probe validity.
     */
    constructor(grid: LightProbeGrid, options?: LightProbeGridVoxelBakerOptions);
    /**
     * The probe grid that receives the bake.
     *
     * @type {LightProbeGrid}
     * @readonly
     */
    readonly grid: LightProbeGrid;
    /**
     * World size of one voxel. Compiled into the bake shaders, so a
     * different size needs a new baker.
     *
     * @type {number}
     * @readonly
     */
    readonly voxelSize: number;
    /**
     * Fibonacci-sphere rays traced per probe per pass. Compiled into the
     * bake shaders, so a different count needs a new baker.
     *
     * @type {number}
     * @readonly
     * @default 128
     */
    readonly rays: number;
    /**
     * Number of indirect bounce passes after the direct light pass.
     *
     * @type {number}
     * @default 2
     */
    bounces: number;
    /**
     * Number of Y probe layers traced per {@link LightProbeGridVoxelBaker#step} call.
     *
     * @type {number}
     * @default 8
     */
    layersPerFrame: number;
    /**
     * World-space points in open air, as `[ x, y, z ]`. When set, only the
     * probes in air that can be reached from a seed are traced; the others are
     * filled in from their neighbors. The air is followed from voxel to voxel,
     * so this tells the inside of a space from the outside only where the
     * voxels close it: an opening one voxel wide lets it through. Read by
     * {@link LightProbeGridVoxelBaker#updateProbeValidity}.
     *
     * @type {?Array<Array<number>>}
     * @default null
     */
    seeds: number[][] | null;
    /**
     * The RGBA8 voxel data: `sqrt`-encoded linear albedo in RGB and
     * occupancy (0 or 255) in A. The voxels run along x, then y, then z, as
     * the texels of {@link LightProbeGridVoxelBaker#voxelTexture}, with one
     * voxel of margin round the grid's bounds. They may be edited in place:
     * call {@link LightProbeGridVoxelBaker#updateProbeValidity} afterwards
     * and set `voxelTexture.needsUpdate` to `true`.
     *
     * @type {Uint8Array}
     * @readonly
     */
    readonly voxels: Uint8Array;
    /**
     * The 3D texture holding the voxel data.
     *
     * @type {Data3DTexture}
     * @readonly
     */
    readonly voxelTexture: Data3DTexture;
    /**
     * The bake state: `'idle'` before the first bake, `'baking'` while
     * {@link LightProbeGridVoxelBaker#step} has work left and `'done'` once
     * the last bounce is in the grid.
     *
     * @type {('idle'|'baking'|'done')}
     * @readonly
     * @default 'idle'
     */
    readonly state: "idle" | "baking" | "done";
    /**
     * Counts from the last voxelization: `voxels`, `probes`, `validProbes`
     * and `triangles`.
     *
     * @type {Object}
     * @readonly
     */
    readonly stats: LightProbeGridVoxelBakerStats;
    /**
     * How far the bake has got, from `0` to `1`: the share of the probe layers of
     * all its passes that are traced. `0` before the first bake and `1` once it is
     * done.
     *
     * @type {number}
     * @readonly
     */
    get progress(): number;
    /**
     * Synchronizes probe and voxel grid bounds with the target `LightProbeGrid`.
     */
    updateBounds(): void;
    /**
     * Voxelizes all visible meshes under `root` on the CPU via triangle rasterization,
     * sampling per-triangle material colors, emissive colors and maps into the 3D voxel textures.
     *
     * Every visible mesh under `root` becomes solid, helpers included, so pass the
     * geometry's own subtree or list the others in `exclude`.
     *
     * @param {Object3D} root - Scene or object hierarchy to voxelize.
     * @param {Object} [options] - Voxelizer options.
     * @param {number} [options.minOpacity=0.2] - Materials/texels below this opacity are skipped.
     * @param {?Set<Object3D>} [options.exclude=null] - Meshes to skip.
     */
    voxelizeScene(root: Object3D, options?: LightProbeGridVoxelBakerVoxelizeSceneOptions): void;
    /**
     * Fast-path CPU voxelizer for axis-aligned box arrays `{ x, y, z, w, h, d, color, emissive }`.
     *
     * @param {Array<Object>} boxes - Boxes with center `(x, y, z)`, extents `(w, h, d)`, linear `Color` `color`, and optional linear `Color` `emissive`.
     */
    voxelizeBoxes(boxes: LightProbeGridVoxelBakerBox[]): void;
    /**
     * Updates which probes are in open air from the voxels and the seeds: those are
     * traced, the others are filled in from their neighbors. `voxelizeScene()` and
     * `voxelizeBoxes()` call it; call it after editing {@link LightProbeGridVoxelBaker#voxels}
     * or {@link LightProbeGridVoxelBaker#seeds}. For the rays to see edited voxels
     * too, set `voxelTexture.needsUpdate` to `true`.
     */
    updateProbeValidity(): void;
    /**
     * Starts (or restarts) an incremental multi-bounce GPU bake by inspecting `scene`
     * for the active directional/sun light and sky (or background).
     *
     * @param {WebGPURenderer} renderer - The active renderer (used to capture the sky cubemap).
     * @param {Scene} scene - The scene containing the directional light and optional sky.
     */
    startBake(renderer: WebGPURenderer, scene: Scene): void;
    /**
     * Advances the incremental bake by up to `this.layersPerFrame` Y layers.
     *
     * @param {WebGPURenderer} renderer - The active renderer.
     */
    step(renderer: WebGPURenderer): void;
    /**
     * Frees all GPU resources owned by this baker (does not dispose the target `LightProbeGrid`).
     */
    dispose(): void;
}
