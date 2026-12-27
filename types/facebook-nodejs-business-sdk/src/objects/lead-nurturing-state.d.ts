import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * LeadNurturingState
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class LeadNurturingState extends AbstractCrudObject {
    static get Fields(): Readonly<{
        ai_agent_mode: "ai_agent_mode";
        conversation_summary: "conversation_summary";
        handoff_reason: "handoff_reason";
        lead_interest_level: "lead_interest_level";
        needed_manual_actions: "needed_manual_actions";
        qualification_details: "qualification_details";
        qualification_status: "qualification_status";
        scheduled_time: "scheduled_time";
        updated_email: "updated_email";
        updated_phone_number: "updated_phone_number";
    }>;
}
