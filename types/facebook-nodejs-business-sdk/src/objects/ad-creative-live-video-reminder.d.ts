import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeLiveVideoReminder
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeLiveVideoReminder extends AbstractCrudObject {
    static get Fields(): Readonly<{
        enroll_status: "enroll_status";
        start_time: "start_time";
    }>;
}
