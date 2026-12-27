import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignGroup
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignGroup extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gendelete(params?: Record<string, any>): Promise<any>;
}
