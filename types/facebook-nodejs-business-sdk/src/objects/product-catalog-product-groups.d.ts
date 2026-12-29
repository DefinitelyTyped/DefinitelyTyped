import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogProductGroupsPost from "./product-catalog-product-groups-post";
/**
 * ProductCatalogProductGroups
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProductGroups extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogProductGroupsPost>;
}
