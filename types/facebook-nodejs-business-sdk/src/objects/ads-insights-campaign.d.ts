import { AbstractCrudObject } from "./../abstract-crud-object";
import AdsInsightsCampaignPost from "./ads-insights-campaign-post";
/**
 * AdsInsightsCampaign
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsCampaign extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdsInsightsCampaignPost>;
}
