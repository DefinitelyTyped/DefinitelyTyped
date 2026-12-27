import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogAppsAndSoftwarePost from "./product-catalog-apps-and-software-post";
/**
 * ProductCatalogAppsAndSoftware
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogAppsAndSoftware extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogAppsAndSoftwarePost>;
}
