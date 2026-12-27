import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * RepeatReachState
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class RepeatReachState extends AbstractCrudObject {
    static get Fields(): Readonly<{
        current_saturation_level: "current_saturation_level";
        forecasted_saturation_level: "forecasted_saturation_level";
        high_saturation_threshold: "high_saturation_threshold";
        should_display_cpr: "should_display_cpr";
    }>;
}
