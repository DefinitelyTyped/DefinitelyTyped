import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * PartnershipAdContentListSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PartnershipAdContentListSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        list_id: "list_id";
    }>;
}
