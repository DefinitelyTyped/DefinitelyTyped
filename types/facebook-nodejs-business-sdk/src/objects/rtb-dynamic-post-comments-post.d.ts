import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * RTBDynamicPostCommentsPost
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class RTBDynamicPostCommentsPost extends AbstractCrudObject {
    static get Fields(): Readonly<{
        id: "id";
    }>;
}
