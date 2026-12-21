import { Texture } from "../../../textures/Texture.js";
import CubeRenderTarget from "../CubeRenderTarget.js";
import Renderer from "../Renderer.js";

declare class BackgroundBlurGenerator {
    constructor(renderer: Renderer);

    fromTexture(texture: Texture, blurriness: number, renderTarget?: CubeRenderTarget | null): CubeRenderTarget;

    dispose(): void;
}

export default BackgroundBlurGenerator;
