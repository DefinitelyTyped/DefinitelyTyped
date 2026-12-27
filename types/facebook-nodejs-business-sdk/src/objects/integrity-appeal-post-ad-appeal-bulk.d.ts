import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IntegrityAppealPostAdAppealBulk
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppealPostAdAppealBulk extends AbstractCrudObject {
    static get Fields(): Readonly<{
        results: "results";
    }>;
}
