import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignValueVolumeSetting
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignValueVolumeSetting extends AbstractCrudObject {
    static get Fields(): Readonly<{
        setting: "setting";
        setting_type: "setting_type";
    }>;
}
