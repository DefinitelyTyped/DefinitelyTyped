import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsCampaignGroupPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsCampaignGroupPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        report_run_id: "report_run_id";
    }>;
}
