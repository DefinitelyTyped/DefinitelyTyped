import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogVersionItemsBatchPost from "./product-catalog-version-items-batch-post";
/**
 * ProductCatalogVersionItemsBatch
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogVersionItemsBatch extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogVersionItemsBatchPost>;
}
