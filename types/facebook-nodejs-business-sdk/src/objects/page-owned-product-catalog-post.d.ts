import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * PageOwnedProductCatalogPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PageOwnedProductCatalogPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
