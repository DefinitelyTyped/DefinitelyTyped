import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CreativeDiagnosticsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CreativeDiagnosticsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        applied_config: "applied_config";
        creative_strategies: "creative_strategies";
        generation_request_id: "generation_request_id";
    }>;
}
