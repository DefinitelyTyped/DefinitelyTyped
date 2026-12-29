import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * PartnerAppAndWelcomeMessageFlowData
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class PartnerAppAndWelcomeMessageFlowData extends AbstractCrudObject {
    static get Fields(): Readonly<{
        flow_data: "flow_data";
    }>;
}
