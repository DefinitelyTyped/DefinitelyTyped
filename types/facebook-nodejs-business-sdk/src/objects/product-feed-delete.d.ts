import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
