import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductItemDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductItemDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
