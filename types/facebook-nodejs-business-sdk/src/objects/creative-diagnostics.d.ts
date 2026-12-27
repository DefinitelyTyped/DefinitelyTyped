import { AbstractCrudObject } from "./../abstract-crud-object";
import CreativeDiagnosticsPost from "./creative-diagnostics-post";
/**
 * CreativeDiagnostics
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CreativeDiagnostics extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<CreativeDiagnosticsPost>;
}
