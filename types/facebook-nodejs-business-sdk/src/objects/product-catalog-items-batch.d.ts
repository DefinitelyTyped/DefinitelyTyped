import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogItemsBatchPost from "./product-catalog-items-batch-post";
/**
 * ProductCatalogItemsBatch
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogItemsBatch extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogItemsBatchPost>;
}
