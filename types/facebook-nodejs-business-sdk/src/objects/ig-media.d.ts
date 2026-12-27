import { AbstractCrudObject } from "./../abstract-crud-object";
import AbstractObject from "./../abstract-object";
import Cursor from "./../cursor";
import BrandedContentShadowIGUserID from "./branded-content-shadow-ig-user-id";
import IGComment from "./ig-comment";
import ShadowIGMediaProductTags from "./shadow-ig-media-product-tags";
/**
 * IGMedia
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IGMedia extends AbstractCrudObject {
    static get Fields(): Readonly<{
        alt_text: "alt_text";
        audio_id: "audio_id";
        boost_eligibility_info: "boost_eligibility_info";
        caption: "caption";
        comments_count: "comments_count";
        copyright_check_information: "copyright_check_information";
        current_live_viewer_count: "current_live_viewer_count";
        has_poll: "has_poll";
        has_slider: "has_slider";
        id: "id";
        ig_id: "ig_id";
        ingest_first_video_received_time: "ingest_first_video_received_time";
        ingest_is_ready_to_start: "ingest_is_ready_to_start";
        ingest_key: "ingest_key";
        ingest_last_heartbeat_time: "ingest_last_heartbeat_time";
        ingest_state: "ingest_state";
        ingest_url: "ingest_url";
        ingest_video_height: "ingest_video_height";
        ingest_video_width: "ingest_video_width";
        is_ai_generated: "is_ai_generated";
        is_comment_enabled: "is_comment_enabled";
        is_shared_to_feed: "is_shared_to_feed";
        legacy_instagram_media_id: "legacy_instagram_media_id";
        like_count: "like_count";
        live_reactions: "live_reactions";
        live_status: "live_status";
        media_audio_type: "media_audio_type";
        media_product_type: "media_product_type";
        media_type: "media_type";
        media_url: "media_url";
        owner: "owner";
        permalink: "permalink";
        reposts_count: "reposts_count";
        saved_count: "saved_count";
        shares_count: "shares_count";
        shortcode: "shortcode";
        thumbnail_url: "thumbnail_url";
        timestamp: "timestamp";
        total_comments_count: "total_comments_count";
        total_like_count: "total_like_count";
        total_views_count: "total_views_count";
        username: "username";
        video_title: "video_title";
        view_count: "view_count";
    }>;
    static get Status(): Readonly<{
        ended: "ENDED";
        started: "STARTED";
    }>;
    getBoostAdsList(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    getBrandedContentPartnerPromote(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    createBrandedContentPartnerPromote(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<BrandedContentShadowIGUserID>;
    getChildren(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    getCollaborators(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    getComments(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    createComment(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<IGComment>;
    getInsights(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    deletePartnershipAdCode(params?: Record<string, any>): Promise<any>;
    createPartnershipAdCode(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AbstractObject>;
    getProductTags(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    createProductTag(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ShadowIGMediaProductTags>;
    delete(fields: string[], params?: Record<string, any>): Promise<AbstractObject>;
    get(fields: string[], params?: Record<string, any>): Promise<IGMedia>;
    update(fields: string[], params?: Record<string, any>): Promise<IGMedia>;
}
