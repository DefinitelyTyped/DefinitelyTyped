import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsPixelCustomAttributionSource
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsPixelCustomAttributionSource extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
        is_eligible: "is_eligible";
        name: "name";
    }>;
}
