import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * MetaMomentMakerConfig
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class MetaMomentMakerConfig extends AbstractCrudObject {
    static get Fields(): Readonly<{
        saturation_mode: "saturation_mode";
    }>;
}
