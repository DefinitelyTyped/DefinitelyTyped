import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CatalogGenericIngestionSessionErrorsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CatalogGenericIngestionSessionErrorsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
