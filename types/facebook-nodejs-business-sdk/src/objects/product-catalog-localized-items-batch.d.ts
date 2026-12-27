import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogLocalizedItemsBatchPost from "./product-catalog-localized-items-batch-post";
/**
 * ProductCatalogLocalizedItemsBatch
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogLocalizedItemsBatch extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogLocalizedItemsBatchPost>;
}
