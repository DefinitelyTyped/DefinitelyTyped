declare namespace GoogleAppsScript {
    namespace TagManager {
        namespace Collection {
            namespace Accounts {
                namespace Containers {
                    namespace Workspaces {
                        interface Built_in_variablesCollection {
                            create(
                                parent: string,
                                args?: {
                                    type?:
                                        | Array<
                                            | "builtInVariableTypeUnspecified"
                                            | "pageUrl"
                                            | "pageHostname"
                                            | "pagePath"
                                            | "referrer"
                                            | "event"
                                            | "clickElement"
                                            | "clickClasses"
                                            | "clickId"
                                            | "clickTarget"
                                            | "clickUrl"
                                            | "clickText"
                                            | "firstPartyServingUrl"
                                            | "formElement"
                                            | "formClasses"
                                            | "formId"
                                            | "formTarget"
                                            | "formUrl"
                                            | "formText"
                                            | "errorMessage"
                                            | "errorUrl"
                                            | "errorLine"
                                            | "newHistoryUrl"
                                            | "oldHistoryUrl"
                                            | "newHistoryFragment"
                                            | "oldHistoryFragment"
                                            | "newHistoryState"
                                            | "oldHistoryState"
                                            | "historySource"
                                            | "containerVersion"
                                            | "debugMode"
                                            | "randomNumber"
                                            | "containerId"
                                            | "appId"
                                            | "appName"
                                            | "appVersionCode"
                                            | "appVersionName"
                                            | "language"
                                            | "osVersion"
                                            | "platform"
                                            | "sdkVersion"
                                            | "deviceName"
                                            | "resolution"
                                            | "advertiserId"
                                            | "advertisingTrackingEnabled"
                                            | "htmlId"
                                            | "environmentName"
                                            | "ampBrowserLanguage"
                                            | "ampCanonicalPath"
                                            | "ampCanonicalUrl"
                                            | "ampCanonicalHost"
                                            | "ampReferrer"
                                            | "ampTitle"
                                            | "ampClientId"
                                            | "ampClientTimezone"
                                            | "ampClientTimestamp"
                                            | "ampClientScreenWidth"
                                            | "ampClientScreenHeight"
                                            | "ampClientScrollX"
                                            | "ampClientScrollY"
                                            | "ampClientMaxScrollX"
                                            | "ampClientMaxScrollY"
                                            | "ampTotalEngagedTime"
                                            | "ampPageViewId"
                                            | "ampPageLoadTime"
                                            | "ampPageDownloadTime"
                                            | "ampGtmEvent"
                                            | "eventName"
                                            | "firebaseEventParameterCampaign"
                                            | "firebaseEventParameterCampaignAclid"
                                            | "firebaseEventParameterCampaignAnid"
                                            | "firebaseEventParameterCampaignClickTimestamp"
                                            | "firebaseEventParameterCampaignContent"
                                            | "firebaseEventParameterCampaignCp1"
                                            | "firebaseEventParameterCampaignGclid"
                                            | "firebaseEventParameterCampaignSource"
                                            | "firebaseEventParameterCampaignTerm"
                                            | "firebaseEventParameterCurrency"
                                            | "firebaseEventParameterDynamicLinkAcceptTime"
                                            | "firebaseEventParameterDynamicLinkLinkid"
                                            | "firebaseEventParameterNotificationMessageDeviceTime"
                                            | "firebaseEventParameterNotificationMessageId"
                                            | "firebaseEventParameterNotificationMessageName"
                                            | "firebaseEventParameterNotificationMessageTime"
                                            | "firebaseEventParameterNotificationTopic"
                                            | "firebaseEventParameterPreviousAppVersion"
                                            | "firebaseEventParameterPreviousOsVersion"
                                            | "firebaseEventParameterPrice"
                                            | "firebaseEventParameterProductId"
                                            | "firebaseEventParameterQuantity"
                                            | "firebaseEventParameterValue"
                                            | "videoProvider"
                                            | "videoUrl"
                                            | "videoTitle"
                                            | "videoDuration"
                                            | "videoPercent"
                                            | "videoVisible"
                                            | "videoStatus"
                                            | "videoCurrentTime"
                                            | "scrollDepthThreshold"
                                            | "scrollDepthUnits"
                                            | "scrollDepthDirection"
                                            | "elementVisibilityRatio"
                                            | "elementVisibilityTime"
                                            | "elementVisibilityFirstTime"
                                            | "elementVisibilityRecentTime"
                                            | "requestPath"
                                            | "requestMethod"
                                            | "clientName"
                                            | "queryString"
                                            | "serverPageLocationUrl"
                                            | "serverPageLocationPath"
                                            | "serverPageLocationHostname"
                                            | "visitorRegion"
                                            | "analyticsClientId"
                                            | "analyticsSessionId"
                                            | "analyticsSessionNumber"
                                        >
                                        | undefined;
                                },
                            ): TagManager.Schema.CreateBuiltInVariableResponse;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListEnabledBuiltInVariablesResponse;
                            remove(
                                path: string,
                                args?: {
                                    type?:
                                        | Array<
                                            | "builtInVariableTypeUnspecified"
                                            | "pageUrl"
                                            | "pageHostname"
                                            | "pagePath"
                                            | "referrer"
                                            | "event"
                                            | "clickElement"
                                            | "clickClasses"
                                            | "clickId"
                                            | "clickTarget"
                                            | "clickUrl"
                                            | "clickText"
                                            | "firstPartyServingUrl"
                                            | "formElement"
                                            | "formClasses"
                                            | "formId"
                                            | "formTarget"
                                            | "formUrl"
                                            | "formText"
                                            | "errorMessage"
                                            | "errorUrl"
                                            | "errorLine"
                                            | "newHistoryUrl"
                                            | "oldHistoryUrl"
                                            | "newHistoryFragment"
                                            | "oldHistoryFragment"
                                            | "newHistoryState"
                                            | "oldHistoryState"
                                            | "historySource"
                                            | "containerVersion"
                                            | "debugMode"
                                            | "randomNumber"
                                            | "containerId"
                                            | "appId"
                                            | "appName"
                                            | "appVersionCode"
                                            | "appVersionName"
                                            | "language"
                                            | "osVersion"
                                            | "platform"
                                            | "sdkVersion"
                                            | "deviceName"
                                            | "resolution"
                                            | "advertiserId"
                                            | "advertisingTrackingEnabled"
                                            | "htmlId"
                                            | "environmentName"
                                            | "ampBrowserLanguage"
                                            | "ampCanonicalPath"
                                            | "ampCanonicalUrl"
                                            | "ampCanonicalHost"
                                            | "ampReferrer"
                                            | "ampTitle"
                                            | "ampClientId"
                                            | "ampClientTimezone"
                                            | "ampClientTimestamp"
                                            | "ampClientScreenWidth"
                                            | "ampClientScreenHeight"
                                            | "ampClientScrollX"
                                            | "ampClientScrollY"
                                            | "ampClientMaxScrollX"
                                            | "ampClientMaxScrollY"
                                            | "ampTotalEngagedTime"
                                            | "ampPageViewId"
                                            | "ampPageLoadTime"
                                            | "ampPageDownloadTime"
                                            | "ampGtmEvent"
                                            | "eventName"
                                            | "firebaseEventParameterCampaign"
                                            | "firebaseEventParameterCampaignAclid"
                                            | "firebaseEventParameterCampaignAnid"
                                            | "firebaseEventParameterCampaignClickTimestamp"
                                            | "firebaseEventParameterCampaignContent"
                                            | "firebaseEventParameterCampaignCp1"
                                            | "firebaseEventParameterCampaignGclid"
                                            | "firebaseEventParameterCampaignSource"
                                            | "firebaseEventParameterCampaignTerm"
                                            | "firebaseEventParameterCurrency"
                                            | "firebaseEventParameterDynamicLinkAcceptTime"
                                            | "firebaseEventParameterDynamicLinkLinkid"
                                            | "firebaseEventParameterNotificationMessageDeviceTime"
                                            | "firebaseEventParameterNotificationMessageId"
                                            | "firebaseEventParameterNotificationMessageName"
                                            | "firebaseEventParameterNotificationMessageTime"
                                            | "firebaseEventParameterNotificationTopic"
                                            | "firebaseEventParameterPreviousAppVersion"
                                            | "firebaseEventParameterPreviousOsVersion"
                                            | "firebaseEventParameterPrice"
                                            | "firebaseEventParameterProductId"
                                            | "firebaseEventParameterQuantity"
                                            | "firebaseEventParameterValue"
                                            | "videoProvider"
                                            | "videoUrl"
                                            | "videoTitle"
                                            | "videoDuration"
                                            | "videoPercent"
                                            | "videoVisible"
                                            | "videoStatus"
                                            | "videoCurrentTime"
                                            | "scrollDepthThreshold"
                                            | "scrollDepthUnits"
                                            | "scrollDepthDirection"
                                            | "elementVisibilityRatio"
                                            | "elementVisibilityTime"
                                            | "elementVisibilityFirstTime"
                                            | "elementVisibilityRecentTime"
                                            | "requestPath"
                                            | "requestMethod"
                                            | "clientName"
                                            | "queryString"
                                            | "serverPageLocationUrl"
                                            | "serverPageLocationPath"
                                            | "serverPageLocationHostname"
                                            | "visitorRegion"
                                            | "analyticsClientId"
                                            | "analyticsSessionId"
                                            | "analyticsSessionNumber"
                                        >
                                        | undefined;
                                },
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    type?:
                                        | "builtInVariableTypeUnspecified"
                                        | "pageUrl"
                                        | "pageHostname"
                                        | "pagePath"
                                        | "referrer"
                                        | "event"
                                        | "clickElement"
                                        | "clickClasses"
                                        | "clickId"
                                        | "clickTarget"
                                        | "clickUrl"
                                        | "clickText"
                                        | "firstPartyServingUrl"
                                        | "formElement"
                                        | "formClasses"
                                        | "formId"
                                        | "formTarget"
                                        | "formUrl"
                                        | "formText"
                                        | "errorMessage"
                                        | "errorUrl"
                                        | "errorLine"
                                        | "newHistoryUrl"
                                        | "oldHistoryUrl"
                                        | "newHistoryFragment"
                                        | "oldHistoryFragment"
                                        | "newHistoryState"
                                        | "oldHistoryState"
                                        | "historySource"
                                        | "containerVersion"
                                        | "debugMode"
                                        | "randomNumber"
                                        | "containerId"
                                        | "appId"
                                        | "appName"
                                        | "appVersionCode"
                                        | "appVersionName"
                                        | "language"
                                        | "osVersion"
                                        | "platform"
                                        | "sdkVersion"
                                        | "deviceName"
                                        | "resolution"
                                        | "advertiserId"
                                        | "advertisingTrackingEnabled"
                                        | "htmlId"
                                        | "environmentName"
                                        | "ampBrowserLanguage"
                                        | "ampCanonicalPath"
                                        | "ampCanonicalUrl"
                                        | "ampCanonicalHost"
                                        | "ampReferrer"
                                        | "ampTitle"
                                        | "ampClientId"
                                        | "ampClientTimezone"
                                        | "ampClientTimestamp"
                                        | "ampClientScreenWidth"
                                        | "ampClientScreenHeight"
                                        | "ampClientScrollX"
                                        | "ampClientScrollY"
                                        | "ampClientMaxScrollX"
                                        | "ampClientMaxScrollY"
                                        | "ampTotalEngagedTime"
                                        | "ampPageViewId"
                                        | "ampPageLoadTime"
                                        | "ampPageDownloadTime"
                                        | "ampGtmEvent"
                                        | "eventName"
                                        | "firebaseEventParameterCampaign"
                                        | "firebaseEventParameterCampaignAclid"
                                        | "firebaseEventParameterCampaignAnid"
                                        | "firebaseEventParameterCampaignClickTimestamp"
                                        | "firebaseEventParameterCampaignContent"
                                        | "firebaseEventParameterCampaignCp1"
                                        | "firebaseEventParameterCampaignGclid"
                                        | "firebaseEventParameterCampaignSource"
                                        | "firebaseEventParameterCampaignTerm"
                                        | "firebaseEventParameterCurrency"
                                        | "firebaseEventParameterDynamicLinkAcceptTime"
                                        | "firebaseEventParameterDynamicLinkLinkid"
                                        | "firebaseEventParameterNotificationMessageDeviceTime"
                                        | "firebaseEventParameterNotificationMessageId"
                                        | "firebaseEventParameterNotificationMessageName"
                                        | "firebaseEventParameterNotificationMessageTime"
                                        | "firebaseEventParameterNotificationTopic"
                                        | "firebaseEventParameterPreviousAppVersion"
                                        | "firebaseEventParameterPreviousOsVersion"
                                        | "firebaseEventParameterPrice"
                                        | "firebaseEventParameterProductId"
                                        | "firebaseEventParameterQuantity"
                                        | "firebaseEventParameterValue"
                                        | "videoProvider"
                                        | "videoUrl"
                                        | "videoTitle"
                                        | "videoDuration"
                                        | "videoPercent"
                                        | "videoVisible"
                                        | "videoStatus"
                                        | "videoCurrentTime"
                                        | "scrollDepthThreshold"
                                        | "scrollDepthUnits"
                                        | "scrollDepthDirection"
                                        | "elementVisibilityRatio"
                                        | "elementVisibilityTime"
                                        | "elementVisibilityFirstTime"
                                        | "elementVisibilityRecentTime"
                                        | "requestPath"
                                        | "requestMethod"
                                        | "clientName"
                                        | "queryString"
                                        | "serverPageLocationUrl"
                                        | "serverPageLocationPath"
                                        | "serverPageLocationHostname"
                                        | "visitorRegion"
                                        | "analyticsClientId"
                                        | "analyticsSessionId"
                                        | "analyticsSessionNumber"
                                        | undefined;
                                },
                            ): TagManager.Schema.RevertBuiltInVariableResponse;
                        }
                        interface ClientsCollection {
                            create(
                                $resource: TagManager.Schema.Client,
                                parent: string,
                            ): TagManager.Schema.Client;
                            get(
                                path: string,
                            ): TagManager.Schema.Client;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListClientsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertClientResponse;
                            update(
                                $resource: TagManager.Schema.Client,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Client;
                        }
                        interface FoldersCollection {
                            create(
                                $resource: TagManager.Schema.Folder,
                                parent: string,
                            ): TagManager.Schema.Folder;
                            entities(
                                path: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.FolderEntities;
                            get(
                                path: string,
                            ): TagManager.Schema.Folder;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListFoldersResponse;
                            move_entities_to_folder(
                                $resource: TagManager.Schema.Folder,
                                path: string,
                                args?: {
                                    tagId?: Array<string> | undefined;
                                    triggerId?: Array<string> | undefined;
                                    variableId?: Array<string> | undefined;
                                },
                            ): void;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertFolderResponse;
                            update(
                                $resource: TagManager.Schema.Folder,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Folder;
                        }
                        interface Gtag_configCollection {
                            create(
                                $resource: TagManager.Schema.GtagConfig,
                                parent: string,
                            ): TagManager.Schema.GtagConfig;
                            get(
                                path: string,
                            ): TagManager.Schema.GtagConfig;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListGtagConfigResponse;
                            remove(
                                path: string,
                            ): void;
                            update(
                                $resource: TagManager.Schema.GtagConfig,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.GtagConfig;
                        }
                        interface TagsCollection {
                            create(
                                $resource: TagManager.Schema.Tag,
                                parent: string,
                            ): TagManager.Schema.Tag;
                            get(
                                path: string,
                            ): TagManager.Schema.Tag;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListTagsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertTagResponse;
                            update(
                                $resource: TagManager.Schema.Tag,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Tag;
                        }
                        interface TemplatesCollection {
                            create(
                                $resource: TagManager.Schema.CustomTemplate,
                                parent: string,
                            ): TagManager.Schema.CustomTemplate;
                            get(
                                path: string,
                            ): TagManager.Schema.CustomTemplate;
                            import_from_gallery(
                                parent: string,
                                args?: {
                                    acknowledgePermissions?: boolean | undefined;
                                    galleryOwner?: string | undefined;
                                    galleryRepository?: string | undefined;
                                    gallerySha?: string | undefined;
                                },
                            ): TagManager.Schema.CustomTemplate;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListTemplatesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertTemplateResponse;
                            update(
                                $resource: TagManager.Schema.CustomTemplate,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.CustomTemplate;
                        }
                        interface TransformationsCollection {
                            create(
                                $resource: TagManager.Schema.Transformation,
                                parent: string,
                            ): TagManager.Schema.Transformation;
                            get(
                                path: string,
                            ): TagManager.Schema.Transformation;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListTransformationsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertTransformationResponse;
                            update(
                                $resource: TagManager.Schema.Transformation,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Transformation;
                        }
                        interface TriggersCollection {
                            create(
                                $resource: TagManager.Schema.Trigger,
                                parent: string,
                            ): TagManager.Schema.Trigger;
                            get(
                                path: string,
                            ): TagManager.Schema.Trigger;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListTriggersResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertTriggerResponse;
                            update(
                                $resource: TagManager.Schema.Trigger,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Trigger;
                        }
                        interface VariablesCollection {
                            create(
                                $resource: TagManager.Schema.Variable,
                                parent: string,
                            ): TagManager.Schema.Variable;
                            get(
                                path: string,
                            ): TagManager.Schema.Variable;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListVariablesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertVariableResponse;
                            update(
                                $resource: TagManager.Schema.Variable,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Variable;
                        }
                        interface ZonesCollection {
                            create(
                                $resource: TagManager.Schema.Zone,
                                parent: string,
                            ): TagManager.Schema.Zone;
                            get(
                                path: string,
                            ): TagManager.Schema.Zone;
                            list(
                                parent: string,
                                args?: {
                                    pageToken?: string | undefined;
                                },
                            ): TagManager.Schema.ListZonesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.RevertZoneResponse;
                            update(
                                $resource: TagManager.Schema.Zone,
                                path: string,
                                args?: {
                                    fingerprint?: string | undefined;
                                },
                            ): TagManager.Schema.Zone;
                        }
                    }
                    interface DestinationsCollection {
                        get(
                            path: string,
                        ): TagManager.Schema.Destination;
                        link(
                            parent: string,
                            args?: {
                                allowUserPermissionFeatureUpdate?: boolean | undefined;
                                destinationId?: string | undefined;
                            },
                        ): TagManager.Schema.Destination;
                        list(
                            parent: string,
                        ): TagManager.Schema.ListDestinationsResponse;
                    }
                    interface EnvironmentsCollection {
                        create(
                            $resource: TagManager.Schema.Environment,
                            parent: string,
                        ): TagManager.Schema.Environment;
                        get(
                            path: string,
                        ): TagManager.Schema.Environment;
                        list(
                            parent: string,
                            args?: {
                                pageToken?: string | undefined;
                            },
                        ): TagManager.Schema.ListEnvironmentsResponse;
                        reauthorize(
                            $resource: TagManager.Schema.Environment,
                            path: string,
                        ): TagManager.Schema.Environment;
                        remove(
                            path: string,
                        ): void;
                        update(
                            $resource: TagManager.Schema.Environment,
                            path: string,
                            args?: {
                                fingerprint?: string | undefined;
                            },
                        ): TagManager.Schema.Environment;
                    }
                    interface VersionsCollection {
                        get(
                            path: string,
                            args?: {
                                containerVersionId?: string | undefined;
                            },
                        ): TagManager.Schema.ContainerVersion;
                        live(
                            parent: string,
                        ): TagManager.Schema.ContainerVersion;
                        publish(
                            path: string,
                            args?: {
                                fingerprint?: string | undefined;
                            },
                        ): TagManager.Schema.PublishContainerVersionResponse;
                        remove(
                            path: string,
                        ): void;
                        set_latest(
                            path: string,
                        ): TagManager.Schema.ContainerVersion;
                        undelete(
                            path: string,
                        ): TagManager.Schema.ContainerVersion;
                        update(
                            $resource: TagManager.Schema.ContainerVersion,
                            path: string,
                            args?: {
                                fingerprint?: string | undefined;
                            },
                        ): TagManager.Schema.ContainerVersion;
                    }
                    interface Version_headersCollection {
                        latest(
                            parent: string,
                        ): TagManager.Schema.ContainerVersionHeader;
                        list(
                            parent: string,
                            args?: {
                                includeDeleted?: boolean | undefined;
                                pageToken?: string | undefined;
                            },
                        ): TagManager.Schema.ListContainerVersionsResponse;
                    }
                    interface WorkspacesCollection {
                        Built_in_variables: Workspaces.Built_in_variablesCollection;
                        Clients: Workspaces.ClientsCollection;
                        Folders: Workspaces.FoldersCollection;
                        Gtag_config: Workspaces.Gtag_configCollection;
                        Tags: Workspaces.TagsCollection;
                        Templates: Workspaces.TemplatesCollection;
                        Transformations: Workspaces.TransformationsCollection;
                        Triggers: Workspaces.TriggersCollection;
                        Variables: Workspaces.VariablesCollection;
                        Zones: Workspaces.ZonesCollection;
                        bulk_update(
                            $resource: TagManager.Schema.ProposedChange,
                            path: string,
                        ): TagManager.Schema.BulkUpdateWorkspaceResponse;
                        create(
                            $resource: TagManager.Schema.Workspace,
                            parent: string,
                        ): TagManager.Schema.Workspace;
                        create_version(
                            $resource: TagManager.Schema.CreateContainerVersionRequestVersionOptions,
                            path: string,
                        ): TagManager.Schema.CreateContainerVersionResponse;
                        get(
                            path: string,
                        ): TagManager.Schema.Workspace;
                        getStatus(
                            path: string,
                        ): TagManager.Schema.GetWorkspaceStatusResponse;
                        list(
                            parent: string,
                            args?: {
                                pageToken?: string | undefined;
                            },
                        ): TagManager.Schema.ListWorkspacesResponse;
                        quick_preview(
                            path: string,
                        ): TagManager.Schema.QuickPreviewResponse;
                        remove(
                            path: string,
                        ): void;
                        resolve_conflict(
                            $resource: TagManager.Schema.Entity,
                            path: string,
                            args?: {
                                fingerprint?: string | undefined;
                            },
                        ): void;
                        sync(
                            path: string,
                        ): TagManager.Schema.SyncWorkspaceResponse;
                        update(
                            $resource: TagManager.Schema.Workspace,
                            path: string,
                            args?: {
                                fingerprint?: string | undefined;
                            },
                        ): TagManager.Schema.Workspace;
                    }
                }
                interface ContainersCollection {
                    Destinations: Containers.DestinationsCollection;
                    Environments: Containers.EnvironmentsCollection;
                    Versions: Containers.VersionsCollection;
                    Version_headers: Containers.Version_headersCollection;
                    Workspaces: Containers.WorkspacesCollection;
                    combine(
                        path: string,
                        args?: {
                            allowUserPermissionFeatureUpdate?: boolean | undefined;
                            containerId?: string | undefined;
                            settingSource?: "settingSourceUnspecified" | "current" | "other" | undefined;
                        },
                    ): TagManager.Schema.Container;
                    create(
                        $resource: TagManager.Schema.Container,
                        parent: string,
                    ): TagManager.Schema.Container;
                    get(
                        path: string,
                    ): TagManager.Schema.Container;
                    list(
                        parent: string,
                        args?: {
                            pageToken?: string | undefined;
                        },
                    ): TagManager.Schema.ListContainersResponse;
                    lookup(
                        args?: {
                            destinationId?: string | undefined;
                            tagId?: string | undefined;
                        },
                    ): TagManager.Schema.Container;
                    move_tag_id(
                        path: string,
                        args?: {
                            allowUserPermissionFeatureUpdate?: boolean | undefined;
                            copySettings?: boolean | undefined;
                            copyTermsOfService?: boolean | undefined;
                            copyUsers?: boolean | undefined;
                            tagId?: string | undefined;
                            tagName?: string | undefined;
                        },
                    ): TagManager.Schema.Container;
                    remove(
                        path: string,
                    ): void;
                    snippet(
                        path: string,
                    ): TagManager.Schema.GetContainerSnippetResponse;
                    update(
                        $resource: TagManager.Schema.Container,
                        path: string,
                        args?: {
                            fingerprint?: string | undefined;
                        },
                    ): TagManager.Schema.Container;
                }
                interface User_permissionsCollection {
                    create(
                        $resource: TagManager.Schema.UserPermission,
                        parent: string,
                    ): TagManager.Schema.UserPermission;
                    get(
                        path: string,
                    ): TagManager.Schema.UserPermission;
                    list(
                        parent: string,
                        args?: {
                            pageToken?: string | undefined;
                        },
                    ): TagManager.Schema.ListUserPermissionsResponse;
                    remove(
                        path: string,
                    ): void;
                    update(
                        $resource: TagManager.Schema.UserPermission,
                        path: string,
                    ): TagManager.Schema.UserPermission;
                }
            }
            interface AccountsCollection {
                Containers: Accounts.ContainersCollection;
                User_permissions: Accounts.User_permissionsCollection;
                get(
                    path: string,
                ): TagManager.Schema.Account;
                list(
                    args?: {
                        includeGoogleTags?: boolean | undefined;
                        pageToken?: string | undefined;
                    },
                ): TagManager.Schema.ListAccountsResponse;
                update(
                    $resource: TagManager.Schema.Account,
                    path: string,
                    args?: {
                        fingerprint?: string | undefined;
                    },
                ): TagManager.Schema.Account;
            }
        }
        namespace Schema {
            interface Account {
                accountId?: string | undefined;
                features?: TagManager.Schema.AccountFeatures | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                path?: string | undefined;
                shareData?: boolean | undefined;
                tagManagerUrl?: string | undefined;
            }
            interface AccountAccess {
                permission?: "accountPermissionUnspecified" | "noAccess" | "user" | "admin" | undefined;
            }
            interface AccountFeatures {
                supportMultipleContainers?: boolean | undefined;
                supportUserPermissions?: boolean | undefined;
            }
            interface BuiltInVariable {
                accountId?: string | undefined;
                containerId?: string | undefined;
                name?: string | undefined;
                path?: string | undefined;
                type?:
                    | "builtInVariableTypeUnspecified"
                    | "pageUrl"
                    | "pageHostname"
                    | "pagePath"
                    | "referrer"
                    | "event"
                    | "clickElement"
                    | "clickClasses"
                    | "clickId"
                    | "clickTarget"
                    | "clickUrl"
                    | "clickText"
                    | "firstPartyServingUrl"
                    | "formElement"
                    | "formClasses"
                    | "formId"
                    | "formTarget"
                    | "formUrl"
                    | "formText"
                    | "errorMessage"
                    | "errorUrl"
                    | "errorLine"
                    | "newHistoryUrl"
                    | "oldHistoryUrl"
                    | "newHistoryFragment"
                    | "oldHistoryFragment"
                    | "newHistoryState"
                    | "oldHistoryState"
                    | "historySource"
                    | "containerVersion"
                    | "debugMode"
                    | "randomNumber"
                    | "containerId"
                    | "appId"
                    | "appName"
                    | "appVersionCode"
                    | "appVersionName"
                    | "language"
                    | "osVersion"
                    | "platform"
                    | "sdkVersion"
                    | "deviceName"
                    | "resolution"
                    | "advertiserId"
                    | "advertisingTrackingEnabled"
                    | "htmlId"
                    | "environmentName"
                    | "ampBrowserLanguage"
                    | "ampCanonicalPath"
                    | "ampCanonicalUrl"
                    | "ampCanonicalHost"
                    | "ampReferrer"
                    | "ampTitle"
                    | "ampClientId"
                    | "ampClientTimezone"
                    | "ampClientTimestamp"
                    | "ampClientScreenWidth"
                    | "ampClientScreenHeight"
                    | "ampClientScrollX"
                    | "ampClientScrollY"
                    | "ampClientMaxScrollX"
                    | "ampClientMaxScrollY"
                    | "ampTotalEngagedTime"
                    | "ampPageViewId"
                    | "ampPageLoadTime"
                    | "ampPageDownloadTime"
                    | "ampGtmEvent"
                    | "eventName"
                    | "firebaseEventParameterCampaign"
                    | "firebaseEventParameterCampaignAclid"
                    | "firebaseEventParameterCampaignAnid"
                    | "firebaseEventParameterCampaignClickTimestamp"
                    | "firebaseEventParameterCampaignContent"
                    | "firebaseEventParameterCampaignCp1"
                    | "firebaseEventParameterCampaignGclid"
                    | "firebaseEventParameterCampaignSource"
                    | "firebaseEventParameterCampaignTerm"
                    | "firebaseEventParameterCurrency"
                    | "firebaseEventParameterDynamicLinkAcceptTime"
                    | "firebaseEventParameterDynamicLinkLinkid"
                    | "firebaseEventParameterNotificationMessageDeviceTime"
                    | "firebaseEventParameterNotificationMessageId"
                    | "firebaseEventParameterNotificationMessageName"
                    | "firebaseEventParameterNotificationMessageTime"
                    | "firebaseEventParameterNotificationTopic"
                    | "firebaseEventParameterPreviousAppVersion"
                    | "firebaseEventParameterPreviousOsVersion"
                    | "firebaseEventParameterPrice"
                    | "firebaseEventParameterProductId"
                    | "firebaseEventParameterQuantity"
                    | "firebaseEventParameterValue"
                    | "videoProvider"
                    | "videoUrl"
                    | "videoTitle"
                    | "videoDuration"
                    | "videoPercent"
                    | "videoVisible"
                    | "videoStatus"
                    | "videoCurrentTime"
                    | "scrollDepthThreshold"
                    | "scrollDepthUnits"
                    | "scrollDepthDirection"
                    | "elementVisibilityRatio"
                    | "elementVisibilityTime"
                    | "elementVisibilityFirstTime"
                    | "elementVisibilityRecentTime"
                    | "requestPath"
                    | "requestMethod"
                    | "clientName"
                    | "queryString"
                    | "serverPageLocationUrl"
                    | "serverPageLocationPath"
                    | "serverPageLocationHostname"
                    | "visitorRegion"
                    | "analyticsClientId"
                    | "analyticsSessionId"
                    | "analyticsSessionNumber"
                    | undefined;
                workspaceId?: string | undefined;
            }
            interface BulkUpdateWorkspaceResponse {
                changes?: TagManager.Schema.Entity[] | undefined;
            }
            interface Client {
                accountId?: string | undefined;
                clientId?: string | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                parentFolderId?: string | undefined;
                path?: string | undefined;
                priority?: number | undefined;
                tagManagerUrl?: string | undefined;
                type?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface Condition {
                parameter?: TagManager.Schema.Parameter[] | undefined;
                type?:
                    | "conditionTypeUnspecified"
                    | "equals"
                    | "contains"
                    | "startsWith"
                    | "endsWith"
                    | "matchRegex"
                    | "greater"
                    | "greaterOrEquals"
                    | "less"
                    | "lessOrEquals"
                    | "cssSelector"
                    | "urlMatches"
                    | undefined;
            }
            interface Container {
                accountId?: string | undefined;
                containerId?: string | undefined;
                domainName?: Array<string> | undefined;
                features?: TagManager.Schema.ContainerFeatures | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                path?: string | undefined;
                publicId?: string | undefined;
                taggingServerUrls?: Array<string> | undefined;
                tagIds?: Array<string> | undefined;
                tagManagerUrl?: string | undefined;
                usageContext?:
                    | Array<
                        | "usageContextUnspecified"
                        | "web"
                        | "android"
                        | "ios"
                        | "androidSdk5"
                        | "iosSdk5"
                        | "amp"
                        | "server"
                    >
                    | undefined;
            }
            interface ContainerAccess {
                containerId?: string | undefined;
                permission?:
                    | "containerPermissionUnspecified"
                    | "noAccess"
                    | "read"
                    | "edit"
                    | "approve"
                    | "publish"
                    | undefined;
            }
            interface ContainerFeatures {
                supportBuiltInVariables?: boolean | undefined;
                supportClients?: boolean | undefined;
                supportEnvironments?: boolean | undefined;
                supportFolders?: boolean | undefined;
                supportGtagConfigs?: boolean | undefined;
                supportTags?: boolean | undefined;
                supportTemplates?: boolean | undefined;
                supportTransformations?: boolean | undefined;
                supportTriggers?: boolean | undefined;
                supportUserPermissions?: boolean | undefined;
                supportVariables?: boolean | undefined;
                supportVersions?: boolean | undefined;
                supportWorkspaces?: boolean | undefined;
                supportZones?: boolean | undefined;
            }
            interface ContainerVersion {
                accountId?: string | undefined;
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | undefined;
                client?: TagManager.Schema.Client[] | undefined;
                container?: TagManager.Schema.Container | undefined;
                containerId?: string | undefined;
                containerVersionId?: string | undefined;
                customTemplate?: TagManager.Schema.CustomTemplate[] | undefined;
                deleted?: boolean | undefined;
                description?: string | undefined;
                fingerprint?: string | undefined;
                folder?: TagManager.Schema.Folder[] | undefined;
                gtagConfig?: TagManager.Schema.GtagConfig[] | undefined;
                name?: string | undefined;
                path?: string | undefined;
                tag?: TagManager.Schema.Tag[] | undefined;
                tagManagerUrl?: string | undefined;
                transformation?: TagManager.Schema.Transformation[] | undefined;
                trigger?: TagManager.Schema.Trigger[] | undefined;
                variable?: TagManager.Schema.Variable[] | undefined;
                zone?: TagManager.Schema.Zone[] | undefined;
            }
            interface ContainerVersionHeader {
                accountId?: string | undefined;
                containerId?: string | undefined;
                containerVersionId?: string | undefined;
                deleted?: boolean | undefined;
                name?: string | undefined;
                numClients?: string | undefined;
                numCustomTemplates?: string | undefined;
                numGtagConfigs?: string | undefined;
                numTags?: string | undefined;
                numTransformations?: string | undefined;
                numTriggers?: string | undefined;
                numVariables?: string | undefined;
                numZones?: string | undefined;
                path?: string | undefined;
            }
            interface CreateBuiltInVariableResponse {
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | undefined;
            }
            interface CreateContainerVersionRequestVersionOptions {
                name?: string | undefined;
                notes?: string | undefined;
            }
            interface CreateContainerVersionResponse {
                compilerError?: boolean | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | undefined;
                newWorkspacePath?: string | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | undefined;
            }
            interface CustomTemplate {
                accountId?: string | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                galleryReference?: TagManager.Schema.GalleryReference | undefined;
                name?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                templateData?: string | undefined;
                templateId?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface Destination {
                accountId?: string | undefined;
                containerId?: string | undefined;
                destinationId?: string | undefined;
                destinationLinkId?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
            }
            interface Entity {
                builtInVariable?: TagManager.Schema.BuiltInVariable | undefined;
                changeStatus?: "changeStatusUnspecified" | "none" | "added" | "deleted" | "updated" | undefined;
                client?: TagManager.Schema.Client | undefined;
                customTemplate?: TagManager.Schema.CustomTemplate | undefined;
                folder?: TagManager.Schema.Folder | undefined;
                gtagConfig?: TagManager.Schema.GtagConfig | undefined;
                tag?: TagManager.Schema.Tag | undefined;
                transformation?: TagManager.Schema.Transformation | undefined;
                trigger?: TagManager.Schema.Trigger | undefined;
                variable?: TagManager.Schema.Variable | undefined;
                zone?: TagManager.Schema.Zone | undefined;
            }
            interface Environment {
                accountId?: string | undefined;
                authorizationCode?: string | undefined;
                authorizationTimestamp?: string | undefined;
                containerId?: string | undefined;
                containerVersionId?: string | undefined;
                description?: string | undefined;
                enableDebug?: boolean | undefined;
                environmentId?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                type?: "user" | "live" | "latest" | "workspace" | undefined;
                url?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface Folder {
                accountId?: string | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                folderId?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface FolderEntities {
                nextPageToken?: string | undefined;
                tag?: TagManager.Schema.Tag[] | undefined;
                trigger?: TagManager.Schema.Trigger[] | undefined;
                variable?: TagManager.Schema.Variable[] | undefined;
            }
            interface GalleryReference {
                galleryTemplateId?: string | undefined;
                host?: string | undefined;
                isModified?: boolean | undefined;
                owner?: string | undefined;
                repository?: string | undefined;
                signature?: string | undefined;
                templateDeveloperId?: string | undefined;
                version?: string | undefined;
            }
            interface GetContainerSnippetResponse {
                containerConfig?: string | undefined;
                snippet?: string | undefined;
            }
            interface GetWorkspaceStatusResponse {
                mergeConflict?: TagManager.Schema.MergeConflict[] | undefined;
                workspaceChange?: TagManager.Schema.Entity[] | undefined;
            }
            interface GtagConfig {
                accountId?: string | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                gtagConfigId?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                type?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface ListAccountsResponse {
                account?: TagManager.Schema.Account[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListClientsResponse {
                client?: TagManager.Schema.Client[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListContainersResponse {
                container?: TagManager.Schema.Container[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListContainerVersionsResponse {
                containerVersionHeader?: TagManager.Schema.ContainerVersionHeader[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListDestinationsResponse {
                destination?: TagManager.Schema.Destination[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListEnabledBuiltInVariablesResponse {
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListEnvironmentsResponse {
                environment?: TagManager.Schema.Environment[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListFoldersResponse {
                folder?: TagManager.Schema.Folder[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListGtagConfigResponse {
                gtagConfig?: TagManager.Schema.GtagConfig[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListTagsResponse {
                nextPageToken?: string | undefined;
                tag?: TagManager.Schema.Tag[] | undefined;
            }
            interface ListTemplatesResponse {
                nextPageToken?: string | undefined;
                template?: TagManager.Schema.CustomTemplate[] | undefined;
            }
            interface ListTransformationsResponse {
                nextPageToken?: string | undefined;
                transformation?: TagManager.Schema.Transformation[] | undefined;
            }
            interface ListTriggersResponse {
                nextPageToken?: string | undefined;
                trigger?: TagManager.Schema.Trigger[] | undefined;
            }
            interface ListUserPermissionsResponse {
                nextPageToken?: string | undefined;
                userPermission?: TagManager.Schema.UserPermission[] | undefined;
            }
            interface ListVariablesResponse {
                nextPageToken?: string | undefined;
                variable?: TagManager.Schema.Variable[] | undefined;
            }
            interface ListWorkspacesResponse {
                nextPageToken?: string | undefined;
                workspace?: TagManager.Schema.Workspace[] | undefined;
            }
            interface ListZonesResponse {
                nextPageToken?: string | undefined;
                zone?: TagManager.Schema.Zone[] | undefined;
            }
            interface MergeConflict {
                entityInBaseVersion?: TagManager.Schema.Entity | undefined;
                entityInWorkspace?: TagManager.Schema.Entity | undefined;
            }
            interface Parameter {
                isWeakReference?: boolean | undefined;
                key?: string | undefined;
                list?: TagManager.Schema.Parameter[] | undefined;
                map?: TagManager.Schema.Parameter[] | undefined;
                type?:
                    | "typeUnspecified"
                    | "template"
                    | "integer"
                    | "boolean"
                    | "list"
                    | "map"
                    | "triggerReference"
                    | "tagReference"
                    | undefined;
                value?: string | undefined;
            }
            interface ProposedChange {
                changes?: TagManager.Schema.Entity[] | undefined;
            }
            interface PublishContainerVersionResponse {
                compilerError?: boolean | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | undefined;
            }
            interface QuickPreviewResponse {
                compilerError?: boolean | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | undefined;
            }
            interface RevertBuiltInVariableResponse {
                enabled?: boolean | undefined;
            }
            interface RevertClientResponse {
                client?: TagManager.Schema.Client | undefined;
            }
            interface RevertFolderResponse {
                folder?: TagManager.Schema.Folder | undefined;
            }
            interface RevertTagResponse {
                tag?: TagManager.Schema.Tag | undefined;
            }
            interface RevertTemplateResponse {
                template?: TagManager.Schema.CustomTemplate | undefined;
            }
            interface RevertTransformationResponse {
                transformation?: TagManager.Schema.Transformation | undefined;
            }
            interface RevertTriggerResponse {
                trigger?: TagManager.Schema.Trigger | undefined;
            }
            interface RevertVariableResponse {
                variable?: TagManager.Schema.Variable | undefined;
            }
            interface RevertZoneResponse {
                zone?: TagManager.Schema.Zone | undefined;
            }
            interface SetupTag {
                stopOnSetupFailure?: boolean | undefined;
                tagName?: string | undefined;
            }
            interface SyncStatus {
                mergeConflict?: boolean | undefined;
                syncError?: boolean | undefined;
            }
            interface SyncWorkspaceResponse {
                mergeConflict?: TagManager.Schema.MergeConflict[] | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | undefined;
            }
            interface Tag {
                accountId?: string | undefined;
                blockingTriggerId?: Array<string> | undefined;
                consentSettings?: TagManager.Schema.TagConsentSetting | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                firingTriggerId?: Array<string> | undefined;
                liveOnly?: boolean | undefined;
                monitoringMetadata?: TagManager.Schema.Parameter | undefined;
                monitoringMetadataTagNameKey?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                parentFolderId?: string | undefined;
                path?: string | undefined;
                paused?: boolean | undefined;
                priority?: TagManager.Schema.Parameter | undefined;
                scheduleEndMs?: string | undefined;
                scheduleStartMs?: string | undefined;
                setupTag?: TagManager.Schema.SetupTag[] | undefined;
                tagFiringOption?:
                    | "tagFiringOptionUnspecified"
                    | "unlimited"
                    | "oncePerEvent"
                    | "oncePerLoad"
                    | undefined;
                tagId?: string | undefined;
                tagManagerUrl?: string | undefined;
                teardownTag?: TagManager.Schema.TeardownTag[] | undefined;
                type?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface TagConsentSetting {
                consentStatus?: "notSet" | "notNeeded" | "needed" | undefined;
                consentType?: TagManager.Schema.Parameter | undefined;
            }
            interface TeardownTag {
                stopTeardownOnFailure?: boolean | undefined;
                tagName?: string | undefined;
            }
            interface Transformation {
                accountId?: string | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                parentFolderId?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                transformationId?: string | undefined;
                type?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface Trigger {
                accountId?: string | undefined;
                autoEventFilter?: TagManager.Schema.Condition[] | undefined;
                checkValidation?: TagManager.Schema.Parameter | undefined;
                containerId?: string | undefined;
                continuousTimeMinMilliseconds?: TagManager.Schema.Parameter | undefined;
                customEventFilter?: TagManager.Schema.Condition[] | undefined;
                eventName?: TagManager.Schema.Parameter | undefined;
                filter?: TagManager.Schema.Condition[] | undefined;
                fingerprint?: string | undefined;
                horizontalScrollPercentageList?: TagManager.Schema.Parameter | undefined;
                interval?: TagManager.Schema.Parameter | undefined;
                intervalSeconds?: TagManager.Schema.Parameter | undefined;
                limit?: TagManager.Schema.Parameter | undefined;
                maxTimerLengthSeconds?: TagManager.Schema.Parameter | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                parentFolderId?: string | undefined;
                path?: string | undefined;
                selector?: TagManager.Schema.Parameter | undefined;
                tagManagerUrl?: string | undefined;
                totalTimeMinMilliseconds?: TagManager.Schema.Parameter | undefined;
                triggerId?: string | undefined;
                type?:
                    | "eventTypeUnspecified"
                    | "pageview"
                    | "domReady"
                    | "windowLoaded"
                    | "customEvent"
                    | "triggerGroup"
                    | "init"
                    | "consentInit"
                    | "serverPageview"
                    | "always"
                    | "firebaseAppException"
                    | "firebaseAppUpdate"
                    | "firebaseCampaign"
                    | "firebaseFirstOpen"
                    | "firebaseInAppPurchase"
                    | "firebaseNotificationDismiss"
                    | "firebaseNotificationForeground"
                    | "firebaseNotificationOpen"
                    | "firebaseNotificationReceive"
                    | "firebaseOsUpdate"
                    | "firebaseSessionStart"
                    | "firebaseUserEngagement"
                    | "formSubmission"
                    | "click"
                    | "linkClick"
                    | "jsError"
                    | "historyChange"
                    | "timer"
                    | "ampClick"
                    | "ampTimer"
                    | "ampScroll"
                    | "ampVisibility"
                    | "youTubeVideo"
                    | "scrollDepth"
                    | "elementVisibility"
                    | undefined;
                uniqueTriggerId?: TagManager.Schema.Parameter | undefined;
                verticalScrollPercentageList?: TagManager.Schema.Parameter | undefined;
                visibilitySelector?: TagManager.Schema.Parameter | undefined;
                visiblePercentageMax?: TagManager.Schema.Parameter | undefined;
                visiblePercentageMin?: TagManager.Schema.Parameter | undefined;
                waitForTags?: TagManager.Schema.Parameter | undefined;
                waitForTagsTimeout?: TagManager.Schema.Parameter | undefined;
                workspaceId?: string | undefined;
            }
            interface UserPermission {
                accountAccess?: TagManager.Schema.AccountAccess | undefined;
                accountId?: string | undefined;
                containerAccess?: TagManager.Schema.ContainerAccess[] | undefined;
                emailAddress?: string | undefined;
                path?: string | undefined;
            }
            interface Variable {
                accountId?: string | undefined;
                containerId?: string | undefined;
                disablingTriggerId?: Array<string> | undefined;
                enablingTriggerId?: Array<string> | undefined;
                fingerprint?: string | undefined;
                formatValue?: TagManager.Schema.VariableFormatValue | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                parameter?: TagManager.Schema.Parameter[] | undefined;
                parentFolderId?: string | undefined;
                path?: string | undefined;
                scheduleEndMs?: string | undefined;
                scheduleStartMs?: string | undefined;
                tagManagerUrl?: string | undefined;
                type?: string | undefined;
                variableId?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface VariableFormatValue {
                caseConversionType?: "none" | "lowercase" | "uppercase" | undefined;
                convertFalseToValue?: TagManager.Schema.Parameter | undefined;
                convertNullToValue?: TagManager.Schema.Parameter | undefined;
                convertToBoolean?: boolean | undefined;
                convertToNumber?: "decimalSeparatorTypeUnspecified" | "period" | "comma" | "automatic" | undefined;
                convertTrueToValue?: TagManager.Schema.Parameter | undefined;
                convertUndefinedToValue?: TagManager.Schema.Parameter | undefined;
            }
            interface Workspace {
                accountId?: string | undefined;
                containerId?: string | undefined;
                description?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                workspaceId?: string | undefined;
            }
            interface Zone {
                accountId?: string | undefined;
                boundary?: TagManager.Schema.ZoneBoundary | undefined;
                childContainer?: TagManager.Schema.ZoneChildContainer[] | undefined;
                containerId?: string | undefined;
                fingerprint?: string | undefined;
                name?: string | undefined;
                notes?: string | undefined;
                path?: string | undefined;
                tagManagerUrl?: string | undefined;
                typeRestriction?: TagManager.Schema.ZoneTypeRestriction | undefined;
                workspaceId?: string | undefined;
                zoneId?: string | undefined;
            }
            interface ZoneBoundary {
                condition?: TagManager.Schema.Condition[] | undefined;
                customEvaluationTriggerId?: Array<string> | undefined;
            }
            interface ZoneChildContainer {
                nickname?: string | undefined;
                publicId?: string | undefined;
            }
            interface ZoneTypeRestriction {
                enable?: boolean | undefined;
                whitelistedTypeId?: Array<string> | undefined;
            }
        }
    }
    interface TagManager {
        Accounts: TagManager.Collection.AccountsCollection;
        // Create a new instance of Account
        newAccount(): TagManager.Schema.Account;
        // Create a new instance of AccountAccess
        newAccountAccess(): TagManager.Schema.AccountAccess;
        // Create a new instance of AccountFeatures
        newAccountFeatures(): TagManager.Schema.AccountFeatures;
        // Create a new instance of BuiltInVariable
        newBuiltInVariable(): TagManager.Schema.BuiltInVariable;
        // Create a new instance of Client
        newClient(): TagManager.Schema.Client;
        // Create a new instance of Condition
        newCondition(): TagManager.Schema.Condition;
        // Create a new instance of Container
        newContainer(): TagManager.Schema.Container;
        // Create a new instance of ContainerAccess
        newContainerAccess(): TagManager.Schema.ContainerAccess;
        // Create a new instance of ContainerFeatures
        newContainerFeatures(): TagManager.Schema.ContainerFeatures;
        // Create a new instance of ContainerVersion
        newContainerVersion(): TagManager.Schema.ContainerVersion;
        // Create a new instance of CreateContainerVersionRequestVersionOptions
        newCreateContainerVersionRequestVersionOptions(): TagManager.Schema.CreateContainerVersionRequestVersionOptions;
        // Create a new instance of CustomTemplate
        newCustomTemplate(): TagManager.Schema.CustomTemplate;
        // Create a new instance of Entity
        newEntity(): TagManager.Schema.Entity;
        // Create a new instance of Environment
        newEnvironment(): TagManager.Schema.Environment;
        // Create a new instance of Folder
        newFolder(): TagManager.Schema.Folder;
        // Create a new instance of GalleryReference
        newGalleryReference(): TagManager.Schema.GalleryReference;
        // Create a new instance of GtagConfig
        newGtagConfig(): TagManager.Schema.GtagConfig;
        // Create a new instance of Parameter
        newParameter(): TagManager.Schema.Parameter;
        // Create a new instance of ProposedChange
        newProposedChange(): TagManager.Schema.ProposedChange;
        // Create a new instance of SetupTag
        newSetupTag(): TagManager.Schema.SetupTag;
        // Create a new instance of Tag
        newTag(): TagManager.Schema.Tag;
        // Create a new instance of TagConsentSetting
        newTagConsentSetting(): TagManager.Schema.TagConsentSetting;
        // Create a new instance of TeardownTag
        newTeardownTag(): TagManager.Schema.TeardownTag;
        // Create a new instance of Transformation
        newTransformation(): TagManager.Schema.Transformation;
        // Create a new instance of Trigger
        newTrigger(): TagManager.Schema.Trigger;
        // Create a new instance of UserPermission
        newUserPermission(): TagManager.Schema.UserPermission;
        // Create a new instance of Variable
        newVariable(): TagManager.Schema.Variable;
        // Create a new instance of VariableFormatValue
        newVariableFormatValue(): TagManager.Schema.VariableFormatValue;
        // Create a new instance of Workspace
        newWorkspace(): TagManager.Schema.Workspace;
        // Create a new instance of Zone
        newZone(): TagManager.Schema.Zone;
        // Create a new instance of ZoneBoundary
        newZoneBoundary(): TagManager.Schema.ZoneBoundary;
        // Create a new instance of ZoneChildContainer
        newZoneChildContainer(): TagManager.Schema.ZoneChildContainer;
        // Create a new instance of ZoneTypeRestriction
        newZoneTypeRestriction(): TagManager.Schema.ZoneTypeRestriction;
    }
}

/**
 * The `TagManager` advanced service must be enabled.
 */
declare var TagManager: GoogleAppsScript.TagManager | undefined;
