import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        __firstOneOf: "__firstOneOf";
        __secondOneOf: "__secondOneOf";
    }>;
}
