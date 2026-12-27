import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogAppsAndSoftwareItemDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogAppsAndSoftwareItemDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
