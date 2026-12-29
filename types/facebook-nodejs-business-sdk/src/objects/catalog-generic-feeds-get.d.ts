import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CatalogGenericFeedsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CatalogGenericFeedsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
