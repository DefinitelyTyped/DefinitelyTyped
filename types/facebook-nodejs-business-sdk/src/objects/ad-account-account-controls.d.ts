import { AbstractCrudObject } from "./../abstract-crud-object";
import AdAccountAccountControlsPost from "./ad-account-account-controls-post";
/**
 * AdAccountAccountControls
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdAccountAccountControls extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<AdAccountAccountControlsPost>;
}
