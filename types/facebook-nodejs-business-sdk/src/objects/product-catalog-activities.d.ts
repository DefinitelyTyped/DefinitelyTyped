import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogActivitiesPost from "./product-catalog-activities-post";
/**
 * ProductCatalogActivities
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogActivities extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogActivitiesPost>;
}
