import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsSubscriptionGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsSubscriptionGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
