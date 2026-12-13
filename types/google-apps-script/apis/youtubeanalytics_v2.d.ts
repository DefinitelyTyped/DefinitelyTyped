declare namespace GoogleAppsScript {
    namespace YouTubeAnalytics {
        namespace Collection {
            interface GroupItemsCollection {
                insert(
                    $resource: YouTubeAnalytics.Schema.GroupItem,
                    args?: GoogleAppsScript.StandardParameters & {
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.GroupItem;
                list(
                    args?: GoogleAppsScript.StandardParameters & {
                        groupId?: string | null | undefined;
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.ListGroupItemsResponse;
                remove(
                    args?: GoogleAppsScript.StandardParameters & {
                        id?: string | null | undefined;
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.EmptyResponse;
            }
            interface GroupsCollection {
                insert(
                    $resource: YouTubeAnalytics.Schema.Group,
                    args?: GoogleAppsScript.StandardParameters & {
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.Group;
                list(
                    args?: GoogleAppsScript.StandardParameters & {
                        id?: string | null | undefined;
                        mine?: boolean | null | undefined;
                        onBehalfOfContentOwner?: string | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.ListGroupsResponse;
                remove(
                    args?: GoogleAppsScript.StandardParameters & {
                        id?: string | null | undefined;
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.EmptyResponse;
                update(
                    $resource: YouTubeAnalytics.Schema.Group,
                    args?: GoogleAppsScript.StandardParameters & {
                        onBehalfOfContentOwner?: string | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.Group;
            }
            interface ReportsCollection {
                query(
                    args?: GoogleAppsScript.StandardParameters & {
                        currency?: string | null | undefined;
                        dimensions?: string | null | undefined;
                        endDate?: string | null | undefined;
                        filters?: string | null | undefined;
                        ids?: string | null | undefined;
                        includeHistoricalChannelData?: boolean | null | undefined;
                        maxResults?: number | null | undefined;
                        metrics?: string | null | undefined;
                        sort?: string | null | undefined;
                        startDate?: string | null | undefined;
                        startIndex?: number | null | undefined;
                    },
                ): YouTubeAnalytics.Schema.QueryResponse;
            }
        }
        namespace Schema {
            interface EmptyResponse {
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
            }
            interface ErrorProto {
                argument?: Array<string> | null | undefined;
                code?: string | null | undefined;
                debugInfo?: string | null | undefined;
                domain?: string | null | undefined;
                externalErrorMessage?: string | null | undefined;
                location?: string | null | undefined;
                locationType?: "PATH" | "OTHER" | "PARAMETER" | null | undefined;
            }
            interface Errors {
                code?:
                    | "BAD_REQUEST"
                    | "FORBIDDEN"
                    | "NOT_FOUND"
                    | "CONFLICT"
                    | "GONE"
                    | "PRECONDITION_FAILED"
                    | "INTERNAL_ERROR"
                    | "SERVICE_UNAVAILABLE"
                    | null
                    | undefined;
                error?: YouTubeAnalytics.Schema.ErrorProto[] | null | undefined;
                requestId?: string | null | undefined;
            }
            interface Group {
                contentDetails?: YouTubeAnalytics.Schema.GroupContentDetails | null | undefined;
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
                etag?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                snippet?: YouTubeAnalytics.Schema.GroupSnippet | null | undefined;
            }
            interface GroupContentDetails {
                itemCount?: string | null | undefined;
                itemType?: string | null | undefined;
            }
            interface GroupItem {
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
                etag?: string | null | undefined;
                groupId?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                resource?: YouTubeAnalytics.Schema.GroupItemResource | null | undefined;
            }
            interface GroupItemResource {
                id?: string | null | undefined;
                kind?: string | null | undefined;
            }
            interface GroupSnippet {
                publishedAt?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface ListGroupItemsResponse {
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
                etag?: string | null | undefined;
                items?: YouTubeAnalytics.Schema.GroupItem[] | null | undefined;
                kind?: string | null | undefined;
            }
            interface ListGroupsResponse {
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
                etag?: string | null | undefined;
                items?: YouTubeAnalytics.Schema.Group[] | null | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface QueryResponse {
                columnHeaders?: YouTubeAnalytics.Schema.ResultTableColumnHeader[] | null | undefined;
                errors?: YouTubeAnalytics.Schema.Errors | null | undefined;
                kind?: string | null | undefined;
                rows?: Array<Array<any>> | null | undefined;
            }
            interface ResultTableColumnHeader {
                columnType?: string | null | undefined;
                dataType?: string | null | undefined;
                name?: string | null | undefined;
            }
        }
    }
    interface YouTubeAnalytics {
        GroupItems: YouTubeAnalytics.Collection.GroupItemsCollection;
        Groups: YouTubeAnalytics.Collection.GroupsCollection;
        Reports: YouTubeAnalytics.Collection.ReportsCollection;
        // Create a new instance of ErrorProto
        newErrorProto(): YouTubeAnalytics.Schema.ErrorProto;
        // Create a new instance of Errors
        newErrors(): YouTubeAnalytics.Schema.Errors;
        // Create a new instance of Group
        newGroup(): YouTubeAnalytics.Schema.Group;
        // Create a new instance of GroupContentDetails
        newGroupContentDetails(): YouTubeAnalytics.Schema.GroupContentDetails;
        // Create a new instance of GroupItem
        newGroupItem(): YouTubeAnalytics.Schema.GroupItem;
        // Create a new instance of GroupItemResource
        newGroupItemResource(): YouTubeAnalytics.Schema.GroupItemResource;
        // Create a new instance of GroupSnippet
        newGroupSnippet(): YouTubeAnalytics.Schema.GroupSnippet;
    }
}

/**
 * The `YouTubeAnalytics` advanced service must be enabled.
 */
declare var YouTubeAnalytics: GoogleAppsScript.YouTubeAnalytics | undefined;
