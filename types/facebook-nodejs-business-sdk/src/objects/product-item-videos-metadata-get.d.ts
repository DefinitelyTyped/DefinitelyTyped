import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductItemVideosMetadataGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductItemVideosMetadataGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
