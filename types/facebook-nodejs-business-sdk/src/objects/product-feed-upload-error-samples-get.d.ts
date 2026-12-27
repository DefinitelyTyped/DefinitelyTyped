import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedUploadErrorSamplesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedUploadErrorSamplesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
