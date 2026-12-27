import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IntegrityAppealGetAdAppealBulkStatus
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppealGetAdAppealBulkStatus extends AbstractCrudObject {
    static get Fields(): Readonly<{
        results: "results";
    }>;
}
