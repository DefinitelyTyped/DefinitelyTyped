import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CreativeAudiencePairingPersona
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CreativeAudiencePairingPersona extends AbstractCrudObject {
    static get Fields(): Readonly<{
        age_max: "age_max";
        age_min: "age_min";
        genders: "genders";
    }>;
}
