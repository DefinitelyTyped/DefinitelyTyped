import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
/**
 * AdsValueAdjustmentRuleCollection
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsValueAdjustmentRuleCollection extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
        is_default_setting: "is_default_setting";
        last_attach_time: "last_attach_time";
        name: "name";
        product_type: "product_type";
        status: "status";
    }>;
    static get EntryPoint(): Readonly<{
        advertising_settings: "ADVERTISING_SETTINGS";
        l2_audience: "L2_AUDIENCE";
        l2_conversion_location: "L2_CONVERSION_LOCATION";
        l2_global: "L2_GLOBAL";
        l2_nca_goal: "L2_NCA_GOAL";
        l2_placement: "L2_PLACEMENT";
    }>;
    static get Origin(): Readonly<{
        advantage_audience_guidance_suggested: "ADVANTAGE_AUDIENCE_GUIDANCE_SUGGESTED";
        advertiser_created: "ADVERTISER_CREATED";
        placement_guidance_suggested: "PLACEMENT_GUIDANCE_SUGGESTED";
        placement_personalized_suggested: "PLACEMENT_PERSONALIZED_SUGGESTED";
        translated_from_bid_multipliers: "TRANSLATED_FROM_BID_MULTIPLIERS";
    }>;
    static get ProductType(): Readonly<{
        audience: "AUDIENCE";
        leadgen_ads: "LEADGEN_ADS";
        omni_channel: "OMNI_CHANNEL";
    }>;
    static get Status(): Readonly<{
        active: "ACTIVE";
        deleted: "DELETED";
        draft: "DRAFT";
    }>;
    createDeleteRuleSet(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdsValueAdjustmentRuleCollection>;
    getRules(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    get(fields: string[], params?: Record<string, any>): Promise<AdsValueAdjustmentRuleCollection>;
    update(fields: string[], params?: Record<string, any>): Promise<AdsValueAdjustmentRuleCollection>;
}
