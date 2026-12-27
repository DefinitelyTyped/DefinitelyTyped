import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * ProductFeedRuleGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class ProductFeedRuleGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        attribute: "attribute";
        id: "id";
        params: "params";
        rule_type: "rule_type";
    }>;
    static get RuleType(): Readonly<{
        fallback_rule: "FALLBACK_RULE";
        letter_case_rule: "LETTER_CASE_RULE";
        mapping_rule: "MAPPING_RULE";
        regex_replace_rule: "REGEX_REPLACE_RULE";
        value_mapping_rule: "VALUE_MAPPING_RULE";
    }>;
}
