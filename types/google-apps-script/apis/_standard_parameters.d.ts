declare namespace GoogleAppsScript {
    interface StandardParameters {
        /**
         * V1 error format.
         * - `1`: v1 error format
         * - `2`: v2 error format
         */
        "$.xgafv"?: "1" | "2" | null | undefined;
        /**
         * OAuth access token.
         */
        access_token?: string | null | undefined;
        /**
         * Data format for response.
         * - `json`: Responses with Content-Type of application/json
         * - `media`: Media download with context-dependent Content-Type
         * - `proto`: Responses with Content-Type of application/x-protobuf
         */
        alt?: "json" | "media" | "proto" | null | undefined;
        /**
         * JSONP
         */
        callback?: string | null | undefined;
        /**
         * Selector specifying which fields to include in a partial response.
         */
        fields?: string | null | undefined;
        /**
         * API key. Your API key identifies your project and provides you with API access, quota, and reports. Required unless you provide an OAuth 2.0 token.
         */
        key?: string | null | undefined;
        /**
         * OAuth 2.0 token for the current user.
         */
        oauth_token?: string | null | undefined;
        /**
         * Returns response with indentations and line breaks.
         */
        prettyPrint?: boolean | null | undefined;
        /**
         * Available to use for quota purposes for server-side applications. Can be any arbitrary string assigned to a user, but should not exceed 40 characters.
         */
        quotaUser?: string | null | undefined;
        /**
         * Legacy upload protocol for media (e.g. "media", "multipart").
         */
        uploadType?: string | null | undefined;
        /**
         * Upload protocol for media (e.g. "raw", "multipart").
         */
        upload_protocol?: string | null | undefined;
    }
}
