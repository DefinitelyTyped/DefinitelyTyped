import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCampaignMessagingStructuredLeadSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCampaignMessagingStructuredLeadSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        field_type: "field_type";
        label: "label";
    }>;
}
