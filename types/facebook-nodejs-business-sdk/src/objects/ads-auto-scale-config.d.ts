import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsAutoScaleConfig
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsAutoScaleConfig extends AbstractCrudObject {
    static get Fields(): Readonly<{
        budget_value: "budget_value";
        budget_value_type: "budget_value_type";
        is_enabled: "is_enabled";
    }>;
}
