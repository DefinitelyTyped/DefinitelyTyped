import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsCampaignPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsCampaignPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        report_run_id: "report_run_id";
    }>;
}
