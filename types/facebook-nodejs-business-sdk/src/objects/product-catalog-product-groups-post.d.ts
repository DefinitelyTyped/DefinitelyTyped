import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogProductGroupsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProductGroupsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
        product_catalog: "product_catalog";
        products: "products";
        retailer_id: "retailer_id";
        variants: "variants";
    }>;
}
