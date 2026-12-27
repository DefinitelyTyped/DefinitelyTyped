import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdgroupMRLSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdgroupMRLSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        mrl_config_id: "mrl_config_id";
        mrl_is_enabled: "mrl_is_enabled";
    }>;
}
