import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogArticlesAndPublicationsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogArticlesAndPublicationsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
