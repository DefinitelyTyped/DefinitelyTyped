import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * InstagramInsightsResult
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class InstagramInsightsResult extends AbstractCrudObject {
    static get Fields(): Readonly<{
        description: "description";
        id: "id";
        name: "name";
        period: "period";
        title: "title";
        total_value: "total_value";
        values: "values";
    }>;
    static get Breakdown(): Readonly<{
        action_type: "action_type";
        follow_type: "follow_type";
        story_navigation_action_type: "story_navigation_action_type";
        surface_type: "surface_type";
    }>;
    static get Metric(): Readonly<{
        comments: "comments";
        crossposted_views: "crossposted_views";
        facebook_views: "facebook_views";
        follows: "follows";
        ig_reels_avg_watch_time: "ig_reels_avg_watch_time";
        ig_reels_video_view_total_time: "ig_reels_video_view_total_time";
        impressions: "impressions";
        likes: "likes";
        link_clicks: "link_clicks";
        navigation: "navigation";
        profile_activity: "profile_activity";
        profile_visits: "profile_visits";
        reach: "reach";
        reels_skip_rate: "reels_skip_rate";
        replies: "replies";
        reposts: "reposts";
        saved: "saved";
        shares: "shares";
        total_comments: "total_comments";
        total_interactions: "total_interactions";
        total_likes: "total_likes";
        total_views: "total_views";
        views: "views";
    }>;
    static get Period(): Readonly<{
        day: "day";
        days_28: "days_28";
        lifetime: "lifetime";
        month: "month";
        total_over_range: "total_over_range";
        week: "week";
    }>;
    static get MetricType(): Readonly<{
        default: "default";
        time_series: "time_series";
        total_value: "total_value";
    }>;
    static get Timeframe(): Readonly<{
        last_14_days: "last_14_days";
        last_30_days: "last_30_days";
        last_90_days: "last_90_days";
        prev_month: "prev_month";
        this_month: "this_month";
        this_week: "this_week";
    }>;
}
