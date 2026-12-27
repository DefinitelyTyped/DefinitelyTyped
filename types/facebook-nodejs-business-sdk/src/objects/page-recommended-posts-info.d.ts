import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * PageRecommendedPostsInfo
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PageRecommendedPostsInfo extends AbstractCrudObject {
    static get Fields(): Readonly<{
        recommendation_source: "recommendation_source";
        recommended_posts: "recommended_posts";
    }>;
}
