import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * CustomAudienceMatchRateInsights
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class CustomAudienceMatchRateInsights extends AbstractCrudObject {
    static get Fields(): Readonly<{
        email_quality: "email_quality";
        email_upload_volume_pct: "email_upload_volume_pct";
        is_eligible: "is_eligible";
        madid_quality: "madid_quality";
        madid_upload_volume_pct: "madid_upload_volume_pct";
        match_rate_score: "match_rate_score";
        phone_quality: "phone_quality";
        phone_upload_volume_pct: "phone_upload_volume_pct";
    }>;
}
