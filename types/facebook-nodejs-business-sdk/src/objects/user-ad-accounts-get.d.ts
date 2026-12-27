import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * UserAdAccountsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class UserAdAccountsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
}
