import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeAppExperienceSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeAppExperienceSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_extensions: "ad_extensions";
        collection: "collection";
        details_to_ad_layout: "details_to_ad_layout";
        reveal_details: "reveal_details";
        show_spotlights: "show_spotlights";
        website_summary: "website_summary";
    }>;
}
