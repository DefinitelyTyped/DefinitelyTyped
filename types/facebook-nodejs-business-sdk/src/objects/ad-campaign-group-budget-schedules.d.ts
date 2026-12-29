import { AbstractCrudObject } from "./../abstract-crud-object";
import AdCampaignGroupBudgetSchedulesPost from "./ad-campaign-group-budget-schedules-post";
/**
 * AdCampaignGroupBudgetSchedules
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignGroupBudgetSchedules extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdCampaignGroupBudgetSchedulesPost>;
}
