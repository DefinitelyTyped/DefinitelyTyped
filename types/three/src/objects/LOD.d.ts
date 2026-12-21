import { Camera } from "../cameras/Camera.js";
import { JSONMeta, Object3D, Object3DEventMap, Object3DJSON, Object3DJSONObject } from "../core/Object3D.js";
import { Intersection, Raycaster } from "../core/Raycaster.js";

export interface LODJSONObject extends Object3DJSONObject {
    autoUpdate?: boolean;
    transition?: boolean;

    levels: Array<{
        object: string;
        distance: number;
        hysteresis: number;
    }>;
}

export interface LODJSON extends Object3DJSON {
    object: LODJSONObject;
}

/**
 * A component for providing a basic Level of Detail (LOD) mechanism.
 *
 * Every LOD level is associated with an object, and rendering can be switched
 * between them at the distances specified. Typically you would create, say,
 * three meshes, one for far away (low detail), one for mid range (medium
 * detail) and one for close up (high detail).
 *
 * ```js
 * const lod = new THREE.LOD();
 * const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
 *
 * //Create spheres with 3 levels of detail and create new LOD levels for them
 * for( let i = 0; i < 3; i++ ) {
 *
 * 	const geometry = new THREE.IcosahedronGeometry( 10, 3 - i );
 * 	const mesh = new THREE.Mesh( geometry, material );
 * 	lod.addLevel( mesh, i * 75 );
 *
 * }
 *
 * scene.add( lod );
 * ```
 *
 * @augments Object3D
 */
export class LOD<TEventMap extends Object3DEventMap = Object3DEventMap> extends Object3D<TEventMap> {
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isLOD: true;
    /**
     * This array holds the LOD levels.
     *
     * @name LOD#levels
     * @type {Array<{object:Object3D,distance:number,hysteresis:number}>}
     */
    readonly levels: Array<{
        object: Object3D;
        distance: number;
        hysteresis: number;
    }>;
    /**
     * Whether the LOD object is updated automatically by the renderer per frame
     * or not. If set to `false`, you have to call {@link LOD#update} in the
     * render loop by yourself.
     *
     * @type {boolean}
     * @default true
     */
    autoUpdate: boolean;
    /**
     * Whether adjacent levels crossfade instead of switching at once. The `hysteresis` of a level
     * becomes the band before its distance over which it fades in while the previous level fades out:
     * both levels are visible in the band, their materials blend them with {@link lodTransition} or
     * {@link lodDither}.
     *
     * @type {boolean}
     * @default false
     */
    transition: boolean;
    copy(source: LOD): this;
    /**
     * Adds a mesh that will display at a certain distance and greater. Typically
     * the further away the distance, the lower the detail on the mesh.
     *
     * @param {Object3D} object - The 3D object to display at this level.
     * @param {number} [distance=0] - The distance at which to display this level of detail.
     * @param {number} [hysteresis=0] - Threshold used to avoid flickering at LOD boundaries, as a fraction of distance.
     * With {@link LOD#transition}, the band before the distance over which this level crossfades with the previous one.
     * @return {LOD} A reference to this instance.
     */
    addLevel(object: Object3D, distance?: number, hysteresis?: number): this;
    /**
     * Removes the level whose distance value equals the given distance.
     * Returns `true` when the level has been removed. Otherwise `false`.
     *
     * @param {number} distance - Distance of the level to remove.
     * @return {boolean} Whether the level has been removed or not.
     */
    removeLevel(distance: number): boolean;
    /**
     * Returns the currently active LOD level index.
     *
     * @return {number} The current active LOD level index.
     */
    getCurrentLevel(): number;
    /**
     * Returns the progress of the crossfade from the current level to the next one, from `0`
     * to `1`. `0` when the current level is drawn alone, see {@link LOD#transition}.
     *
     * @return {number} The progress of the transition.
     */
    getTransitionProgress(): number;
    /**
     * Returns a reference to the 3D object of the level that is active at the
     * given distance, i.e. the last level whose distance (reduced by `distance * hysteresis`
     * if its object is visible) is less than or equal to the given distance, or the
     * first level if there is none.
     *
     * @param {number} distance - The LOD distance.
     * @return {?Object3D} The found 3D object. `null` if no levels are defined.
     */
    getObjectForDistance(distance: number): Object3D | null;
    /**
     * Computes intersection points between a casted ray and this LOD.
     *
     * @param {Raycaster} raycaster - The raycaster.
     * @param {Array<Object>} intersects - The target array that holds the intersection points.
     */
    raycast(raycaster: Raycaster, intersects: Intersection[]): void;
    /**
     * Updates the LOD by computing which LOD level should be visible according
     * to the current distance of the given camera.
     *
     * @param {Camera} camera - The camera the scene is rendered with.
     */
    update(camera: Camera): void;
    toJSON(meta?: JSONMeta): LODJSON;
}
