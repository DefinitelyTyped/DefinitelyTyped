import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignCallingSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignCallingSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        call_forwarding: "call_forwarding";
        call_transcript: "call_transcript";
    }>;
}
