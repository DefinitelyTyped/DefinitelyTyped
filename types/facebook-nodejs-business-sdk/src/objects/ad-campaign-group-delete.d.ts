import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignGroupDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignGroupDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
