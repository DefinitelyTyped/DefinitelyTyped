import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CopyrightOwnershipTransfer
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CopyrightOwnershipTransfer extends AbstractCrudObject {
    static get Fields(): Readonly<{
        assets: "assets";
        has_ownership_been_updated: "has_ownership_been_updated";
        id: "id";
        num_assets: "num_assets";
        receiving_rights_holder_owner: "receiving_rights_holder_owner";
        sending_rights_holder_owner: "sending_rights_holder_owner";
        status: "status";
        transfer_territories: "transfer_territories";
        transfer_time: "transfer_time";
    }>;
    get(fields: string[], params?: Record<string, any>): Promise<CopyrightOwnershipTransfer>;
}
