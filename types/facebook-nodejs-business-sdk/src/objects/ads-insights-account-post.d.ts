import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsAccountPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsAccountPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        report_run_id: "report_run_id";
    }>;
}
