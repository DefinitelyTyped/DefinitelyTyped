import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeGenerativeAssetSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeGenerativeAssetSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        transparency_metadata: "transparency_metadata";
    }>;
}
