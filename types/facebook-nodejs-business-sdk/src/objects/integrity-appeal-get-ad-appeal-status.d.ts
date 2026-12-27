import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IntegrityAppealGetAdAppealStatus
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppealGetAdAppealStatus extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_id: "ad_id";
        appeal_status: "appeal_status";
    }>;
}
