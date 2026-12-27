import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeBizAI
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeBizAI extends AbstractCrudObject {
    static get Fields(): Readonly<{
        capabilities: "capabilities";
        pills: "pills";
        pills_mbs_version: "pills_mbs_version";
    }>;
}
