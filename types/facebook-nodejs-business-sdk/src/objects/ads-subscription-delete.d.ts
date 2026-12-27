import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsSubscriptionDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsSubscriptionDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
