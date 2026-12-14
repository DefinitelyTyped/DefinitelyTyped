declare namespace GoogleAppsScript {
    namespace Gmail {
        namespace Collection {
            namespace Users {
                namespace Messages {
                    interface AttachmentsCollection {
                        get(
                            userId: string,
                            messageId: string,
                            id: string,
                        ): Gmail.Schema.MessagePartBody;
                    }
                }
                namespace Settings {
                    namespace Cse {
                        interface IdentitiesCollection {
                            create(
                                $resource: Gmail.Schema.CseIdentity,
                                userId: string,
                            ): Gmail.Schema.CseIdentity;
                            get(
                                userId: string,
                                cseEmailAddress: string,
                            ): Gmail.Schema.CseIdentity;
                            list(
                                userId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageSize?: number | null | undefined;
                                    pageToken?: string | null | undefined;
                                },
                            ): Gmail.Schema.ListCseIdentitiesResponse;
                            patch(
                                $resource: Gmail.Schema.CseIdentity,
                                userId: string,
                                emailAddress: string,
                            ): Gmail.Schema.CseIdentity;
                            remove(
                                userId: string,
                                cseEmailAddress: string,
                            ): void;
                        }
                        interface KeypairsCollection {
                            create(
                                $resource: Gmail.Schema.CseKeyPair,
                                userId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    chainValidation?: "all" | "none" | null | undefined;
                                },
                            ): Gmail.Schema.CseKeyPair;
                            disable(
                                $resource: Gmail.Schema.DisableCseKeyPairRequest,
                                userId: string,
                                keyPairId: string,
                            ): Gmail.Schema.CseKeyPair;
                            enable(
                                $resource: Gmail.Schema.EnableCseKeyPairRequest,
                                userId: string,
                                keyPairId: string,
                            ): Gmail.Schema.CseKeyPair;
                            get(
                                userId: string,
                                keyPairId: string,
                            ): Gmail.Schema.CseKeyPair;
                            list(
                                userId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageSize?: number | null | undefined;
                                    pageToken?: string | null | undefined;
                                },
                            ): Gmail.Schema.ListCseKeyPairsResponse;
                            obliterate(
                                $resource: Gmail.Schema.ObliterateCseKeyPairRequest,
                                userId: string,
                                keyPairId: string,
                            ): void;
                        }
                    }
                    namespace SendAs {
                        interface SmimeInfoCollection {
                            get(
                                userId: string,
                                sendAsEmail: string,
                                id: string,
                            ): Gmail.Schema.SmimeInfo;
                            insert(
                                $resource: Gmail.Schema.SmimeInfo,
                                userId: string,
                                sendAsEmail: string,
                            ): Gmail.Schema.SmimeInfo;
                            list(
                                userId: string,
                                sendAsEmail: string,
                            ): Gmail.Schema.ListSmimeInfoResponse;
                            remove(
                                userId: string,
                                sendAsEmail: string,
                                id: string,
                            ): void;
                            setDefault(
                                userId: string,
                                sendAsEmail: string,
                                id: string,
                            ): void;
                        }
                    }
                    interface CseCollection {
                        Identities: Cse.IdentitiesCollection;
                        Keypairs: Cse.KeypairsCollection;
                    }
                    interface DelegatesCollection {
                        create(
                            $resource: Gmail.Schema.Delegate,
                            userId: string,
                        ): Gmail.Schema.Delegate;
                        get(
                            userId: string,
                            delegateEmail: string,
                        ): Gmail.Schema.Delegate;
                        list(
                            userId: string,
                        ): Gmail.Schema.ListDelegatesResponse;
                        remove(
                            userId: string,
                            delegateEmail: string,
                        ): void;
                    }
                    interface FiltersCollection {
                        create(
                            $resource: Gmail.Schema.Filter,
                            userId: string,
                        ): Gmail.Schema.Filter;
                        get(
                            userId: string,
                            id: string,
                        ): Gmail.Schema.Filter;
                        list(
                            userId: string,
                        ): Gmail.Schema.ListFiltersResponse;
                        remove(
                            userId: string,
                            id: string,
                        ): void;
                    }
                    interface ForwardingAddressesCollection {
                        create(
                            $resource: Gmail.Schema.ForwardingAddress,
                            userId: string,
                        ): Gmail.Schema.ForwardingAddress;
                        get(
                            userId: string,
                            forwardingEmail: string,
                        ): Gmail.Schema.ForwardingAddress;
                        list(
                            userId: string,
                        ): Gmail.Schema.ListForwardingAddressesResponse;
                        remove(
                            userId: string,
                            forwardingEmail: string,
                        ): void;
                    }
                    interface SendAsCollection {
                        SmimeInfo: SendAs.SmimeInfoCollection;
                        create(
                            $resource: Gmail.Schema.SendAs,
                            userId: string,
                        ): Gmail.Schema.SendAs;
                        get(
                            userId: string,
                            sendAsEmail: string,
                        ): Gmail.Schema.SendAs;
                        list(
                            userId: string,
                        ): Gmail.Schema.ListSendAsResponse;
                        patch(
                            $resource: Gmail.Schema.SendAs,
                            userId: string,
                            sendAsEmail: string,
                        ): Gmail.Schema.SendAs;
                        remove(
                            userId: string,
                            sendAsEmail: string,
                        ): void;
                        update(
                            $resource: Gmail.Schema.SendAs,
                            userId: string,
                            sendAsEmail: string,
                        ): Gmail.Schema.SendAs;
                        verify(
                            userId: string,
                            sendAsEmail: string,
                        ): void;
                    }
                }
                interface DraftsCollection {
                    create(
                        $resource: Gmail.Schema.Draft,
                        userId: string,
                        $mediaUpload?: Blob,
                    ): Gmail.Schema.Draft;
                    get(
                        userId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            format?: "minimal" | "full" | "raw" | "metadata" | null | undefined;
                        },
                    ): Gmail.Schema.Draft;
                    list(
                        userId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            includeSpamTrash?: boolean | null | undefined;
                            maxResults?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            q?: string | null | undefined;
                        },
                    ): Gmail.Schema.ListDraftsResponse;
                    remove(
                        userId: string,
                        id: string,
                    ): void;
                    send(
                        $resource: Gmail.Schema.Draft,
                        userId: string,
                        $mediaUpload?: Blob,
                    ): Gmail.Schema.Message;
                    update(
                        $resource: Gmail.Schema.Draft,
                        userId: string,
                        id: string,
                        $mediaUpload?: Blob,
                    ): Gmail.Schema.Draft;
                }
                interface HistoryCollection {
                    list(
                        userId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            historyTypes?:
                                | Array<"messageAdded" | "messageDeleted" | "labelAdded" | "labelRemoved">
                                | null
                                | undefined;
                            labelId?: string | null | undefined;
                            maxResults?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            startHistoryId?: string | null | undefined;
                        },
                    ): Gmail.Schema.ListHistoryResponse;
                }
                interface LabelsCollection {
                    create(
                        $resource: Gmail.Schema.Label,
                        userId: string,
                    ): Gmail.Schema.Label;
                    get(
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Label;
                    list(
                        userId: string,
                    ): Gmail.Schema.ListLabelsResponse;
                    patch(
                        $resource: Gmail.Schema.Label,
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Label;
                    remove(
                        userId: string,
                        id: string,
                    ): void;
                    update(
                        $resource: Gmail.Schema.Label,
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Label;
                }
                interface MessagesCollection {
                    Attachments: Messages.AttachmentsCollection;
                    batchDelete(
                        $resource: Gmail.Schema.BatchDeleteMessagesRequest,
                        userId: string,
                    ): void;
                    batchModify(
                        $resource: Gmail.Schema.BatchModifyMessagesRequest,
                        userId: string,
                    ): void;
                    get(
                        userId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            format?: "minimal" | "full" | "raw" | "metadata" | null | undefined;
                            metadataHeaders?: Array<string> | null | undefined;
                        },
                    ): Gmail.Schema.Message;
                    import(
                        $resource: Gmail.Schema.Message,
                        userId: string,
                        $mediaUpload?: Blob,
                        args?: GoogleAppsScript.StandardParameters & {
                            deleted?: boolean | null | undefined;
                            internalDateSource?: "receivedTime" | "dateHeader" | null | undefined;
                            neverMarkSpam?: boolean | null | undefined;
                            processForCalendar?: boolean | null | undefined;
                        },
                    ): Gmail.Schema.Message;
                    insert(
                        $resource: Gmail.Schema.Message,
                        userId: string,
                        $mediaUpload?: Blob,
                        args?: GoogleAppsScript.StandardParameters & {
                            deleted?: boolean | null | undefined;
                            internalDateSource?: "receivedTime" | "dateHeader" | null | undefined;
                        },
                    ): Gmail.Schema.Message;
                    list(
                        userId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            includeSpamTrash?: boolean | null | undefined;
                            labelIds?: Array<string> | null | undefined;
                            maxResults?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            q?: string | null | undefined;
                        },
                    ): Gmail.Schema.ListMessagesResponse;
                    modify(
                        $resource: Gmail.Schema.ModifyMessageRequest,
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Message;
                    remove(
                        userId: string,
                        id: string,
                    ): void;
                    send(
                        $resource: Gmail.Schema.Message,
                        userId: string,
                        $mediaUpload?: Blob,
                    ): Gmail.Schema.Message;
                    trash(
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Message;
                    untrash(
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Message;
                }
                interface SettingsCollection {
                    Cse: Settings.CseCollection;
                    Delegates: Settings.DelegatesCollection;
                    Filters: Settings.FiltersCollection;
                    ForwardingAddresses: Settings.ForwardingAddressesCollection;
                    SendAs: Settings.SendAsCollection;
                    getAutoForwarding(
                        userId: string,
                    ): Gmail.Schema.AutoForwarding;
                    getImap(
                        userId: string,
                    ): Gmail.Schema.ImapSettings;
                    getLanguage(
                        userId: string,
                    ): Gmail.Schema.LanguageSettings;
                    getPop(
                        userId: string,
                    ): Gmail.Schema.PopSettings;
                    getVacation(
                        userId: string,
                    ): Gmail.Schema.VacationSettings;
                    updateAutoForwarding(
                        $resource: Gmail.Schema.AutoForwarding,
                        userId: string,
                    ): Gmail.Schema.AutoForwarding;
                    updateImap(
                        $resource: Gmail.Schema.ImapSettings,
                        userId: string,
                    ): Gmail.Schema.ImapSettings;
                    updateLanguage(
                        $resource: Gmail.Schema.LanguageSettings,
                        userId: string,
                    ): Gmail.Schema.LanguageSettings;
                    updatePop(
                        $resource: Gmail.Schema.PopSettings,
                        userId: string,
                    ): Gmail.Schema.PopSettings;
                    updateVacation(
                        $resource: Gmail.Schema.VacationSettings,
                        userId: string,
                    ): Gmail.Schema.VacationSettings;
                }
                interface ThreadsCollection {
                    get(
                        userId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            format?: "full" | "metadata" | "minimal" | null | undefined;
                            metadataHeaders?: Array<string> | null | undefined;
                        },
                    ): Gmail.Schema.Thread;
                    list(
                        userId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            includeSpamTrash?: boolean | null | undefined;
                            labelIds?: Array<string> | null | undefined;
                            maxResults?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            q?: string | null | undefined;
                        },
                    ): Gmail.Schema.ListThreadsResponse;
                    modify(
                        $resource: Gmail.Schema.ModifyThreadRequest,
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Thread;
                    remove(
                        userId: string,
                        id: string,
                    ): void;
                    trash(
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Thread;
                    untrash(
                        userId: string,
                        id: string,
                    ): Gmail.Schema.Thread;
                }
            }
            interface UsersCollection {
                Drafts: Users.DraftsCollection;
                History: Users.HistoryCollection;
                Labels: Users.LabelsCollection;
                Messages: Users.MessagesCollection;
                Settings: Users.SettingsCollection;
                Threads: Users.ThreadsCollection;
                getProfile(
                    userId: string,
                ): Gmail.Schema.Profile;
                stop(
                    userId: string,
                ): void;
                watch(
                    $resource: Gmail.Schema.WatchRequest,
                    userId: string,
                ): Gmail.Schema.WatchResponse;
            }
        }

        namespace Schema {
            interface AutoForwarding {
                disposition?:
                    | "dispositionUnspecified"
                    | "leaveInInbox"
                    | "archive"
                    | "trash"
                    | "markRead"
                    | null
                    | undefined;
                emailAddress?: string | null | undefined;
                enabled?: boolean | null | undefined;
            }
            interface BatchDeleteMessagesRequest {
                ids?: Array<string> | null | undefined;
            }
            interface BatchModifyMessagesRequest {
                addClassificationLabels?: Gmail.Schema.ClassificationLabelValue[] | null | undefined;
                addLabelIds?: Array<string> | null | undefined;
                ids?: Array<string> | null | undefined;
                removeClassificationLabelIds?: Array<string> | null | undefined;
                removeLabelIds?: Array<string> | null | undefined;
            }
            interface ClassificationLabelFieldValue {
                fieldId?: string | null | undefined;
                selection?: string | null | undefined;
            }
            interface ClassificationLabelValue {
                fields?: Gmail.Schema.ClassificationLabelFieldValue[] | null | undefined;
                labelId?: string | null | undefined;
            }
            interface CseIdentity {
                emailAddress?: string | null | undefined;
                primaryKeyPairId?: string | null | undefined;
                signAndEncryptKeyPairs?: Gmail.Schema.SignAndEncryptKeyPairs | null | undefined;
            }
            interface CseKeyPair {
                disableTime?: string | null | undefined;
                enablementState?: "stateUnspecified" | "enabled" | "disabled" | null | undefined;
                keyPairId?: string | null | undefined;
                pem?: string | null | undefined;
                pkcs7?: string | null | undefined;
                privateKeyMetadata?: Gmail.Schema.CsePrivateKeyMetadata[] | null | undefined;
                subjectEmailAddresses?: Array<string> | null | undefined;
            }
            interface CsePrivateKeyMetadata {
                hardwareKeyMetadata?: Gmail.Schema.HardwareKeyMetadata | null | undefined;
                kaclsKeyMetadata?: Gmail.Schema.KaclsKeyMetadata | null | undefined;
                privateKeyMetadataId?: string | null | undefined;
            }
            interface Delegate {
                delegateEmail?: string | null | undefined;
                verificationStatus?:
                    | "verificationStatusUnspecified"
                    | "accepted"
                    | "pending"
                    | "rejected"
                    | "expired"
                    | null
                    | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface DisableCseKeyPairRequest {
            }
            interface Draft {
                id?: string | null | undefined;
                message?: Gmail.Schema.Message | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface EnableCseKeyPairRequest {
            }
            interface Filter {
                action?: Gmail.Schema.FilterAction | null | undefined;
                criteria?: Gmail.Schema.FilterCriteria | null | undefined;
                id?: string | null | undefined;
            }
            interface FilterAction {
                addLabelIds?: Array<string> | null | undefined;
                forward?: string | null | undefined;
                removeLabelIds?: Array<string> | null | undefined;
            }
            interface FilterCriteria {
                excludeChats?: boolean | null | undefined;
                from?: string | null | undefined;
                hasAttachment?: boolean | null | undefined;
                negatedQuery?: string | null | undefined;
                query?: string | null | undefined;
                size?: number | null | undefined;
                sizeComparison?: "unspecified" | "smaller" | "larger" | null | undefined;
                subject?: string | null | undefined;
                to?: string | null | undefined;
            }
            interface ForwardingAddress {
                forwardingEmail?: string | null | undefined;
                verificationStatus?: "verificationStatusUnspecified" | "accepted" | "pending" | null | undefined;
            }
            interface HardwareKeyMetadata {
                description?: string | null | undefined;
            }
            interface History {
                id?: string | null | undefined;
                labelsAdded?: Gmail.Schema.HistoryLabelAdded[] | null | undefined;
                labelsRemoved?: Gmail.Schema.HistoryLabelRemoved[] | null | undefined;
                messages?: Gmail.Schema.Message[] | null | undefined;
                messagesAdded?: Gmail.Schema.HistoryMessageAdded[] | null | undefined;
                messagesDeleted?: Gmail.Schema.HistoryMessageDeleted[] | null | undefined;
            }
            interface HistoryLabelAdded {
                labelIds?: Array<string> | null | undefined;
                message?: Gmail.Schema.Message | null | undefined;
            }
            interface HistoryLabelRemoved {
                labelIds?: Array<string> | null | undefined;
                message?: Gmail.Schema.Message | null | undefined;
            }
            interface HistoryMessageAdded {
                message?: Gmail.Schema.Message | null | undefined;
            }
            interface HistoryMessageDeleted {
                message?: Gmail.Schema.Message | null | undefined;
            }
            interface ImapSettings {
                autoExpunge?: boolean | null | undefined;
                enabled?: boolean | null | undefined;
                expungeBehavior?:
                    | "expungeBehaviorUnspecified"
                    | "archive"
                    | "trash"
                    | "deleteForever"
                    | null
                    | undefined;
                maxFolderSize?: number | null | undefined;
            }
            interface KaclsKeyMetadata {
                kaclsData?: string | null | undefined;
                kaclsUri?: string | null | undefined;
            }
            interface Label {
                color?: Gmail.Schema.LabelColor | null | undefined;
                id?: string | null | undefined;
                labelListVisibility?: "labelShow" | "labelShowIfUnread" | "labelHide" | null | undefined;
                messageListVisibility?: "show" | "hide" | null | undefined;
                messagesTotal?: number | null | undefined;
                messagesUnread?: number | null | undefined;
                name?: string | null | undefined;
                threadsTotal?: number | null | undefined;
                threadsUnread?: number | null | undefined;
                type?: "system" | "user" | null | undefined;
            }
            interface LabelColor {
                backgroundColor?: string | null | undefined;
                textColor?: string | null | undefined;
            }
            interface LanguageSettings {
                displayLanguage?: string | null | undefined;
            }
            interface ListCseIdentitiesResponse {
                cseIdentities?: Gmail.Schema.CseIdentity[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListCseKeyPairsResponse {
                cseKeyPairs?: Gmail.Schema.CseKeyPair[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListDelegatesResponse {
                delegates?: Gmail.Schema.Delegate[] | null | undefined;
            }
            interface ListDraftsResponse {
                drafts?: Gmail.Schema.Draft[] | null | undefined;
                nextPageToken?: string | null | undefined;
                resultSizeEstimate?: number | null | undefined;
            }
            interface ListFiltersResponse {
                filter?: Gmail.Schema.Filter[] | null | undefined;
            }
            interface ListForwardingAddressesResponse {
                forwardingAddresses?: Gmail.Schema.ForwardingAddress[] | null | undefined;
            }
            interface ListHistoryResponse {
                history?: Gmail.Schema.History[] | null | undefined;
                historyId?: string | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListLabelsResponse {
                labels?: Gmail.Schema.Label[] | null | undefined;
            }
            interface ListMessagesResponse {
                messages?: Gmail.Schema.Message[] | null | undefined;
                nextPageToken?: string | null | undefined;
                resultSizeEstimate?: number | null | undefined;
            }
            interface ListSendAsResponse {
                sendAs?: Gmail.Schema.SendAs[] | null | undefined;
            }
            interface ListSmimeInfoResponse {
                smimeInfo?: Gmail.Schema.SmimeInfo[] | null | undefined;
            }
            interface ListThreadsResponse {
                nextPageToken?: string | null | undefined;
                resultSizeEstimate?: number | null | undefined;
                threads?: Gmail.Schema.Thread[] | null | undefined;
            }
            interface Message {
                classificationLabelValues?: Gmail.Schema.ClassificationLabelValue[] | null | undefined;
                historyId?: string | null | undefined;
                id?: string | null | undefined;
                internalDate?: string | null | undefined;
                labelIds?: Array<string> | null | undefined;
                payload?: Gmail.Schema.MessagePart | null | undefined;
                raw?: string | null | undefined;
                sizeEstimate?: number | null | undefined;
                snippet?: string | null | undefined;
                threadId?: string | null | undefined;
            }
            interface MessagePart {
                body?: Gmail.Schema.MessagePartBody | null | undefined;
                filename?: string | null | undefined;
                headers?: Gmail.Schema.MessagePartHeader[] | null | undefined;
                mimeType?: string | null | undefined;
                partId?: string | null | undefined;
                parts?: Gmail.Schema.MessagePart[] | null | undefined;
            }
            interface MessagePartBody {
                attachmentId?: string | null | undefined;
                data?: string | null | undefined;
                size?: number | null | undefined;
            }
            interface MessagePartHeader {
                name?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface ModifyMessageRequest {
                addClassificationLabels?: Gmail.Schema.ClassificationLabelValue[] | null | undefined;
                addLabelIds?: Array<string> | null | undefined;
                removeClassificationLabelIds?: Array<string> | null | undefined;
                removeLabelIds?: Array<string> | null | undefined;
            }
            interface ModifyThreadRequest {
                addLabelIds?: Array<string> | null | undefined;
                removeLabelIds?: Array<string> | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ObliterateCseKeyPairRequest {
            }
            interface PopSettings {
                accessWindow?: "accessWindowUnspecified" | "disabled" | "fromNowOn" | "allMail" | null | undefined;
                disposition?:
                    | "dispositionUnspecified"
                    | "leaveInInbox"
                    | "archive"
                    | "trash"
                    | "markRead"
                    | null
                    | undefined;
            }
            interface Profile {
                emailAddress?: string | null | undefined;
                historyId?: string | null | undefined;
                messagesTotal?: number | null | undefined;
                threadsTotal?: number | null | undefined;
            }
            interface SendAs {
                displayName?: string | null | undefined;
                isDefault?: boolean | null | undefined;
                isPrimary?: boolean | null | undefined;
                replyToAddress?: string | null | undefined;
                sendAsEmail?: string | null | undefined;
                signature?: string | null | undefined;
                smtpMsa?: Gmail.Schema.SmtpMsa | null | undefined;
                treatAsAlias?: boolean | null | undefined;
                verificationStatus?: "verificationStatusUnspecified" | "accepted" | "pending" | null | undefined;
            }
            interface SignAndEncryptKeyPairs {
                encryptionKeyPairId?: string | null | undefined;
                signingKeyPairId?: string | null | undefined;
            }
            interface SmimeInfo {
                encryptedKeyPassword?: string | null | undefined;
                expiration?: string | null | undefined;
                id?: string | null | undefined;
                isDefault?: boolean | null | undefined;
                issuerCn?: string | null | undefined;
                pem?: string | null | undefined;
                pkcs12?: string | null | undefined;
            }
            interface SmtpMsa {
                host?: string | null | undefined;
                password?: string | null | undefined;
                port?: number | null | undefined;
                securityMode?: "securityModeUnspecified" | "none" | "ssl" | "starttls" | null | undefined;
                username?: string | null | undefined;
            }
            interface Thread {
                historyId?: string | null | undefined;
                id?: string | null | undefined;
                messages?: Gmail.Schema.Message[] | null | undefined;
                snippet?: string | null | undefined;
            }
            interface VacationSettings {
                enableAutoReply?: boolean | null | undefined;
                endTime?: string | null | undefined;
                responseBodyHtml?: string | null | undefined;
                responseBodyPlainText?: string | null | undefined;
                responseSubject?: string | null | undefined;
                restrictToContacts?: boolean | null | undefined;
                restrictToDomain?: boolean | null | undefined;
                startTime?: string | null | undefined;
            }
            interface WatchRequest {
                labelFilterAction?: "include" | "exclude" | null | undefined;
                labelFilterBehavior?: "include" | "exclude" | null | undefined;
                labelIds?: Array<string> | null | undefined;
                topicName?: string | null | undefined;
            }
            interface WatchResponse {
                expiration?: string | null | undefined;
                historyId?: string | null | undefined;
            }
        }
    }
    interface Gmail {
        Users: Gmail.Collection.UsersCollection;
        // Create a new instance of AutoForwarding
        newAutoForwarding(): Gmail.Schema.AutoForwarding;
        // Create a new instance of BatchDeleteMessagesRequest
        newBatchDeleteMessagesRequest(): Gmail.Schema.BatchDeleteMessagesRequest;
        // Create a new instance of BatchModifyMessagesRequest
        newBatchModifyMessagesRequest(): Gmail.Schema.BatchModifyMessagesRequest;
        // Create a new instance of ClassificationLabelFieldValue
        newClassificationLabelFieldValue(): Gmail.Schema.ClassificationLabelFieldValue;
        // Create a new instance of ClassificationLabelValue
        newClassificationLabelValue(): Gmail.Schema.ClassificationLabelValue;
        // Create a new instance of CseIdentity
        newCseIdentity(): Gmail.Schema.CseIdentity;
        // Create a new instance of CseKeyPair
        newCseKeyPair(): Gmail.Schema.CseKeyPair;
        // Create a new instance of CsePrivateKeyMetadata
        newCsePrivateKeyMetadata(): Gmail.Schema.CsePrivateKeyMetadata;
        // Create a new instance of Delegate
        newDelegate(): Gmail.Schema.Delegate;
        // Create a new instance of DisableCseKeyPairRequest
        newDisableCseKeyPairRequest(): Gmail.Schema.DisableCseKeyPairRequest;
        // Create a new instance of Draft
        newDraft(): Gmail.Schema.Draft;
        // Create a new instance of EnableCseKeyPairRequest
        newEnableCseKeyPairRequest(): Gmail.Schema.EnableCseKeyPairRequest;
        // Create a new instance of Filter
        newFilter(): Gmail.Schema.Filter;
        // Create a new instance of FilterAction
        newFilterAction(): Gmail.Schema.FilterAction;
        // Create a new instance of FilterCriteria
        newFilterCriteria(): Gmail.Schema.FilterCriteria;
        // Create a new instance of ForwardingAddress
        newForwardingAddress(): Gmail.Schema.ForwardingAddress;
        // Create a new instance of HardwareKeyMetadata
        newHardwareKeyMetadata(): Gmail.Schema.HardwareKeyMetadata;
        // Create a new instance of ImapSettings
        newImapSettings(): Gmail.Schema.ImapSettings;
        // Create a new instance of KaclsKeyMetadata
        newKaclsKeyMetadata(): Gmail.Schema.KaclsKeyMetadata;
        // Create a new instance of Label
        newLabel(): Gmail.Schema.Label;
        // Create a new instance of LabelColor
        newLabelColor(): Gmail.Schema.LabelColor;
        // Create a new instance of LanguageSettings
        newLanguageSettings(): Gmail.Schema.LanguageSettings;
        // Create a new instance of Message
        newMessage(): Gmail.Schema.Message;
        // Create a new instance of MessagePart
        newMessagePart(): Gmail.Schema.MessagePart;
        // Create a new instance of MessagePartBody
        newMessagePartBody(): Gmail.Schema.MessagePartBody;
        // Create a new instance of MessagePartHeader
        newMessagePartHeader(): Gmail.Schema.MessagePartHeader;
        // Create a new instance of ModifyMessageRequest
        newModifyMessageRequest(): Gmail.Schema.ModifyMessageRequest;
        // Create a new instance of ModifyThreadRequest
        newModifyThreadRequest(): Gmail.Schema.ModifyThreadRequest;
        // Create a new instance of ObliterateCseKeyPairRequest
        newObliterateCseKeyPairRequest(): Gmail.Schema.ObliterateCseKeyPairRequest;
        // Create a new instance of PopSettings
        newPopSettings(): Gmail.Schema.PopSettings;
        // Create a new instance of SendAs
        newSendAs(): Gmail.Schema.SendAs;
        // Create a new instance of SignAndEncryptKeyPairs
        newSignAndEncryptKeyPairs(): Gmail.Schema.SignAndEncryptKeyPairs;
        // Create a new instance of SmimeInfo
        newSmimeInfo(): Gmail.Schema.SmimeInfo;
        // Create a new instance of SmtpMsa
        newSmtpMsa(): Gmail.Schema.SmtpMsa;
        // Create a new instance of VacationSettings
        newVacationSettings(): Gmail.Schema.VacationSettings;
        // Create a new instance of WatchRequest
        newWatchRequest(): Gmail.Schema.WatchRequest;
    }
}

/**
 * The `Gmail` advanced service must be enabled.
 */
declare var Gmail: GoogleAppsScript.Gmail | undefined;
