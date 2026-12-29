import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogActivitiesItemDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogActivitiesItemDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
