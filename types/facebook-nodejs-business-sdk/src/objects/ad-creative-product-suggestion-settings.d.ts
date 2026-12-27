import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeProductSuggestionSettings
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeProductSuggestionSettings extends AbstractCrudObject {
    static get Fields(): Readonly<{
        enabled: "enabled";
    }>;
}
