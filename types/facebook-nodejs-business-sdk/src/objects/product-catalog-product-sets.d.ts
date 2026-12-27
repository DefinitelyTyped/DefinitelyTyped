import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogProductSetsPost from "./product-catalog-product-sets-post";
/**
 * ProductCatalogProductSets
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProductSets extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogProductSetsPost>;
}
