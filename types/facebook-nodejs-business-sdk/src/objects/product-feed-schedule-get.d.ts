import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedScheduleGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedScheduleGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        day_of_month: "day_of_month";
        day_of_week: "day_of_week";
        feed_schedule_mode: "feed_schedule_mode";
        hour: "hour";
        id: "id";
        interval: "interval";
        interval_count: "interval_count";
        minute: "minute";
        next_scheduled_upload_time: "next_scheduled_upload_time";
        status: "status";
        timezone: "timezone";
        url: "url";
        username: "username";
    }>;
    static get FeedScheduleMode(): Readonly<{
        automatic: "AUTOMATIC";
        fixed: "FIXED";
    }>;
    static get Status(): Readonly<{
        active: "ACTIVE";
        suspended: "SUSPENDED";
        waiting_on_other_feed: "WAITING_ON_OTHER_FEED";
    }>;
}
