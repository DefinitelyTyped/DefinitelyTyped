import { AbstractCrudObject } from "./../abstract-crud-object";
import RTBDynamicPostCommentsPost from "./rtb-dynamic-post-comments-post";
/**
 * RTBDynamicPostComments
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class RTBDynamicPostComments extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
    genpost(fields: string[], params?: Record<string, any>, pathOverride?: string | null): Promise<RTBDynamicPostCommentsPost>;
}
