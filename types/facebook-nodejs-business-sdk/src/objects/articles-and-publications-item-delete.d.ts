import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ArticlesAndPublicationsItemDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ArticlesAndPublicationsItemDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
