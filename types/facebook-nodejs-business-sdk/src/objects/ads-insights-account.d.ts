import { AbstractCrudObject } from "./../abstract-crud-object";
import AdsInsightsAccountPost from "./ads-insights-account-post";
/**
 * AdsInsightsAccount
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsInsightsAccount extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdsInsightsAccountPost>;
}
