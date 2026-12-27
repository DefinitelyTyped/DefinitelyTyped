import { AbstractCrudObject } from "./../abstract-crud-object";
import AdAccountAdsCreateAd from "./ad-account-ads-create-ad";
/**
 * AdAccountAds
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAds extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gencreatead(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdAccountAdsCreateAd>;
}
