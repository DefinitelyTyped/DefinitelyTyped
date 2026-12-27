import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductItemProductSetsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductItemProductSetsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
