import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeWAMOWhatsAppIdentitySpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeWAMOWhatsAppIdentitySpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        wamo_whatsapp_identity_id: "wamo_whatsapp_identity_id";
        whatsapp_phone_number: "whatsapp_phone_number";
    }>;
}
