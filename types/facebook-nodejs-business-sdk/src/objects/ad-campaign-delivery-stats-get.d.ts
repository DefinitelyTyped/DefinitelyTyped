import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignDeliveryStatsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignDeliveryStatsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
