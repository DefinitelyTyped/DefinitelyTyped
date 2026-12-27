import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * OfflineConversionDataSetUploadsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class OfflineConversionDataSetUploadsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
    static get Order(): Readonly<{
        ascending: "ASCENDING";
        descending: "DESCENDING";
    }>;
    static get SortBy(): Readonly<{
        api_calls: "API_CALLS";
        creation_time: "CREATION_TIME";
        event_time_max: "EVENT_TIME_MAX";
        event_time_min: "EVENT_TIME_MIN";
        first_upload_time: "FIRST_UPLOAD_TIME";
        is_excluded_for_lift: "IS_EXCLUDED_FOR_LIFT";
        last_upload_time: "LAST_UPLOAD_TIME";
    }>;
}
