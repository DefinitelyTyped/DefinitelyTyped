import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeFeatureCustomizations
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeFeatureCustomizations extends AbstractCrudObject {
    static get Fields(): Readonly<{
        aspect_ratio_config: "aspect_ratio_config";
        background_color: "background_color";
        catalog_feed_tag_name: "catalog_feed_tag_name";
        fb_feed_tag_name: "fb_feed_tag_name";
        fb_reels_tag_name: "fb_reels_tag_name";
        fb_story_tag_name: "fb_story_tag_name";
        font_name: "font_name";
        ig_feed_tag_name: "ig_feed_tag_name";
        ig_reels_tag_name: "ig_reels_tag_name";
        ig_stream_tag_name: "ig_stream_tag_name";
        image_crop_style: "image_crop_style";
        pe_carousel: "pe_carousel";
        recomposition_type: "recomposition_type";
        showcase_card_display: "showcase_card_display";
        text_extraction: "text_extraction";
        text_style: "text_style";
    }>;
}
