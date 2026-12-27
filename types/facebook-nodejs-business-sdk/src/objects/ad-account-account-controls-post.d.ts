import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountAccountControlsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAccountControlsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        error_code: "error_code";
        error_message: "error_message";
        id: "id";
        success: "success";
    }>;
}
