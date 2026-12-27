import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductGroupDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductGroupDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
