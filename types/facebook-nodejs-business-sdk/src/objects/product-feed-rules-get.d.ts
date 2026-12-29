import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedRulesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedRulesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
}
