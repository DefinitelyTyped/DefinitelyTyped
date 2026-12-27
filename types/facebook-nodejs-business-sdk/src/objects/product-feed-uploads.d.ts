import { AbstractCrudObject } from "./../abstract-crud-object";
import ProductFeedUploadsPost from "./product-feed-uploads-post";
/**
 * ProductFeedUploads
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedUploads extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<ProductFeedUploadsPost>;
}
