import { BufferGeometry, Material, Mesh } from "three/webgpu";
import { ImpostorAtlas } from "../utils/ImpostorAtlas.js";

/**
 * A card drawing the views of an {@link ImpostorAtlas}: it turns about its y axis toward the camera and tilts with the
 * elevation of the view, in any pipeline of the renderer, alone or as a level of a {@link LOD}. The atlas is baked
 * before the card is drawn, the first time and when {@link ImpostorAtlas#needsUpdate} is set. Many impostors can draw
 * the same atlas and its material: a custom material is set to the atlas, not to the impostors, see
 * {@link ImpostorAtlas#material}.
 *
 * ```js
 * const atlas = new ImpostorAtlas( tree );
 *
 * const lod = new LOD();
 * lod.addLevel( tree, 0 );
 * lod.addLevel( new Impostor( atlas ), 150 );
 * ```
 *
 * Instanced impostors are drawn by the meshlet drawing pipelines only, see `MeshletDrawingPipeline.setImpostor()`.
 *
 * This class is experimental and its interface might change.
 *
 * @augments Mesh
 * @three_import import { Impostor } from 'three/addons/objects/Impostor.js';
 */
export class Impostor extends Mesh<BufferGeometry, Material> {
    /**
     * Constructs a new impostor.
     *
     * @param {ImpostorAtlas} atlas - The atlas drawn by the impostor.
     */
    constructor(atlas: ImpostorAtlas);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isImpostor: true;
    /**
     * The atlas drawn by the impostor.
     *
     * @type {ImpostorAtlas}
     */
    atlas: ImpostorAtlas;
}
