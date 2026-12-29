import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
/**
 * ProductSetDAChecks
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductSetDAChecks extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genget(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
}
