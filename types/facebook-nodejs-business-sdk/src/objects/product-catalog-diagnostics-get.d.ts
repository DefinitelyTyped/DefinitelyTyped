import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogDiagnosticsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogDiagnosticsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
