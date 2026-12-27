import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountAdVideosGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAdVideosGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
}
