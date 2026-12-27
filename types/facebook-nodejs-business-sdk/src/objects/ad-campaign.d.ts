import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaign
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaign extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gendelete(params?: Record<string, any>): Promise<any>;
}
