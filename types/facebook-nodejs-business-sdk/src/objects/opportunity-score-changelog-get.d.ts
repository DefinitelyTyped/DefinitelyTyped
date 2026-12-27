import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * OpportunityScoreChangelogGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class OpportunityScoreChangelogGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
