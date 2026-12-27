import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * PageCTXBudgetSimilarAdvertiserBudgetRecommendation
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PageCTXBudgetSimilarAdvertiserBudgetRecommendation extends AbstractCrudObject {
    static get Fields(): Readonly<{
        budget: "budget";
        budget_new_model: "budget_new_model";
        budget_without_threshold: "budget_without_threshold";
        reported_conversion: "reported_conversion";
        reported_conversions_new_model: "reported_conversions_new_model";
        reported_conversions_without_threshold: "reported_conversions_without_threshold";
    }>;
}
