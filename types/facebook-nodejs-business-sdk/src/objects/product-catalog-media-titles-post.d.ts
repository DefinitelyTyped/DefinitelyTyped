import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogMediaTitlesPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogMediaTitlesPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
