import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * MyTopProductsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class MyTopProductsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
