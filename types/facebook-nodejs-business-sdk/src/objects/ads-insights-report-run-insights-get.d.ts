import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsReportRunInsightsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsReportRunInsightsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
}
