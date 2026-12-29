import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountLightCampaignsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountLightCampaignsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
        summary: "summary";
    }>;
    static get DatePreset(): Readonly<{
        data_maximum: "DATA_MAXIMUM";
        last_12m: "LAST_12M";
        last_14d: "LAST_14D";
        last_14_days: "LAST_14_DAYS";
        last_180d: "LAST_180D";
        last_180_days: "LAST_180_DAYS";
        last_24m: "LAST_24M";
        last_28d: "LAST_28D";
        last_28_days: "LAST_28_DAYS";
        last_2d: "LAST_2D";
        last_2_days: "LAST_2_DAYS";
        last_30d: "LAST_30D";
        last_30_days: "LAST_30_DAYS";
        last_3d: "LAST_3D";
        last_3_days: "LAST_3_DAYS";
        last_3_months: "LAST_3_MONTHS";
        last_40d: "LAST_40D";
        last_60d: "LAST_60D";
        last_7d: "LAST_7D";
        last_7_days: "LAST_7_DAYS";
        last_8_days: "LAST_8_DAYS";
        last_90d: "LAST_90D";
        last_90_days: "LAST_90_DAYS";
        last_month: "LAST_MONTH";
        last_nd_3_2: "LAST_ND_3_2";
        last_nd_4_3: "LAST_ND_4_3";
        last_nd_5_4: "LAST_ND_5_4";
        last_nd_6_5: "LAST_ND_6_5";
        last_nd_7_6: "LAST_ND_7_6";
        last_nd_8_7: "LAST_ND_8_7";
        last_nm_1_0: "LAST_NM_1_0";
        last_nm_2_0: "LAST_NM_2_0";
        last_nm_3_0: "LAST_NM_3_0";
        last_nm_3_2: "LAST_NM_3_2";
        last_nm_4_3: "LAST_NM_4_3";
        last_nm_5_4: "LAST_NM_5_4";
        last_nq_2_0: "LAST_NQ_2_0";
        last_nq_2_1: "LAST_NQ_2_1";
        last_nq_3_0: "LAST_NQ_3_0";
        last_nq_3_1: "LAST_NQ_3_1";
        last_quarter: "LAST_QUARTER";
        last_week: "LAST_WEEK";
        last_week_mon_sun: "LAST_WEEK_MON_SUN";
        last_week_sun_sat: "LAST_WEEK_SUN_SAT";
        last_year: "LAST_YEAR";
        lifetime: "LIFETIME";
        maximum: "MAXIMUM";
        none: "NONE";
        this_month: "THIS_MONTH";
        this_month_no_today: "THIS_MONTH_NO_TODAY";
        this_quarter: "THIS_QUARTER";
        this_week: "THIS_WEEK";
        this_week_mon_no_today: "THIS_WEEK_MON_NO_TODAY";
        this_week_mon_today: "THIS_WEEK_MON_TODAY";
        this_week_sun_no_today: "THIS_WEEK_SUN_NO_TODAY";
        this_week_sun_today: "THIS_WEEK_SUN_TODAY";
        this_year: "THIS_YEAR";
        today: "TODAY";
        yesterday: "YESTERDAY";
    }>;
}
