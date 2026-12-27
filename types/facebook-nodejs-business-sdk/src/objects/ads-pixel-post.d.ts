import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsPixelPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsPixelPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
