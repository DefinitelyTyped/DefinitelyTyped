import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedUploadsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedUploadsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        end_time: "end_time";
        error_count: "error_count";
        error_report: "error_report";
        errors: "errors";
        filename: "filename";
        id: "id";
        input_method: "input_method";
        num_deleted_items: "num_deleted_items";
        num_detected_items: "num_detected_items";
        num_invalid_items: "num_invalid_items";
        num_persisted_items: "num_persisted_items";
        progresses: "progresses";
        start_time: "start_time";
        upload_complete: "upload_complete";
        url: "url";
        warning_count: "warning_count";
    }>;
    static get InputMethod(): Readonly<{
        google_sheets_fetch: "GOOGLE_SHEETS_FETCH";
        manual_upload: "MANUAL_UPLOAD";
        reupload_existing: "REUPLOAD_EXISTING";
        reupload_last_file: "REUPLOAD_LAST_FILE";
        server_fetch: "SERVER_FETCH";
        user_initiated_server_fetch: "USER_INITIATED_SERVER_FETCH";
    }>;
}
