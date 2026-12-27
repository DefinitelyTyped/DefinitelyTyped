import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountAdsCreateAd
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAdsCreateAd extends AbstractCrudObject {
    static get Fields(): Readonly<{
        __firstOneOf: "__firstOneOf";
        __secondOneOf: "__secondOneOf";
    }>;
}
