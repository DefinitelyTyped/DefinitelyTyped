import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogAssignedUsersPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogAssignedUsersPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        __firstOneOf: "__firstOneOf";
        __secondOneOf: "__secondOneOf";
    }>;
}
