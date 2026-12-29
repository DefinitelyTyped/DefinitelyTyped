import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * HighDemandPeriodGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class HighDemandPeriodGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_object_id: "ad_object_id";
        budget_value: "budget_value";
        budget_value_type: "budget_value_type";
        id: "id";
        recurrence_type: "recurrence_type";
        time_end: "time_end";
        time_start: "time_start";
        weekly_schedule: "weekly_schedule";
    }>;
}
