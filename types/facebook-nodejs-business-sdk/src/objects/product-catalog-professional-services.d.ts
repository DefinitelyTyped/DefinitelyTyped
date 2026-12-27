import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogProfessionalServicesPost from "./product-catalog-professional-services-post";
/**
 * ProductCatalogProfessionalServices
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogProfessionalServices extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogProfessionalServicesPost>;
}
