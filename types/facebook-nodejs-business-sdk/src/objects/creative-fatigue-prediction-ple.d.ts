import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CreativeFatiguePredictionPLE
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CreativeFatiguePredictionPLE extends AbstractCrudObject {
    static get Fields(): Readonly<{
        cpr_lift_estimation: "cpr_lift_estimation";
        should_display: "should_display";
    }>;
}
