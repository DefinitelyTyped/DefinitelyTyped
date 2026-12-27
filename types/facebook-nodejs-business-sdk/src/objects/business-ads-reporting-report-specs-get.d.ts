import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * BusinessAdsReportingReportSpecsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class BusinessAdsReportingReportSpecsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
