declare namespace GoogleAppsScript {
    namespace TagManager {
        namespace Collection {
            namespace Accounts {
                namespace Containers {
                    namespace Workspaces {
                        interface Built_in_variablesCollection {
                            create(
                                parent: string,
                                args?: GoogleAppsScript.StandardParameters & {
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
                                        | null
                                        | undefined;
                                },
                            ): TagManager.Schema.CreateBuiltInVariableResponse;
                            list(
                                parent: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListEnabledBuiltInVariablesResponse;
                            remove(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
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
                                        | null
                                        | undefined;
                                },
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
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
                                        | null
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListClientsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertClientResponse;
                            update(
                                $resource: TagManager.Schema.Client,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.FolderEntities;
                            get(
                                path: string,
                            ): TagManager.Schema.Folder;
                            list(
                                parent: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListFoldersResponse;
                            move_entities_to_folder(
                                $resource: TagManager.Schema.Folder,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    tagId?: Array<string> | null | undefined;
                                    triggerId?: Array<string> | null | undefined;
                                    variableId?: Array<string> | null | undefined;
                                },
                            ): void;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertFolderResponse;
                            update(
                                $resource: TagManager.Schema.Folder,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListGtagConfigResponse;
                            remove(
                                path: string,
                            ): void;
                            update(
                                $resource: TagManager.Schema.GtagConfig,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListTagsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertTagResponse;
                            update(
                                $resource: TagManager.Schema.Tag,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    acknowledgePermissions?: boolean | null | undefined;
                                    galleryOwner?: string | null | undefined;
                                    galleryRepository?: string | null | undefined;
                                    gallerySha?: string | null | undefined;
                                },
                            ): TagManager.Schema.CustomTemplate;
                            list(
                                parent: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListTemplatesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertTemplateResponse;
                            update(
                                $resource: TagManager.Schema.CustomTemplate,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListTransformationsResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertTransformationResponse;
                            update(
                                $resource: TagManager.Schema.Transformation,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListTriggersResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertTriggerResponse;
                            update(
                                $resource: TagManager.Schema.Trigger,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListVariablesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertVariableResponse;
                            update(
                                $resource: TagManager.Schema.Variable,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageToken?: string | null | undefined;
                                },
                            ): TagManager.Schema.ListZonesResponse;
                            remove(
                                path: string,
                            ): void;
                            revert(
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
                                },
                            ): TagManager.Schema.RevertZoneResponse;
                            update(
                                $resource: TagManager.Schema.Zone,
                                path: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    fingerprint?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                allowUserPermissionFeatureUpdate?: boolean | null | undefined;
                                destinationId?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                pageToken?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                fingerprint?: string | null | undefined;
                            },
                        ): TagManager.Schema.Environment;
                    }
                    interface VersionsCollection {
                        get(
                            path: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                containerVersionId?: string | null | undefined;
                            },
                        ): TagManager.Schema.ContainerVersion;
                        live(
                            parent: string,
                        ): TagManager.Schema.ContainerVersion;
                        publish(
                            path: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                fingerprint?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                fingerprint?: string | null | undefined;
                            },
                        ): TagManager.Schema.ContainerVersion;
                    }
                    interface Version_headersCollection {
                        latest(
                            parent: string,
                        ): TagManager.Schema.ContainerVersionHeader;
                        list(
                            parent: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                includeDeleted?: boolean | null | undefined;
                                pageToken?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                pageToken?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                fingerprint?: string | null | undefined;
                            },
                        ): void;
                        sync(
                            path: string,
                        ): TagManager.Schema.SyncWorkspaceResponse;
                        update(
                            $resource: TagManager.Schema.Workspace,
                            path: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                fingerprint?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            allowUserPermissionFeatureUpdate?: boolean | null | undefined;
                            containerId?: string | null | undefined;
                            settingSource?: "settingSourceUnspecified" | "current" | "other" | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageToken?: string | null | undefined;
                        },
                    ): TagManager.Schema.ListContainersResponse;
                    lookup(
                        args?: GoogleAppsScript.StandardParameters & {
                            destinationId?: string | null | undefined;
                            tagId?: string | null | undefined;
                        },
                    ): TagManager.Schema.Container;
                    move_tag_id(
                        path: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            allowUserPermissionFeatureUpdate?: boolean | null | undefined;
                            copySettings?: boolean | null | undefined;
                            copyTermsOfService?: boolean | null | undefined;
                            copyUsers?: boolean | null | undefined;
                            tagId?: string | null | undefined;
                            tagName?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            fingerprint?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageToken?: string | null | undefined;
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
                    args?: GoogleAppsScript.StandardParameters & {
                        includeGoogleTags?: boolean | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): TagManager.Schema.ListAccountsResponse;
                update(
                    $resource: TagManager.Schema.Account,
                    path: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        fingerprint?: string | null | undefined;
                    },
                ): TagManager.Schema.Account;
            }
        }

        namespace Schema {
            interface Account {
                accountId?: string | null | undefined;
                features?: TagManager.Schema.AccountFeatures | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                shareData?: boolean | null | undefined;
                tagManagerUrl?: string | null | undefined;
            }
            interface AccountAccess {
                permission?: "accountPermissionUnspecified" | "noAccess" | "user" | "admin" | null | undefined;
            }
            interface AccountFeatures {
                supportMultipleContainers?: boolean | null | undefined;
                supportUserPermissions?: boolean | null | undefined;
            }
            interface BuiltInVariable {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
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
                    | null
                    | undefined;
                workspaceId?: string | null | undefined;
            }
            interface BulkUpdateWorkspaceResponse {
                changes?: TagManager.Schema.Entity[] | null | undefined;
            }
            interface Client {
                accountId?: string | null | undefined;
                clientId?: string | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                parentFolderId?: string | null | undefined;
                path?: string | null | undefined;
                priority?: number | null | undefined;
                tagManagerUrl?: string | null | undefined;
                type?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface Condition {
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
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
                    | null
                    | undefined;
            }
            interface Container {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                domainName?: Array<string> | null | undefined;
                features?: TagManager.Schema.ContainerFeatures | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                path?: string | null | undefined;
                publicId?: string | null | undefined;
                taggingServerUrls?: Array<string> | null | undefined;
                tagIds?: Array<string> | null | undefined;
                tagManagerUrl?: string | null | undefined;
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
                    | null
                    | undefined;
            }
            interface ContainerAccess {
                containerId?: string | null | undefined;
                permission?:
                    | "containerPermissionUnspecified"
                    | "noAccess"
                    | "read"
                    | "edit"
                    | "approve"
                    | "publish"
                    | null
                    | undefined;
            }
            interface ContainerFeatures {
                supportBuiltInVariables?: boolean | null | undefined;
                supportClients?: boolean | null | undefined;
                supportEnvironments?: boolean | null | undefined;
                supportFolders?: boolean | null | undefined;
                supportGtagConfigs?: boolean | null | undefined;
                supportTags?: boolean | null | undefined;
                supportTemplates?: boolean | null | undefined;
                supportTransformations?: boolean | null | undefined;
                supportTriggers?: boolean | null | undefined;
                supportUserPermissions?: boolean | null | undefined;
                supportVariables?: boolean | null | undefined;
                supportVersions?: boolean | null | undefined;
                supportWorkspaces?: boolean | null | undefined;
                supportZones?: boolean | null | undefined;
            }
            interface ContainerVersion {
                accountId?: string | null | undefined;
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | null | undefined;
                client?: TagManager.Schema.Client[] | null | undefined;
                container?: TagManager.Schema.Container | null | undefined;
                containerId?: string | null | undefined;
                containerVersionId?: string | null | undefined;
                customTemplate?: TagManager.Schema.CustomTemplate[] | null | undefined;
                deleted?: boolean | null | undefined;
                description?: string | null | undefined;
                fingerprint?: string | null | undefined;
                folder?: TagManager.Schema.Folder[] | null | undefined;
                gtagConfig?: TagManager.Schema.GtagConfig[] | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                tag?: TagManager.Schema.Tag[] | null | undefined;
                tagManagerUrl?: string | null | undefined;
                transformation?: TagManager.Schema.Transformation[] | null | undefined;
                trigger?: TagManager.Schema.Trigger[] | null | undefined;
                variable?: TagManager.Schema.Variable[] | null | undefined;
                zone?: TagManager.Schema.Zone[] | null | undefined;
            }
            interface ContainerVersionHeader {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                containerVersionId?: string | null | undefined;
                deleted?: boolean | null | undefined;
                name?: string | null | undefined;
                numClients?: string | null | undefined;
                numCustomTemplates?: string | null | undefined;
                numGtagConfigs?: string | null | undefined;
                numTags?: string | null | undefined;
                numTransformations?: string | null | undefined;
                numTriggers?: string | null | undefined;
                numVariables?: string | null | undefined;
                numZones?: string | null | undefined;
                path?: string | null | undefined;
            }
            interface CreateBuiltInVariableResponse {
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | null | undefined;
            }
            interface CreateContainerVersionRequestVersionOptions {
                name?: string | null | undefined;
                notes?: string | null | undefined;
            }
            interface CreateContainerVersionResponse {
                compilerError?: boolean | null | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | null | undefined;
                newWorkspacePath?: string | null | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | null | undefined;
            }
            interface CustomTemplate {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                galleryReference?: TagManager.Schema.GalleryReference | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                templateData?: string | null | undefined;
                templateId?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface Destination {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                destinationId?: string | null | undefined;
                destinationLinkId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
            }
            interface Entity {
                builtInVariable?: TagManager.Schema.BuiltInVariable | null | undefined;
                changeStatus?: "changeStatusUnspecified" | "none" | "added" | "deleted" | "updated" | null | undefined;
                client?: TagManager.Schema.Client | null | undefined;
                customTemplate?: TagManager.Schema.CustomTemplate | null | undefined;
                folder?: TagManager.Schema.Folder | null | undefined;
                gtagConfig?: TagManager.Schema.GtagConfig | null | undefined;
                tag?: TagManager.Schema.Tag | null | undefined;
                transformation?: TagManager.Schema.Transformation | null | undefined;
                trigger?: TagManager.Schema.Trigger | null | undefined;
                variable?: TagManager.Schema.Variable | null | undefined;
                zone?: TagManager.Schema.Zone | null | undefined;
            }
            interface Environment {
                accountId?: string | null | undefined;
                authorizationCode?: string | null | undefined;
                authorizationTimestamp?: string | null | undefined;
                containerId?: string | null | undefined;
                containerVersionId?: string | null | undefined;
                description?: string | null | undefined;
                enableDebug?: boolean | null | undefined;
                environmentId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                type?: "user" | "live" | "latest" | "workspace" | null | undefined;
                url?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface Folder {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                folderId?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface FolderEntities {
                nextPageToken?: string | null | undefined;
                tag?: TagManager.Schema.Tag[] | null | undefined;
                trigger?: TagManager.Schema.Trigger[] | null | undefined;
                variable?: TagManager.Schema.Variable[] | null | undefined;
            }
            interface GalleryReference {
                galleryTemplateId?: string | null | undefined;
                host?: string | null | undefined;
                isModified?: boolean | null | undefined;
                owner?: string | null | undefined;
                repository?: string | null | undefined;
                signature?: string | null | undefined;
                templateDeveloperId?: string | null | undefined;
                version?: string | null | undefined;
            }
            interface GetContainerSnippetResponse {
                containerConfig?: string | null | undefined;
                snippet?: string | null | undefined;
            }
            interface GetWorkspaceStatusResponse {
                mergeConflict?: TagManager.Schema.MergeConflict[] | null | undefined;
                workspaceChange?: TagManager.Schema.Entity[] | null | undefined;
            }
            interface GtagConfig {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                gtagConfigId?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                type?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface ListAccountsResponse {
                account?: TagManager.Schema.Account[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListClientsResponse {
                client?: TagManager.Schema.Client[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListContainersResponse {
                container?: TagManager.Schema.Container[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListContainerVersionsResponse {
                containerVersionHeader?: TagManager.Schema.ContainerVersionHeader[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListDestinationsResponse {
                destination?: TagManager.Schema.Destination[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListEnabledBuiltInVariablesResponse {
                builtInVariable?: TagManager.Schema.BuiltInVariable[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListEnvironmentsResponse {
                environment?: TagManager.Schema.Environment[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListFoldersResponse {
                folder?: TagManager.Schema.Folder[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListGtagConfigResponse {
                gtagConfig?: TagManager.Schema.GtagConfig[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListTagsResponse {
                nextPageToken?: string | null | undefined;
                tag?: TagManager.Schema.Tag[] | null | undefined;
            }
            interface ListTemplatesResponse {
                nextPageToken?: string | null | undefined;
                template?: TagManager.Schema.CustomTemplate[] | null | undefined;
            }
            interface ListTransformationsResponse {
                nextPageToken?: string | null | undefined;
                transformation?: TagManager.Schema.Transformation[] | null | undefined;
            }
            interface ListTriggersResponse {
                nextPageToken?: string | null | undefined;
                trigger?: TagManager.Schema.Trigger[] | null | undefined;
            }
            interface ListUserPermissionsResponse {
                nextPageToken?: string | null | undefined;
                userPermission?: TagManager.Schema.UserPermission[] | null | undefined;
            }
            interface ListVariablesResponse {
                nextPageToken?: string | null | undefined;
                variable?: TagManager.Schema.Variable[] | null | undefined;
            }
            interface ListWorkspacesResponse {
                nextPageToken?: string | null | undefined;
                workspace?: TagManager.Schema.Workspace[] | null | undefined;
            }
            interface ListZonesResponse {
                nextPageToken?: string | null | undefined;
                zone?: TagManager.Schema.Zone[] | null | undefined;
            }
            interface MergeConflict {
                entityInBaseVersion?: TagManager.Schema.Entity | null | undefined;
                entityInWorkspace?: TagManager.Schema.Entity | null | undefined;
            }
            interface Parameter {
                isWeakReference?: boolean | null | undefined;
                key?: string | null | undefined;
                list?: TagManager.Schema.Parameter[] | null | undefined;
                map?: TagManager.Schema.Parameter[] | null | undefined;
                type?:
                    | "typeUnspecified"
                    | "template"
                    | "integer"
                    | "boolean"
                    | "list"
                    | "map"
                    | "triggerReference"
                    | "tagReference"
                    | null
                    | undefined;
                value?: string | null | undefined;
            }
            interface ProposedChange {
                changes?: TagManager.Schema.Entity[] | null | undefined;
            }
            interface PublishContainerVersionResponse {
                compilerError?: boolean | null | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | null | undefined;
            }
            interface QuickPreviewResponse {
                compilerError?: boolean | null | undefined;
                containerVersion?: TagManager.Schema.ContainerVersion | null | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | null | undefined;
            }
            interface RevertBuiltInVariableResponse {
                enabled?: boolean | null | undefined;
            }
            interface RevertClientResponse {
                client?: TagManager.Schema.Client | null | undefined;
            }
            interface RevertFolderResponse {
                folder?: TagManager.Schema.Folder | null | undefined;
            }
            interface RevertTagResponse {
                tag?: TagManager.Schema.Tag | null | undefined;
            }
            interface RevertTemplateResponse {
                template?: TagManager.Schema.CustomTemplate | null | undefined;
            }
            interface RevertTransformationResponse {
                transformation?: TagManager.Schema.Transformation | null | undefined;
            }
            interface RevertTriggerResponse {
                trigger?: TagManager.Schema.Trigger | null | undefined;
            }
            interface RevertVariableResponse {
                variable?: TagManager.Schema.Variable | null | undefined;
            }
            interface RevertZoneResponse {
                zone?: TagManager.Schema.Zone | null | undefined;
            }
            interface SetupTag {
                stopOnSetupFailure?: boolean | null | undefined;
                tagName?: string | null | undefined;
            }
            interface SyncStatus {
                mergeConflict?: boolean | null | undefined;
                syncError?: boolean | null | undefined;
            }
            interface SyncWorkspaceResponse {
                mergeConflict?: TagManager.Schema.MergeConflict[] | null | undefined;
                syncStatus?: TagManager.Schema.SyncStatus | null | undefined;
            }
            interface Tag {
                accountId?: string | null | undefined;
                blockingTriggerId?: Array<string> | null | undefined;
                consentSettings?: TagManager.Schema.TagConsentSetting | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                firingTriggerId?: Array<string> | null | undefined;
                liveOnly?: boolean | null | undefined;
                monitoringMetadata?: TagManager.Schema.Parameter | null | undefined;
                monitoringMetadataTagNameKey?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                parentFolderId?: string | null | undefined;
                path?: string | null | undefined;
                paused?: boolean | null | undefined;
                priority?: TagManager.Schema.Parameter | null | undefined;
                scheduleEndMs?: string | null | undefined;
                scheduleStartMs?: string | null | undefined;
                setupTag?: TagManager.Schema.SetupTag[] | null | undefined;
                tagFiringOption?:
                    | "tagFiringOptionUnspecified"
                    | "unlimited"
                    | "oncePerEvent"
                    | "oncePerLoad"
                    | null
                    | undefined;
                tagId?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                teardownTag?: TagManager.Schema.TeardownTag[] | null | undefined;
                type?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface TagConsentSetting {
                consentStatus?: "notSet" | "notNeeded" | "needed" | null | undefined;
                consentType?: TagManager.Schema.Parameter | null | undefined;
            }
            interface TeardownTag {
                stopTeardownOnFailure?: boolean | null | undefined;
                tagName?: string | null | undefined;
            }
            interface Transformation {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                parentFolderId?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                transformationId?: string | null | undefined;
                type?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface Trigger {
                accountId?: string | null | undefined;
                autoEventFilter?: TagManager.Schema.Condition[] | null | undefined;
                checkValidation?: TagManager.Schema.Parameter | null | undefined;
                containerId?: string | null | undefined;
                continuousTimeMinMilliseconds?: TagManager.Schema.Parameter | null | undefined;
                customEventFilter?: TagManager.Schema.Condition[] | null | undefined;
                eventName?: TagManager.Schema.Parameter | null | undefined;
                filter?: TagManager.Schema.Condition[] | null | undefined;
                fingerprint?: string | null | undefined;
                horizontalScrollPercentageList?: TagManager.Schema.Parameter | null | undefined;
                interval?: TagManager.Schema.Parameter | null | undefined;
                intervalSeconds?: TagManager.Schema.Parameter | null | undefined;
                limit?: TagManager.Schema.Parameter | null | undefined;
                maxTimerLengthSeconds?: TagManager.Schema.Parameter | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                parentFolderId?: string | null | undefined;
                path?: string | null | undefined;
                selector?: TagManager.Schema.Parameter | null | undefined;
                tagManagerUrl?: string | null | undefined;
                totalTimeMinMilliseconds?: TagManager.Schema.Parameter | null | undefined;
                triggerId?: string | null | undefined;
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
                    | null
                    | undefined;
                uniqueTriggerId?: TagManager.Schema.Parameter | null | undefined;
                verticalScrollPercentageList?: TagManager.Schema.Parameter | null | undefined;
                visibilitySelector?: TagManager.Schema.Parameter | null | undefined;
                visiblePercentageMax?: TagManager.Schema.Parameter | null | undefined;
                visiblePercentageMin?: TagManager.Schema.Parameter | null | undefined;
                waitForTags?: TagManager.Schema.Parameter | null | undefined;
                waitForTagsTimeout?: TagManager.Schema.Parameter | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface UserPermission {
                accountAccess?: TagManager.Schema.AccountAccess | null | undefined;
                accountId?: string | null | undefined;
                containerAccess?: TagManager.Schema.ContainerAccess[] | null | undefined;
                emailAddress?: string | null | undefined;
                path?: string | null | undefined;
            }
            interface Variable {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                disablingTriggerId?: Array<string> | null | undefined;
                enablingTriggerId?: Array<string> | null | undefined;
                fingerprint?: string | null | undefined;
                formatValue?: TagManager.Schema.VariableFormatValue | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                parameter?: TagManager.Schema.Parameter[] | null | undefined;
                parentFolderId?: string | null | undefined;
                path?: string | null | undefined;
                scheduleEndMs?: string | null | undefined;
                scheduleStartMs?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                type?: string | null | undefined;
                variableId?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface VariableFormatValue {
                caseConversionType?: "none" | "lowercase" | "uppercase" | null | undefined;
                convertFalseToValue?: TagManager.Schema.Parameter | null | undefined;
                convertNullToValue?: TagManager.Schema.Parameter | null | undefined;
                convertToBoolean?: boolean | null | undefined;
                convertToNumber?:
                    | "decimalSeparatorTypeUnspecified"
                    | "period"
                    | "comma"
                    | "automatic"
                    | null
                    | undefined;
                convertTrueToValue?: TagManager.Schema.Parameter | null | undefined;
                convertUndefinedToValue?: TagManager.Schema.Parameter | null | undefined;
            }
            interface Workspace {
                accountId?: string | null | undefined;
                containerId?: string | null | undefined;
                description?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                workspaceId?: string | null | undefined;
            }
            interface Zone {
                accountId?: string | null | undefined;
                boundary?: TagManager.Schema.ZoneBoundary | null | undefined;
                childContainer?: TagManager.Schema.ZoneChildContainer[] | null | undefined;
                containerId?: string | null | undefined;
                fingerprint?: string | null | undefined;
                name?: string | null | undefined;
                notes?: string | null | undefined;
                path?: string | null | undefined;
                tagManagerUrl?: string | null | undefined;
                typeRestriction?: TagManager.Schema.ZoneTypeRestriction | null | undefined;
                workspaceId?: string | null | undefined;
                zoneId?: string | null | undefined;
            }
            interface ZoneBoundary {
                condition?: TagManager.Schema.Condition[] | null | undefined;
                customEvaluationTriggerId?: Array<string> | null | undefined;
            }
            interface ZoneChildContainer {
                nickname?: string | null | undefined;
                publicId?: string | null | undefined;
            }
            interface ZoneTypeRestriction {
                enable?: boolean | null | undefined;
                whitelistedTypeId?: Array<string> | null | undefined;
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
