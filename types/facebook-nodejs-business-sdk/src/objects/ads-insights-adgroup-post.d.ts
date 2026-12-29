import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsAdgroupPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsAdgroupPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        report_run_id: "report_run_id";
    }>;
}
