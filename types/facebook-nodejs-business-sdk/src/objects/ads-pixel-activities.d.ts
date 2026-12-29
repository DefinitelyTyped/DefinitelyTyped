import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsPixelActivities
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsPixelActivities extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genhead(fields: string[], params?: Record<string, any>): Promise<any>;
}
