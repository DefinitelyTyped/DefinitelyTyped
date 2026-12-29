import { AbstractCrudObject } from "./../abstract-crud-object";
import Cursor from "./../cursor";
/**
 * ProductFeedActivities
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedActivities extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genget(fields: string[], params?: Record<string, any>, fetchFirstPage?: boolean): Cursor | Promise<Cursor>;
}
