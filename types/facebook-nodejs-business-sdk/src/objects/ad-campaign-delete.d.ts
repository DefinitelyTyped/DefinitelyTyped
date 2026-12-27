import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignDelete
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignDelete extends AbstractCrudObject {
    static get Fields(): Readonly<{
        success: "success";
    }>;
}
