import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignGoal
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignGoal extends AbstractCrudObject {
    static get Fields(): Readonly<{
        engaged_audiences_audience_label_exclusions: "engaged_audiences_audience_label_exclusions";
        engaged_audiences_audience_label_inclusions: "engaged_audiences_audience_label_inclusions";
        engaged_audiences_exclusions: "engaged_audiences_exclusions";
        engaged_audiences_inclusions: "engaged_audiences_inclusions";
        existing_customers_audience_label_exclusions: "existing_customers_audience_label_exclusions";
        existing_customers_audience_label_inclusions: "existing_customers_audience_label_inclusions";
        existing_customers_auto_exclusion_retention_days: "existing_customers_auto_exclusion_retention_days";
        existing_customers_exclusion_auto_selection_state: "existing_customers_exclusion_auto_selection_state";
        existing_customers_exclusions: "existing_customers_exclusions";
        existing_customers_inclusions: "existing_customers_inclusions";
        is_ca_expansion_enabled: "is_ca_expansion_enabled";
        is_lookalike_inclusion_enabled: "is_lookalike_inclusion_enabled";
        lookalike_inclusions: "lookalike_inclusions";
        type: "type";
    }>;
}
