import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeAutomationSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeAutomationSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        decision_type: "decision_type";
        enrollment_status: "enrollment_status";
    }>;
}
