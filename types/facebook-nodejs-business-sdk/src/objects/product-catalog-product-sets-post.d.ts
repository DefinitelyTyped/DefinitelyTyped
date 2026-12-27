import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogProductSetsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProductSetsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        filter: "filter";
        id: "id";
        name: "name";
        parent_id: "parent_id";
        product_catalog: "product_catalog";
        product_count: "product_count";
        retailer_id: "retailer_id";
    }>;
}
