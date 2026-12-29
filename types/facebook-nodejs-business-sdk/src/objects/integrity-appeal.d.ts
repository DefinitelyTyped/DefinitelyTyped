import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
import IntegrityAppealPostAdAppealBulk from "./integrity-appeal-post-ad-appeal-bulk";
/**
 * IntegrityAppeal
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IntegrityAppeal extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gengetadappealbulkeligibility(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    gengetadappealbulkstatus(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    gengetadappealeligibility(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    gengetadappealstatus(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
    genpostadappealbulk(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<IntegrityAppealPostAdAppealBulk>;
}
