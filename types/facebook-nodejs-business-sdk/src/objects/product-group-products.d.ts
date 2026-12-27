import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductGroupProductsPost from "./product-group-products-post";
/**
 * ProductGroupProducts
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductGroupProducts extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductGroupProductsPost>;
}
