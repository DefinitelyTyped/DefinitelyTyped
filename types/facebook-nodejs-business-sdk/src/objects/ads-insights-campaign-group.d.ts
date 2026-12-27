import { AbstractCrudObject } from "./../abstract-crud-object";
import AdsInsightsCampaignGroupPost from "./ads-insights-campaign-group-post";
/**
 * AdsInsightsCampaignGroup
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsCampaignGroup extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdsInsightsCampaignGroupPost>;
}
