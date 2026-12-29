import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * UserPageOneTimeOptInTokenSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class UserPageOneTimeOptInTokenSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        creation_timestamp: "creation_timestamp";
        custom_audience_ids: "custom_audience_ids";
        next_eligible_time: "next_eligible_time";
        next_eligible_time_for_paid_messaging: "next_eligible_time_for_paid_messaging";
        notification_messages_frequency: "notification_messages_frequency";
        notification_messages_reoptin: "notification_messages_reoptin";
        notification_messages_timezone: "notification_messages_timezone";
        notification_messages_token: "notification_messages_token";
        recipient_id: "recipient_id";
        token_expiry_timestamp: "token_expiry_timestamp";
        topic_title: "topic_title";
        user_token_status: "user_token_status";
        id: "id";
    }>;
    static get OptInSource(): Readonly<{
        comment_automation: "COMMENT_AUTOMATION";
        ctm: "CTM";
        reply_automation: "REPLY_AUTOMATION";
        subscriber_list: "SUBSCRIBER_LIST";
    }>;
    get(fields: string[], params?: Record<string, any>): Promise<UserPageOneTimeOptInTokenSettings>;
}
