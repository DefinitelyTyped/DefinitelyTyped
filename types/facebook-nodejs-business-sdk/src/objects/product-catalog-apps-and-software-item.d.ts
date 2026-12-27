import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogAppsAndSoftwareItem
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogAppsAndSoftwareItem extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gendelete(params?: Record<string, any>): Promise<any>;
}
