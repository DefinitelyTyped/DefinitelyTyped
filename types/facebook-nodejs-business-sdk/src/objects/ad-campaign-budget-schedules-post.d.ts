import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignBudgetSchedulesPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignBudgetSchedulesPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
