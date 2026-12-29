import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CatalogDuplicateData
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CatalogDuplicateData extends AbstractCrudObject {
    static get Fields(): Readonly<{
        best_catalog_id: "best_catalog_id";
        is_duplicated_catalog: "is_duplicated_catalog";
    }>;
}
