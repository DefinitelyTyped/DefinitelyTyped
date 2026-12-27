import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogArticlesAndPublicationsPost from "./product-catalog-articles-and-publications-post";
/**
 * ProductCatalogArticlesAndPublications
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogArticlesAndPublications extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogArticlesAndPublicationsPost>;
}
