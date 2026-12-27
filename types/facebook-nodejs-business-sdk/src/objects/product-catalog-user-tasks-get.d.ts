import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogUserTasksGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogUserTasksGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
