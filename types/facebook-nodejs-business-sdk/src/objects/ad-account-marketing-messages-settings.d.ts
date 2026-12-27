import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountMarketingMessagesSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountMarketingMessagesSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        whatsapp_activation_status: "whatsapp_activation_status";
    }>;
}
