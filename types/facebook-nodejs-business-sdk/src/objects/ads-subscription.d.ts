import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
/**
 * AdsSubscription
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsSubscription extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    gendelete(params?: Record<string, any>): Promise<any>;
    genget(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
}
