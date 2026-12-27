import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CategoryBenchmarkSubcategoriesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CategoryBenchmarkSubcategoriesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
