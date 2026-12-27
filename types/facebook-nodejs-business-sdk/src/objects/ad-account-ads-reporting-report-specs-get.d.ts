import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountAdsReportingReportSpecsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAdsReportingReportSpecsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
