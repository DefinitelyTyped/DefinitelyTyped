import { AbstractCrudObject } from "./../abstract-crud-object";
import AbstractObject from "./../abstract-object";
/**
 * OpenBridgeConfiguration
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class OpenBridgeConfiguration extends AbstractCrudObject {
    static get Fields(): Readonly<{
        active: "active";
        associated_sgw_data_source_id: "associated_sgw_data_source_id";
        blocked_event_types: "blocked_event_types";
        blocked_websites: "blocked_websites";
        browser_agent: "browser_agent";
        capi_publishing_state: "capi_publishing_state";
        cloud_provider: "cloud_provider";
        cloud_region: "cloud_region";
        destination_id: "destination_id";
        endpoint: "endpoint";
        event_enrichment_advertiser_state: "event_enrichment_advertiser_state";
        event_enrichment_meta_state: "event_enrichment_meta_state";
        event_enrichment_state: "event_enrichment_state";
        fallback_domain: "fallback_domain";
        host_business_id: "host_business_id";
        id: "id";
        instance_id: "instance_id";
        instance_version: "instance_version";
        is_sgw_instance: "is_sgw_instance";
        is_sgw_pixel_from_meta_pixel: "is_sgw_pixel_from_meta_pixel";
        mpc_fallback_domain: "mpc_fallback_domain";
        partner_name: "partner_name";
        pixel_id: "pixel_id";
        sgw_account_id: "sgw_account_id";
        sgw_instance_url: "sgw_instance_url";
        sgw_pixel_id: "sgw_pixel_id";
    }>;
    static get CapiPublishingState(): Readonly<{
        disabled: "DISABLED";
        enabled: "ENABLED";
        not_initialized: "NOT_INITIALIZED";
    }>;
    static get EventEnrichmentAdvertiserState(): Readonly<{
        disabled: "DISABLED";
        enabled: "ENABLED";
        not_initialized: "NOT_INITIALIZED";
    }>;
    static get EventEnrichmentMetaState(): Readonly<{
        allowed: "ALLOWED";
        blocked: "BLOCKED";
        not_initialized: "NOT_INITIALIZED";
    }>;
    static get EventEnrichmentState(): Readonly<{
        no: "NO";
        not_initialized: "NOT_INITIALIZED";
        yes: "YES";
    }>;
    delete(fields: string[], params?: Record<string, any>): Promise<AbstractObject>;
    get(fields: string[], params?: Record<string, any>): Promise<OpenBridgeConfiguration>;
    update(fields: string[], params?: Record<string, any>): Promise<OpenBridgeConfiguration>;
}
