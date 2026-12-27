import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogProfessionalServicesItemPut from "./product-catalog-professional-services-item-put";
/**
 * ProductCatalogProfessionalServicesItem
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProfessionalServicesItem extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genput(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogProfessionalServicesItemPut>;
}
