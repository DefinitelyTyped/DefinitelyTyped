import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeSiteLinksSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeSiteLinksSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        is_defaulting_eligible: "is_defaulting_eligible";
        is_site_link_sticky: "is_site_link_sticky";
        site_link_classification: "site_link_classification";
        site_link_extra_metadata: "site_link_extra_metadata";
        site_link_hash: "site_link_hash";
        site_link_id: "site_link_id";
        site_link_image_hash: "site_link_image_hash";
        site_link_image_url: "site_link_image_url";
        site_link_language: "site_link_language";
        site_link_original_url: "site_link_original_url";
        site_link_recommendation_type: "site_link_recommendation_type";
        site_link_title: "site_link_title";
        site_link_url: "site_link_url";
        site_link_url_anchor: "site_link_url_anchor";
        site_link_url_recommender_type: "site_link_url_recommender_type";
        site_link_website_data_source: "site_link_website_data_source";
    }>;
}
