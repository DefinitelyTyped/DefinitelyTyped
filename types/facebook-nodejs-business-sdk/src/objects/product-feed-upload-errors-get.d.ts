import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedUploadErrorsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedUploadErrorsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
}
