import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IntegrityAppealGetAdAppealEligibility
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppealGetAdAppealEligibility extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_id: "ad_id";
        ineligibility_reason: "ineligibility_reason";
        is_eligible: "is_eligible";
    }>;
}
