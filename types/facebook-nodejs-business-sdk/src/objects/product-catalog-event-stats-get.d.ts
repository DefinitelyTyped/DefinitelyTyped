import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductCatalogEventStatsGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogEventStatsGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
}
