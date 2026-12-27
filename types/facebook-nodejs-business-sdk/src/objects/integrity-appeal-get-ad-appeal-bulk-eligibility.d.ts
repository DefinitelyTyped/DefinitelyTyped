import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IntegrityAppealGetAdAppealBulkEligibility
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppealGetAdAppealBulkEligibility extends AbstractCrudObject {
    static get Fields(): Readonly<{
        results: "results";
    }>;
}
