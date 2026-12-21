import { Material, Node, Object3D, Sphere, Texture, Vector2, Vector3, WebGPURenderer } from "three/webgpu";
import { ImpostorBlendInputs } from "../tsl/utils/ImpostorUtils.js";

/**
 * The views of an object baked into atlases, drawn by impostors: `azimuths` views around the y axis of the object for
 * each elevation, one column per azimuth and one row per elevation. Each atlas is one output of the bake, written in one
 * render with MRT through the materials of the object, so alpha tests and custom nodes are evaluated as in the regular
 * draws:
 *
 * - `albedo`: the diffuse color of the material, the coverage of the views in alpha,
 * - `normal`: the shading normal in the space of the object, encoded in `[ 0, 1 ]`,
 * - custom outputs, for example occlusion terms of the material, see {@link ImpostorAtlas#outputs}.
 *
 * The views are multisampled, the texels around the silhouettes are filled with the nearest colors and the atlases
 * have mipmaps.
 *
 * The atlas is shared: by the {@link Impostor} meshes drawing it, alone or as levels of LOD objects, and by the meshlet
 * drawing pipelines, which draw it in place of meshes once they are small on the screen, see
 * `MeshletDrawingPipeline.setImpostor()`. It is baked before it is drawn while {@link ImpostorAtlas#needsUpdate} is
 * set, the first time and after a change of the object, or by {@link ImpostorAtlas#bake}. Its material reads the views with {@link ImpostorAtlas#sample}, which blends the views
 * nearest to the camera with {@link ImpostorAtlas#impostorBlendNode}, on a card that turns about the y axis of the object toward
 * the camera and tilts with the elevation of the view.
 *
 * The layout of the views ( {@link ImpostorAtlas#azimuths}, {@link ImpostorAtlas#elevations},
 * {@link ImpostorAtlas#maxElevation} ) and {@link ImpostorAtlas#impostorBlendNode} are set before the atlas is used, the
 * other options before a bake.
 *
 * ```js
 * const atlas = new ImpostorAtlas( tree );
 * atlas.tileWidth = 256;
 *
 * lod.addLevel( new Impostor( atlas ), 150 );
 *
 * renderer.drawingPipeline.setImpostor( tree, atlas );
 * ```
 *
 * This class is experimental and its interface might change.
 *
 * @three_import import { ImpostorAtlas } from 'three/addons/utils/ImpostorAtlas.js';
 */
export class ImpostorAtlas {
    /**
     * Constructs a new impostor atlas of an object. Its views are baked by {@link ImpostorAtlas#bake}, or before it is
     * drawn the first time.
     *
     * @param {Object3D} object - The object: its meshes in the space of the object. Instanced meshes are baked as one instance.
     */
    constructor(object: Object3D);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isImpostorAtlas: true;
    /**
     * The object baked into the views.
     *
     * @type {Object3D}
     */
    object: Object3D;
    /**
     * The number of views around the y axis of the object. Set before the impostor is used.
     *
     * @type {number}
     * @default 8
     */
    azimuths: number;
    /**
     * The number of rows of views, evenly spaced from the horizon to {@link ImpostorAtlas#maxElevation}. Set before the
     * impostor is used.
     *
     * @type {number}
     * @default 3
     */
    elevations: number;
    /**
     * The elevation of the highest row of views in radians. Set before the impostor is used.
     *
     * @type {number}
     * @default 0.8
     */
    maxElevation: number;
    /**
     * The TSL function that blends the views nearest to the camera into the value of an output, see
     * {@link ImpostorAtlas#sample}: `impostorBlendLinear()` or `impostorBlendDither()` of
     * {@link module:ImpostorUtils}, or a custom function with their inputs, which reads the views with
     * {@link ImpostorAtlas#sampleRow}. Set before the impostor is used.
     *
     * @type {Function}
     * @default impostorBlendLinear
     */
    impostorBlendNode: (inputs: ImpostorBlendInputs) => Node<"vec4">;
    /**
     * The width of a view in texels, the height follows the aspect of the object.
     *
     * @type {number}
     * @default 128
     */
    tileWidth: number;
    /**
     * The samples of the multisampled views.
     *
     * @type {number}
     * @default 4
     */
    samples: number;
    /**
     * Custom outputs, evaluated in the materials of the object.
     *
     * @type {Object<string, Node<vec4>>}
     */
    outputs: Record<string, Node<"vec4">>;
    /**
     * Whether the views are baked again before the atlas is drawn next, by the {@link Impostor} meshes and the meshlet
     * drawing pipelines drawing it. Set it after a change of the object or of the options of the bake, reset by
     * {@link ImpostorAtlas#bake}.
     *
     * @type {boolean}
     * @default true
     */
    needsUpdate: boolean;
    /**
     * The UUID of the atlas.
     *
     * @type {string}
     * @readonly
     */
    readonly uuid: string;
    /**
     * The atlases of the outputs of the bake, `null` until the views are baked.
     *
     * @type {?Object<string, Texture>}
     * @readonly
     */
    readonly textures: Record<string, Texture> | null;
    /**
     * The center of the views in the space of the object. Updated by {@link ImpostorAtlas#bake}.
     *
     * @type {Vector3}
     * @readonly
     */
    readonly center: Vector3;
    /**
     * The half width of the views, the distance of the object to the y axis through the center. Updated by
     * {@link ImpostorAtlas#bake}.
     *
     * @type {number}
     * @readonly
     */
    readonly halfWidth: number;
    /**
     * The half height of the views of each elevation. Updated by {@link ImpostorAtlas#bake}.
     *
     * @type {Array<number>}
     * @readonly
     */
    readonly halfHeights: Array<number>;
    /**
     * The size of a view in texels. Updated by {@link ImpostorAtlas#bake}.
     *
     * @type {Vector2}
     * @readonly
     */
    readonly tileSize: Vector2;
    /**
     * The bounding sphere of the views in the space of the object. Updated by {@link ImpostorAtlas#bake}.
     *
     * @type {Sphere}
     * @readonly
     */
    readonly boundingSphere: Sphere;
    /**
     * The radius in pixels of the bounding sphere on the screen below which objects are drawn as impostors.
     *
     * @type {number}
     * @default 24
     */
    screenRadius: number;
    /**
     * The radius in shadow map texels of the bounding sphere below which shadow casters are drawn as impostors.
     *
     * @type {number}
     * @default 12
     */
    shadowScreenRadius: number;
    /**
     * The alpha test of the default material.
     *
     * @type {number}
     * @default 0.5
     */
    alphaTest: number;
    /**
     * The material of the impostor, a standard material showing the baked albedo and normals by default, alpha-tested
     * with alpha to coverage. Custom materials read the atlases with {@link ImpostorAtlas#sample}, before or after the
     * bake. Alpha-tested materials discard the background of the views.
     *
     * @type {Material}
     */
    material: Material;
    /**
     * Returns the value of an output of the bake for the current fragment of the impostor: the views nearest to the
     * camera, blended by {@link ImpostorAtlas#impostorBlendNode}. The `albedo` output returns the blended coverage in its
     * alpha. Only valid in the materials of impostors.
     *
     * @param {string} [name='albedo'] - The name of the output.
     * @return {Node<vec4>} The value.
     */
    sample(name?: string): Node<"vec4">;
    /**
     * Returns the two views of a row nearest to the azimuth of the camera, for the current fragment of the impostor:
     * the values of an output and the coverage of the views. They are blended by the blend functions, see
     * {@link ImpostorAtlas#impostorBlendNode}. Only valid in the materials of impostors.
     *
     * @param {string} name - The name of the output.
     * @param {Node<float>} row - The row of views.
     * @return {{valueA: Node<vec4>, valueB: Node<vec4>, alphaA: Node<float>, alphaB: Node<float>}} The two views.
     */
    sampleRow(name: string, row: Node<"float">): {
        valueA: Node<"vec4">;
        valueB: Node<"vec4">;
        alphaA: Node<"float">;
        alphaB: Node<"float">;
    };
    /**
     * Bakes the views of the object and resets {@link ImpostorAtlas#needsUpdate}. It can be baked again, after a change
     * of the object or of the options: the atlases are replaced, the materials sampling them follow.
     *
     * @param {WebGPURenderer} renderer - The renderer.
     * @return {ImpostorAtlas} A reference to this atlas.
     */
    bake(renderer: WebGPURenderer): this;
    /**
     * Frees the GPU-related resources of the atlas: its textures and material.
     */
    dispose(): void;
}
