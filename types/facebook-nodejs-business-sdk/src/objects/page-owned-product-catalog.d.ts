import { AbstractCrudObject } from "./../abstract-crud-object";
import PageOwnedProductCatalogPost from "./page-owned-product-catalog-post";
/**
 * PageOwnedProductCatalog
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PageOwnedProductCatalog extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<PageOwnedProductCatalogPost>;
}
