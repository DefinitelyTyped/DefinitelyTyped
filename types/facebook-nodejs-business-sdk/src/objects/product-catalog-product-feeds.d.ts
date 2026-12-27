import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogProductFeedsPost from "./product-catalog-product-feeds-post";
/**
 * ProductCatalogProductFeeds
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProductFeeds extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogProductFeedsPost>;
}
