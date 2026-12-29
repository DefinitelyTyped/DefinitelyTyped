import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ShadowIGUserThreadOwner
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ShadowIGUserThreadOwner extends AbstractCrudObject {
    static get Fields(): Readonly<{
        thread_owner: "thread_owner";
    }>;
}
