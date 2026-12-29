import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogAppsAndSoftwarePost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogAppsAndSoftwarePost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
