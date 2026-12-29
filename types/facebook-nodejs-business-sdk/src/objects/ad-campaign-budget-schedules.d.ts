import { AbstractCrudObject } from "./../abstract-crud-object";
import AdCampaignBudgetSchedulesPost from "./ad-campaign-budget-schedules-post";
/**
 * AdCampaignBudgetSchedules
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignBudgetSchedules extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdCampaignBudgetSchedulesPost>;
}
