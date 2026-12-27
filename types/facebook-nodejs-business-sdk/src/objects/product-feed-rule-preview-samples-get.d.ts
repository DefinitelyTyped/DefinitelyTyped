import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedRulePreviewSamplesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedRulePreviewSamplesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
