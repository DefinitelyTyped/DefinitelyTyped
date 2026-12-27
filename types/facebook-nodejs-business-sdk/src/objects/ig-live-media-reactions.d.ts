import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * IGLiveMediaReactions
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class IGLiveMediaReactions extends AbstractCrudObject {
    static get Fields(): Readonly<{
        reactions: "reactions";
        total_reactions: "total_reactions";
    }>;
}
