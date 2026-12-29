import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogMediaTitlesPost from "./product-catalog-media-titles-post";
/**
 * ProductCatalogMediaTitles
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogMediaTitles extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogMediaTitlesPost>;
}
