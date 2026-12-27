import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CustomAttributionDataset
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CustomAttributionDataset extends AbstractCrudObject {
    static get Fields(): Readonly<{
        app: "app";
        pixel: "pixel";
    }>;
}
