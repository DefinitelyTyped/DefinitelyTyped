import { Renderer } from "three/webgpu";

/**
 * A loading screen for the startup of an app. When shown, it follows the files loaded by the default
 * loading manager and the GPU resources created by the renderer until its first frame. Then it fades
 * out and removes itself.
 *
 * ```js
 * const renderer = new THREE.WebGPURenderer();
 *
 * const loadingScreen = new LoadingScreen( renderer );
 * loadingScreen.show();
 * ```
 *
 * @three_import import { LoadingScreen } from 'three/addons/misc/LoadingScreen.js';
 */
export class LoadingScreen {
    /**
     * Constructs a new loading screen.
     *
     * @param {Renderer} renderer - The renderer whose first frame ends the loading.
     */
    constructor(renderer: Renderer);
    /**
     * The renderer whose first frame ends the loading.
     *
     * @type {Renderer}
     */
    renderer: Renderer;
    /**
     * The DOM element of the loading screen.
     *
     * @type {HTMLDivElement}
     */
    domElement: HTMLDivElement;
    /**
     * Whether the loading screen is shown, until it starts to fade out.
     *
     * @type {boolean}
     * @readonly
     * @default false
     */
    readonly visible: boolean;
    /**
     * Shows the loading screen until the files are loaded and the renderer has drawn its first frame.
     * It is meant to be called once, when the app starts.
     *
     * @return {LoadingScreen} A reference to this loading screen.
     */
    show(): LoadingScreen;
    /**
     * Removes the loading screen. It is called automatically when the loading screen has faded out.
     */
    dispose(): void;
}
