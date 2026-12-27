/**
 * Preference is an allowlist to specify what data are allowed to be
 * automatically set on the CAPI event from the request context object.
 * All fields default to true.
 */
export default class Preference {
    _is_fbc_allowed: boolean;
    _is_fbp_allowed: boolean;
    _is_client_ip_address_allowed: boolean;
    _is_referrer_url_allowed: boolean;
    _is_event_source_url_allowed: boolean;
    /**
     * @param {Boolean} is_fbc_allowed Whether fbc is allowed (default: true)
     * @param {Boolean} is_fbp_allowed Whether fbp is allowed (default: true)
     * @param {Boolean} is_client_ip_address_allowed Whether client_ip_address is allowed (default: true)
     * @param {Boolean} is_referrer_url_allowed Whether referrer_url is allowed (default: true)
     * @param {Boolean} is_event_source_url_allowed Whether event_source_url is allowed (default: true)
     */
    constructor(is_fbc_allowed?: boolean, is_fbp_allowed?: boolean, is_client_ip_address_allowed?: boolean, is_referrer_url_allowed?: boolean, is_event_source_url_allowed?: boolean);
    /**
     * Gets whether fbc is allowed to be set from the request context.
     */
    isFbcAllowed(): boolean;
    /**
     * Gets whether fbp is allowed to be set from the request context.
     */
    isFbpAllowed(): boolean;
    /**
     * Gets whether client_ip_address is allowed to be set from the request context.
     */
    isClientIpAddressAllowed(): boolean;
    /**
     * Gets whether referrer_url is allowed to be set from the request context.
     */
    isReferrerUrlAllowed(): boolean;
    /**
     * Gets whether event_source_url is allowed to be set from the request context.
     */
    isEventSourceUrlAllowed(): boolean;
}
