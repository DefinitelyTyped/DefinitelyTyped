import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogMediaTitleDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogMediaTitleDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
