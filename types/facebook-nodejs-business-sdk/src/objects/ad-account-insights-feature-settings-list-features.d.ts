import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdAccountInsightsFeatureSettingsListFeatures
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountInsightsFeatureSettingsListFeatures extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
}
