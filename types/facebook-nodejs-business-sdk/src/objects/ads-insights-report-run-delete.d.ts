import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsInsightsReportRunDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsReportRunDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
