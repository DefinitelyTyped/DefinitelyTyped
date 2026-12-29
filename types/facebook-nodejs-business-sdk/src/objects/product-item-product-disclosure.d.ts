import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductItemProductDisclosure
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductItemProductDisclosure extends AbstractCrudObject {
    static get Fields(): Readonly<{
        content: "content";
        display_preferences: "display_preferences";
        jurisdictions: "jurisdictions";
        symbol: "symbol";
        taxonomy_public_id: "taxonomy_public_id";
        title: "title";
    }>;
}
