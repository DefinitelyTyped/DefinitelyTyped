import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductCatalogExternalEventSourcesPost from "./product-catalog-external-event-sources-post";
/**
 * ProductCatalogExternalEventSources
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductCatalogExternalEventSources extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductCatalogExternalEventSourcesPost>;
}
