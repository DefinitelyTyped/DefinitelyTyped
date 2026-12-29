import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdCreativeFormatTransformationSpec
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdCreativeFormatTransformationSpec extends AbstractCrudObject {
    static get Fields(): Readonly<{
        customizations: "customizations";
        data_source: "data_source";
        format: "format";
    }>;
}
