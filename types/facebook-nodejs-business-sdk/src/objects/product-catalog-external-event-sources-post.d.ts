import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogExternalEventSourcesPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogExternalEventSourcesPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        __firstOneOf: "__firstOneOf";
        __secondOneOf: "__secondOneOf";
    }>;
}
