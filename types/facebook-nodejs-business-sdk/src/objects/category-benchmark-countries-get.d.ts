import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CategoryBenchmarkCountriesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CategoryBenchmarkCountriesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
