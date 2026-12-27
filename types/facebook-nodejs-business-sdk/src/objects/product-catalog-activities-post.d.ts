import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogActivitiesPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogActivitiesPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
