import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedArticlesAndPublicationsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedArticlesAndPublicationsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
    static get DisplayFormat(): Readonly<{
        carousel_ad: "CAROUSEL_AD";
        shops_pdp: "SHOPS_PDP";
        single_ad: "SINGLE_AD";
    }>;
}
