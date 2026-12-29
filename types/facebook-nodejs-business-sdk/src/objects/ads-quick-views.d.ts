import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsQuickViews
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsQuickViews extends AbstractCrudObject {
    static get Fields(): Readonly<{
        attribution_windows: "attribution_windows";
        breakdowns: "breakdowns";
        column_fields: "column_fields";
        description: "description";
        grouping: "grouping";
        id: "id";
        is_attribution_windows_disabled: "is_attribution_windows_disabled";
        is_breakdowns_disabled: "is_breakdowns_disabled";
        is_columns_and_sort_disabled: "is_columns_and_sort_disabled";
        is_filters_disabled: "is_filters_disabled";
        is_grouping_disabled: "is_grouping_disabled";
        name: "name";
        owner: "owner";
        permission: "permission";
        quick_view_type: "quick_view_type";
        sort: "sort";
        time_stamp_last_used_by_owner: "time_stamp_last_used_by_owner";
    }>;
    get(fields: string[], params?: Record<string, any>): Promise<AdsQuickViews>;
}
