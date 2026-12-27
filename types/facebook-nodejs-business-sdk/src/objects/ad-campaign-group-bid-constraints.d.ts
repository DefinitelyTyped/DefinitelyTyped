import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignGroupBidConstraints
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignGroupBidConstraints extends AbstractCrudObject {
    static get Fields(): Readonly<{
        cpa_average_target: "cpa_average_target";
        roas_average_floor: "roas_average_floor";
    }>;
}
