import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * TargetingSubscriberUniverse
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class TargetingSubscriberUniverse extends AbstractCrudObject {
    static get Fields(): Readonly<{
        messaging_customer_base_for_whatsapp: "messaging_customer_base_for_whatsapp";
        messenger_subscriber_pool: "messenger_subscriber_pool";
        messenger_subscriber_source: "messenger_subscriber_source";
        whatsapp_subscriber_source: "whatsapp_subscriber_source";
    }>;
}
