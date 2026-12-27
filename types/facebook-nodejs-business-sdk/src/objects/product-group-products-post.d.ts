import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductGroupProductsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductGroupProductsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
