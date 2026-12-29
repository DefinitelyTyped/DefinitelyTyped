import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * BenchmarkAvailabilityGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class BenchmarkAvailabilityGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
