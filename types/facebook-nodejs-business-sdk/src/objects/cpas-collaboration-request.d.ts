import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CPASCollaborationRequest
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CPASCollaborationRequest extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_account_id: "ad_account_id";
        ad_account_name: "ad_account_name";
        archived_time: "archived_time";
        brands: "brands";
        catalog_segment: "catalog_segment";
        collaborative_ads_share_settings: "collaborative_ads_share_settings";
        contact_email: "contact_email";
        contact_first_name: "contact_first_name";
        contact_last_name: "contact_last_name";
        creation_time: "creation_time";
        id: "id";
        phone_number: "phone_number";
        receiver_business: "receiver_business";
        requester_agency_or_brand: "requester_agency_or_brand";
        seller_id: "seller_id";
        sender_business: "sender_business";
        sender_client_business: "sender_client_business";
        shop_url: "shop_url";
        source: "source";
        status: "status";
    }>;
    static get RequestRole(): Readonly<{
        receiver: "RECEIVER";
        sender: "SENDER";
    }>;
    static get Source(): Readonly<{
        external: "EXTERNAL";
        internal: "INTERNAL";
        self_serve: "SELF_SERVE";
        self_serve_ads_manager: "SELF_SERVE_ADS_MANAGER";
        self_serve_contact_form: "SELF_SERVE_CONTACT_FORM";
    }>;
    get(fields: string[], params?: Record<string, any>): Promise<CPASCollaborationRequest>;
}
