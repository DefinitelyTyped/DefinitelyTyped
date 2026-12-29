import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountCreativeStickersPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountCreativeStickersPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
        status: "status";
        success: "success";
    }>;
}
