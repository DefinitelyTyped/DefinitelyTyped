import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductSetDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductSetDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
