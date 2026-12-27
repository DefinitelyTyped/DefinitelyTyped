import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CreativeReadiness
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CreativeReadiness extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ad_ids: "ad_ids";
        analysis_status: "analysis_status";
        asset_type: "asset_type";
        checks: "checks";
        creative_id: "creative_id";
    }>;
}
