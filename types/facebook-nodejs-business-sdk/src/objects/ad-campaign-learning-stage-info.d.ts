import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignLearningStageInfo
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignLearningStageInfo extends AbstractCrudObject {
    static get Fields(): Readonly<{
        attribution_windows: "attribution_windows";
        cas_segment: "cas_segment";
        conversions: "conversions";
        current_budget_prediction: "current_budget_prediction";
        dynamic_lp_conversions_threshold: "dynamic_lp_conversions_threshold";
        dynamic_lp_days_threshold: "dynamic_lp_days_threshold";
        dynamic_lp_status: "dynamic_lp_status";
        is_one_to_one_cbo_budget: "is_one_to_one_cbo_budget";
        last_sig_edit_ts: "last_sig_edit_ts";
        recommended_budget_prediction: "recommended_budget_prediction";
        sigedit_removal: "sigedit_removal";
        status: "status";
    }>;
}
