import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
import AdAccountInsightsFeatureSettingsPost from "./ad-account-insights-feature-settings-post";
/**
 * AdAccountInsightsFeatureSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountInsightsFeatureSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genlistfeatures(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdAccountInsightsFeatureSettingsPost>;
}
