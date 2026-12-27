import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogDataSourcesGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogDataSourcesGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
        paging: "paging";
    }>;
    static get IngestionSourceType(): Readonly<{
        all: "ALL";
        primary: "PRIMARY";
        supplementary: "SUPPLEMENTARY";
    }>;
}
