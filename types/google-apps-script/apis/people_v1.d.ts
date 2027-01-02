declare namespace GoogleAppsScript {
    namespace People {
        namespace Collection {
            namespace ContactGroups {
                interface MembersCollection {
                    modify(
                        $resource: Schema.ModifyContactGroupMembersRequest,
                        resourceName: string,
                    ): Schema.ModifyContactGroupMembersResponse;
                }
            }
            namespace People {
                interface ConnectionsCollection {
                    list(
                        resourceName: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            personFields?: string | null | undefined;
                            "requestMask.includeField"?: string | null | undefined;
                            requestSyncToken?: boolean | null | undefined;
                            sortOrder?:
                                | "LAST_MODIFIED_ASCENDING"
                                | "LAST_MODIFIED_DESCENDING"
                                | "FIRST_NAME_ASCENDING"
                                | "LAST_NAME_ASCENDING"
                                | null
                                | undefined;
                            sources?:
                                | Array<
                                    | "READ_SOURCE_TYPE_UNSPECIFIED"
                                    | "READ_SOURCE_TYPE_PROFILE"
                                    | "READ_SOURCE_TYPE_CONTACT"
                                    | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                    | "READ_SOURCE_TYPE_OTHER_CONTACT"
                                >
                                | null
                                | undefined;
                            syncToken?: string | null | undefined;
                        },
                    ): Schema.ListConnectionsResponse;
                }
            }
            interface ContactGroupsCollection {
                Members: ContactGroups.MembersCollection;
                batchGet(
                    args?: GoogleAppsScript.StandardParameters & {
                        groupFields?: string | null | undefined;
                        maxMembers?: number | null | undefined;
                        resourceNames?: Array<string> | null | undefined;
                    },
                ): Schema.BatchGetContactGroupsResponse;
                create(
                    $resource: Schema.CreateContactGroupRequest,
                ): Schema.ContactGroup;
                get(
                    resourceName: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        groupFields?: string | null | undefined;
                        maxMembers?: number | null | undefined;
                    },
                ): Schema.ContactGroup;
                list(
                    args?: GoogleAppsScript.StandardParameters & {
                        groupFields?: string | null | undefined;
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        syncToken?: string | null | undefined;
                    },
                ): Schema.ListContactGroupsResponse;
                remove(
                    resourceName: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        deleteContacts?: boolean | null | undefined;
                    },
                ): Schema.Empty;
                update(
                    $resource: Schema.UpdateContactGroupRequest,
                    resourceName: string,
                ): Schema.ContactGroup;
            }
            interface OtherContactsCollection {
                copyOtherContactToMyContactsGroup(
                    $resource: Schema.CopyOtherContactToMyContactsGroupRequest,
                    resourceName: string,
                ): Schema.Person;
                list(
                    args?: GoogleAppsScript.StandardParameters & {
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        readMask?: string | null | undefined;
                        requestSyncToken?: boolean | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                        syncToken?: string | null | undefined;
                    },
                ): Schema.ListOtherContactsResponse;
                search(
                    args?: GoogleAppsScript.StandardParameters & {
                        pageSize?: number | null | undefined;
                        query?: string | null | undefined;
                        readMask?: string | null | undefined;
                    },
                ): Schema.SearchResponse;
            }
            interface PeopleCollection {
                Connections: People.ConnectionsCollection;
                batchCreateContacts(
                    $resource: Schema.BatchCreateContactsRequest,
                ): Schema.BatchCreateContactsResponse;
                batchDeleteContacts(
                    $resource: Schema.BatchDeleteContactsRequest,
                ): Schema.Empty;
                batchUpdateContacts(
                    $resource: Schema.BatchUpdateContactsRequest,
                ): Schema.BatchUpdateContactsResponse;
                createContact(
                    $resource: Schema.Person,
                    args?: GoogleAppsScript.StandardParameters & {
                        personFields?: string | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.Person;
                deleteContact(
                    resourceName: string,
                ): Schema.Empty;
                deleteContactPhoto(
                    resourceName: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        personFields?: string | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.DeleteContactPhotoResponse;
                get(
                    resourceName: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        personFields?: string | null | undefined;
                        "requestMask.includeField"?: string | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.Person;
                getBatchGet(
                    args?: GoogleAppsScript.StandardParameters & {
                        personFields?: string | null | undefined;
                        "requestMask.includeField"?: string | null | undefined;
                        resourceNames?: Array<string> | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.GetPeopleResponse;
                listDirectoryPeople(
                    args?: GoogleAppsScript.StandardParameters & {
                        mergeSources?:
                            | Array<"DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED" | "DIRECTORY_MERGE_SOURCE_TYPE_CONTACT">
                            | null
                            | undefined;
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        readMask?: string | null | undefined;
                        requestSyncToken?: boolean | null | undefined;
                        sources?:
                            | Array<
                                | "DIRECTORY_SOURCE_TYPE_UNSPECIFIED"
                                | "DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE"
                            >
                            | null
                            | undefined;
                        syncToken?: string | null | undefined;
                    },
                ): Schema.ListDirectoryPeopleResponse;
                searchContacts(
                    args?: GoogleAppsScript.StandardParameters & {
                        pageSize?: number | null | undefined;
                        query?: string | null | undefined;
                        readMask?: string | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.SearchResponse;
                searchDirectoryPeople(
                    args?: GoogleAppsScript.StandardParameters & {
                        mergeSources?:
                            | Array<"DIRECTORY_MERGE_SOURCE_TYPE_UNSPECIFIED" | "DIRECTORY_MERGE_SOURCE_TYPE_CONTACT">
                            | null
                            | undefined;
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        query?: string | null | undefined;
                        readMask?: string | null | undefined;
                        sources?:
                            | Array<
                                | "DIRECTORY_SOURCE_TYPE_UNSPECIFIED"
                                | "DIRECTORY_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "DIRECTORY_SOURCE_TYPE_DOMAIN_PROFILE"
                            >
                            | null
                            | undefined;
                    },
                ): Schema.SearchDirectoryPeopleResponse;
                updateContact(
                    $resource: Schema.Person,
                    resourceName: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        personFields?: string | null | undefined;
                        sources?:
                            | Array<
                                | "READ_SOURCE_TYPE_UNSPECIFIED"
                                | "READ_SOURCE_TYPE_PROFILE"
                                | "READ_SOURCE_TYPE_CONTACT"
                                | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                                | "READ_SOURCE_TYPE_OTHER_CONTACT"
                            >
                            | null
                            | undefined;
                        updatePersonFields?: string | null | undefined;
                    },
                ): Schema.Person;
                updateContactPhoto(
                    $resource: Schema.UpdateContactPhotoRequest,
                    resourceName: string,
                ): Schema.UpdateContactPhotoResponse;
            }
        }
        namespace Schema {
            interface Address {
                city?: string | null | undefined;
                country?: string | null | undefined;
                countryCode?: string | null | undefined;
                extendedAddress?: string | null | undefined;
                formattedType?: string | null | undefined;
                formattedValue?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                poBox?: string | null | undefined;
                postalCode?: string | null | undefined;
                region?: string | null | undefined;
                streetAddress?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface AgeRangeType {
                ageRange?:
                    | "AGE_RANGE_UNSPECIFIED"
                    | "LESS_THAN_EIGHTEEN"
                    | "EIGHTEEN_TO_TWENTY"
                    | "TWENTY_ONE_OR_OLDER"
                    | null
                    | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
            }
            interface BatchCreateContactsRequest {
                contacts?: Schema.ContactToCreate[] | null | undefined;
                readMask?: string | null | undefined;
                sources?:
                    | Array<
                        | "READ_SOURCE_TYPE_UNSPECIFIED"
                        | "READ_SOURCE_TYPE_PROFILE"
                        | "READ_SOURCE_TYPE_CONTACT"
                        | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                        | "READ_SOURCE_TYPE_OTHER_CONTACT"
                    >
                    | null
                    | undefined;
            }
            interface BatchCreateContactsResponse {
                createdPeople?: Schema.PersonResponse[] | null | undefined;
            }
            interface BatchDeleteContactsRequest {
                resourceNames?: Array<string> | null | undefined;
            }
            interface BatchGetContactGroupsResponse {
                responses?: Schema.ContactGroupResponse[] | null | undefined;
            }
            interface BatchUpdateContactsRequest {
                contacts?: Record<string, Schema.Person> | null | undefined;
                readMask?: string | null | undefined;
                sources?:
                    | Array<
                        | "READ_SOURCE_TYPE_UNSPECIFIED"
                        | "READ_SOURCE_TYPE_PROFILE"
                        | "READ_SOURCE_TYPE_CONTACT"
                        | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                        | "READ_SOURCE_TYPE_OTHER_CONTACT"
                    >
                    | null
                    | undefined;
                updateMask?: string | null | undefined;
            }
            interface BatchUpdateContactsResponse {
                updateResult?: Record<string, Schema.PersonResponse> | null | undefined;
            }
            interface Biography {
                contentType?: "CONTENT_TYPE_UNSPECIFIED" | "TEXT_PLAIN" | "TEXT_HTML" | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Birthday {
                date?: Schema.Date | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                text?: string | null | undefined;
            }
            interface BraggingRights {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface CalendarUrl {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                url?: string | null | undefined;
            }
            interface ClientData {
                key?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface ContactGroup {
                clientData?: Schema.GroupClientData[] | null | undefined;
                etag?: string | null | undefined;
                formattedName?: string | null | undefined;
                groupType?: "GROUP_TYPE_UNSPECIFIED" | "USER_CONTACT_GROUP" | "SYSTEM_CONTACT_GROUP" | null | undefined;
                memberCount?: number | null | undefined;
                memberResourceNames?: Array<string> | null | undefined;
                metadata?: Schema.ContactGroupMetadata | null | undefined;
                name?: string | null | undefined;
                resourceName?: string | null | undefined;
            }
            interface ContactGroupMembership {
                contactGroupId?: string | null | undefined;
                contactGroupResourceName?: string | null | undefined;
            }
            interface ContactGroupMetadata {
                deleted?: boolean | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface ContactGroupResponse {
                contactGroup?: Schema.ContactGroup | null | undefined;
                requestedResourceName?: string | null | undefined;
                status?: Schema.Status | null | undefined;
            }
            interface ContactToCreate {
                contactPerson?: Schema.Person | null | undefined;
            }
            interface CopyOtherContactToMyContactsGroupRequest {
                copyMask?: string | null | undefined;
                readMask?: string | null | undefined;
                sources?:
                    | Array<
                        | "READ_SOURCE_TYPE_UNSPECIFIED"
                        | "READ_SOURCE_TYPE_PROFILE"
                        | "READ_SOURCE_TYPE_CONTACT"
                        | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                        | "READ_SOURCE_TYPE_OTHER_CONTACT"
                    >
                    | null
                    | undefined;
            }
            interface CoverPhoto {
                default?: boolean | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                url?: string | null | undefined;
            }
            interface CreateContactGroupRequest {
                contactGroup?: Schema.ContactGroup | null | undefined;
                readGroupFields?: string | null | undefined;
            }
            interface Date {
                day?: number | null | undefined;
                month?: number | null | undefined;
                year?: number | null | undefined;
            }
            interface DeleteContactPhotoResponse {
                person?: Schema.Person | null | undefined;
            }
            interface DomainMembership {
                inViewerDomain?: boolean | null | undefined;
            }
            interface EmailAddress {
                displayName?: string | null | undefined;
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface Empty {
            }
            interface Event {
                date?: Schema.Date | null | undefined;
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
            }
            interface ExternalId {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface FieldMetadata {
                primary?: boolean | null | undefined;
                source?: Schema.Source | null | undefined;
                sourcePrimary?: boolean | null | undefined;
                verified?: boolean | null | undefined;
            }
            interface FileAs {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Gender {
                addressMeAs?: string | null | undefined;
                formattedValue?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface GetPeopleResponse {
                responses?: Schema.PersonResponse[] | null | undefined;
            }
            interface GroupClientData {
                key?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface ImClient {
                formattedProtocol?: string | null | undefined;
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                protocol?: string | null | undefined;
                type?: string | null | undefined;
                username?: string | null | undefined;
            }
            interface Interest {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface ListConnectionsResponse {
                connections?: Schema.Person[] | null | undefined;
                nextPageToken?: string | null | undefined;
                nextSyncToken?: string | null | undefined;
                totalItems?: number | null | undefined;
                totalPeople?: number | null | undefined;
            }
            interface ListContactGroupsResponse {
                contactGroups?: Schema.ContactGroup[] | null | undefined;
                nextPageToken?: string | null | undefined;
                nextSyncToken?: string | null | undefined;
                totalItems?: number | null | undefined;
            }
            interface ListDirectoryPeopleResponse {
                nextPageToken?: string | null | undefined;
                nextSyncToken?: string | null | undefined;
                people?: Schema.Person[] | null | undefined;
            }
            interface ListOtherContactsResponse {
                nextPageToken?: string | null | undefined;
                nextSyncToken?: string | null | undefined;
                otherContacts?: Schema.Person[] | null | undefined;
                totalSize?: number | null | undefined;
            }
            interface Locale {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Location {
                buildingId?: string | null | undefined;
                current?: boolean | null | undefined;
                deskCode?: string | null | undefined;
                floor?: string | null | undefined;
                floorSection?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface Membership {
                contactGroupMembership?: Schema.ContactGroupMembership | null | undefined;
                domainMembership?: Schema.DomainMembership | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
            }
            interface MiscKeyword {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?:
                    | "TYPE_UNSPECIFIED"
                    | "OUTLOOK_BILLING_INFORMATION"
                    | "OUTLOOK_DIRECTORY_SERVER"
                    | "OUTLOOK_KEYWORD"
                    | "OUTLOOK_MILEAGE"
                    | "OUTLOOK_PRIORITY"
                    | "OUTLOOK_SENSITIVITY"
                    | "OUTLOOK_SUBJECT"
                    | "OUTLOOK_USER"
                    | "HOME"
                    | "WORK"
                    | "OTHER"
                    | null
                    | undefined;
                value?: string | null | undefined;
            }
            interface ModifyContactGroupMembersRequest {
                resourceNamesToAdd?: Array<string> | null | undefined;
                resourceNamesToRemove?: Array<string> | null | undefined;
            }
            interface ModifyContactGroupMembersResponse {
                canNotRemoveLastContactGroupResourceNames?: Array<string> | null | undefined;
                notFoundResourceNames?: Array<string> | null | undefined;
            }
            interface Name {
                displayName?: string | null | undefined;
                displayNameLastFirst?: string | null | undefined;
                familyName?: string | null | undefined;
                givenName?: string | null | undefined;
                honorificPrefix?: string | null | undefined;
                honorificSuffix?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                middleName?: string | null | undefined;
                phoneticFamilyName?: string | null | undefined;
                phoneticFullName?: string | null | undefined;
                phoneticGivenName?: string | null | undefined;
                phoneticHonorificPrefix?: string | null | undefined;
                phoneticHonorificSuffix?: string | null | undefined;
                phoneticMiddleName?: string | null | undefined;
                unstructuredName?: string | null | undefined;
            }
            interface Nickname {
                metadata?: Schema.FieldMetadata | null | undefined;
                type?:
                    | "DEFAULT"
                    | "MAIDEN_NAME"
                    | "INITIALS"
                    | "GPLUS"
                    | "OTHER_NAME"
                    | "ALTERNATE_NAME"
                    | "SHORT_NAME"
                    | null
                    | undefined;
                value?: string | null | undefined;
            }
            interface Occupation {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Organization {
                costCenter?: string | null | undefined;
                current?: boolean | null | undefined;
                department?: string | null | undefined;
                domain?: string | null | undefined;
                endDate?: Schema.Date | null | undefined;
                formattedType?: string | null | undefined;
                fullTimeEquivalentMillipercent?: number | null | undefined;
                jobDescription?: string | null | undefined;
                location?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                name?: string | null | undefined;
                phoneticName?: string | null | undefined;
                startDate?: Schema.Date | null | undefined;
                symbol?: string | null | undefined;
                title?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface Person {
                addresses?: Schema.Address[] | null | undefined;
                ageRange?:
                    | "AGE_RANGE_UNSPECIFIED"
                    | "LESS_THAN_EIGHTEEN"
                    | "EIGHTEEN_TO_TWENTY"
                    | "TWENTY_ONE_OR_OLDER"
                    | null
                    | undefined;
                ageRanges?: Schema.AgeRangeType[] | null | undefined;
                biographies?: Schema.Biography[] | null | undefined;
                birthdays?: Schema.Birthday[] | null | undefined;
                braggingRights?: Schema.BraggingRights[] | null | undefined;
                calendarUrls?: Schema.CalendarUrl[] | null | undefined;
                clientData?: Schema.ClientData[] | null | undefined;
                coverPhotos?: Schema.CoverPhoto[] | null | undefined;
                emailAddresses?: Schema.EmailAddress[] | null | undefined;
                etag?: string | null | undefined;
                events?: Schema.Event[] | null | undefined;
                externalIds?: Schema.ExternalId[] | null | undefined;
                fileAses?: Schema.FileAs[] | null | undefined;
                genders?: Schema.Gender[] | null | undefined;
                imClients?: Schema.ImClient[] | null | undefined;
                interests?: Schema.Interest[] | null | undefined;
                locales?: Schema.Locale[] | null | undefined;
                locations?: Schema.Location[] | null | undefined;
                memberships?: Schema.Membership[] | null | undefined;
                metadata?: Schema.PersonMetadata | null | undefined;
                miscKeywords?: Schema.MiscKeyword[] | null | undefined;
                names?: Schema.Name[] | null | undefined;
                nicknames?: Schema.Nickname[] | null | undefined;
                occupations?: Schema.Occupation[] | null | undefined;
                organizations?: Schema.Organization[] | null | undefined;
                phoneNumbers?: Schema.PhoneNumber[] | null | undefined;
                photos?: Schema.Photo[] | null | undefined;
                relations?: Schema.Relation[] | null | undefined;
                relationshipInterests?: Schema.RelationshipInterest[] | null | undefined;
                relationshipStatuses?: Schema.RelationshipStatus[] | null | undefined;
                residences?: Schema.Residence[] | null | undefined;
                resourceName?: string | null | undefined;
                sipAddresses?: Schema.SipAddress[] | null | undefined;
                skills?: Schema.Skill[] | null | undefined;
                taglines?: Schema.Tagline[] | null | undefined;
                urls?: Schema.Url[] | null | undefined;
                userDefined?: Schema.UserDefined[] | null | undefined;
            }
            interface PersonMetadata {
                deleted?: boolean | null | undefined;
                linkedPeopleResourceNames?: Array<string> | null | undefined;
                objectType?: "OBJECT_TYPE_UNSPECIFIED" | "PERSON" | "PAGE" | null | undefined;
                previousResourceNames?: Array<string> | null | undefined;
                sources?: Schema.Source[] | null | undefined;
            }
            interface PersonResponse {
                httpStatusCode?: number | null | undefined;
                person?: Schema.Person | null | undefined;
                requestedResourceName?: string | null | undefined;
                status?: Schema.Status | null | undefined;
            }
            interface PhoneNumber {
                canonicalForm?: string | null | undefined;
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface Photo {
                default?: boolean | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                url?: string | null | undefined;
            }
            interface ProfileMetadata {
                objectType?: "OBJECT_TYPE_UNSPECIFIED" | "PERSON" | "PAGE" | null | undefined;
                userTypes?:
                    | Array<"USER_TYPE_UNKNOWN" | "GOOGLE_USER" | "GPLUS_USER" | "GOOGLE_APPS_USER">
                    | null
                    | undefined;
            }
            interface Relation {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                person?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface RelationshipInterest {
                formattedValue?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface RelationshipStatus {
                formattedValue?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Residence {
                current?: boolean | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface SearchDirectoryPeopleResponse {
                nextPageToken?: string | null | undefined;
                people?: Schema.Person[] | null | undefined;
                totalSize?: number | null | undefined;
            }
            interface SearchResponse {
                results?: Schema.SearchResult[] | null | undefined;
            }
            interface SearchResult {
                person?: Schema.Person | null | undefined;
            }
            interface SipAddress {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface Skill {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface Source {
                etag?: string | null | undefined;
                id?: string | null | undefined;
                profileMetadata?: Schema.ProfileMetadata | null | undefined;
                type?:
                    | "SOURCE_TYPE_UNSPECIFIED"
                    | "ACCOUNT"
                    | "PROFILE"
                    | "DOMAIN_PROFILE"
                    | "CONTACT"
                    | "OTHER_CONTACT"
                    | "DOMAIN_CONTACT"
                    | null
                    | undefined;
                updateTime?: string | null | undefined;
            }
            interface Status {
                code?: number | null | undefined;
                details?: Array<Record<string, any>> | null | undefined;
                message?: string | null | undefined;
            }
            interface Tagline {
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
            interface UpdateContactGroupRequest {
                contactGroup?: Schema.ContactGroup | null | undefined;
                readGroupFields?: string | null | undefined;
                updateGroupFields?: string | null | undefined;
            }
            interface UpdateContactPhotoRequest {
                personFields?: string | null | undefined;
                photoBytes?: string | null | undefined;
                sources?:
                    | Array<
                        | "READ_SOURCE_TYPE_UNSPECIFIED"
                        | "READ_SOURCE_TYPE_PROFILE"
                        | "READ_SOURCE_TYPE_CONTACT"
                        | "READ_SOURCE_TYPE_DOMAIN_CONTACT"
                        | "READ_SOURCE_TYPE_OTHER_CONTACT"
                    >
                    | null
                    | undefined;
            }
            interface UpdateContactPhotoResponse {
                person?: Schema.Person | null | undefined;
            }
            interface Url {
                formattedType?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                type?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface UserDefined {
                key?: string | null | undefined;
                metadata?: Schema.FieldMetadata | null | undefined;
                value?: string | null | undefined;
            }
        }
    }
    interface People {
        ContactGroups: People.Collection.ContactGroupsCollection;
        OtherContacts: People.Collection.OtherContactsCollection;
        People: People.Collection.PeopleCollection;
        // Create a new instance of Address
        newAddress(): People.Schema.Address;
        // Create a new instance of AgeRangeType
        newAgeRangeType(): People.Schema.AgeRangeType;
        // Create a new instance of BatchCreateContactsRequest
        newBatchCreateContactsRequest(): People.Schema.BatchCreateContactsRequest;
        // Create a new instance of BatchDeleteContactsRequest
        newBatchDeleteContactsRequest(): People.Schema.BatchDeleteContactsRequest;
        // Create a new instance of BatchUpdateContactsRequest
        newBatchUpdateContactsRequest(): People.Schema.BatchUpdateContactsRequest;
        // Create a new instance of Biography
        newBiography(): People.Schema.Biography;
        // Create a new instance of Birthday
        newBirthday(): People.Schema.Birthday;
        // Create a new instance of BraggingRights
        newBraggingRights(): People.Schema.BraggingRights;
        // Create a new instance of CalendarUrl
        newCalendarUrl(): People.Schema.CalendarUrl;
        // Create a new instance of ClientData
        newClientData(): People.Schema.ClientData;
        // Create a new instance of ContactGroup
        newContactGroup(): People.Schema.ContactGroup;
        // Create a new instance of ContactGroupMembership
        newContactGroupMembership(): People.Schema.ContactGroupMembership;
        // Create a new instance of ContactGroupMetadata
        newContactGroupMetadata(): People.Schema.ContactGroupMetadata;
        // Create a new instance of ContactToCreate
        newContactToCreate(): People.Schema.ContactToCreate;
        // Create a new instance of CopyOtherContactToMyContactsGroupRequest
        newCopyOtherContactToMyContactsGroupRequest(): People.Schema.CopyOtherContactToMyContactsGroupRequest;
        // Create a new instance of CoverPhoto
        newCoverPhoto(): People.Schema.CoverPhoto;
        // Create a new instance of CreateContactGroupRequest
        newCreateContactGroupRequest(): People.Schema.CreateContactGroupRequest;
        // Create a new instance of Date
        newDate(): People.Schema.Date;
        // Create a new instance of DomainMembership
        newDomainMembership(): People.Schema.DomainMembership;
        // Create a new instance of EmailAddress
        newEmailAddress(): People.Schema.EmailAddress;
        // Create a new instance of Event
        newEvent(): People.Schema.Event;
        // Create a new instance of ExternalId
        newExternalId(): People.Schema.ExternalId;
        // Create a new instance of FieldMetadata
        newFieldMetadata(): People.Schema.FieldMetadata;
        // Create a new instance of newFileAs
        newFileAs(): People.Schema.FileAs;
        // Create a new instance of Gender
        newGender(): People.Schema.Gender;
        // Create a new instance of GroupClientData
        newGroupClientData(): People.Schema.GroupClientData;
        // Create a new instance of ImClient
        newImClient(): People.Schema.ImClient;
        // Create a new instance of Interest
        newInterest(): People.Schema.Interest;
        // Create a new instance of Locale
        newLocale(): People.Schema.Locale;
        // Create a new instance of Location
        newLocation(): People.Schema.Location;
        // Create a new instance of Membership
        newMembership(): People.Schema.Membership;
        // Create a new instance of MiscKeyword
        newMiscKeyword(): People.Schema.MiscKeyword;
        // Create a new instance of ModifyContactGroupMembersRequest
        newModifyContactGroupMembersRequest(): People.Schema.ModifyContactGroupMembersRequest;
        // Create a new instance of Name
        newName(): People.Schema.Name;
        // Create a new instance of Nickname
        newNickname(): People.Schema.Nickname;
        // Create a new instance of Occupation
        newOccupation(): People.Schema.Occupation;
        // Create a new instance of Organization
        newOrganization(): People.Schema.Organization;
        // Create a new instance of Person
        newPerson(): People.Schema.Person;
        // Create a new instance of PersonMetadata
        newPersonMetadata(): People.Schema.PersonMetadata;
        // Create a new instance of PhoneNumber
        newPhoneNumber(): People.Schema.PhoneNumber;
        // Create a new instance of Photo
        newPhoto(): People.Schema.Photo;
        // Create a new instance of ProfileMetadata
        newProfileMetadata(): People.Schema.ProfileMetadata;
        // Create a new instance of Relation
        newRelation(): People.Schema.Relation;
        // Create a new instance of RelationshipInterest
        newRelationshipInterest(): People.Schema.RelationshipInterest;
        // Create a new instance of RelationshipStatus
        newRelationshipStatus(): People.Schema.RelationshipStatus;
        // Create a new instance of Residence
        newResidence(): People.Schema.Residence;
        // Create a new instance of SipAddress
        newSipAddress(): People.Schema.SipAddress;
        // Create a new instance of Skill
        newSkill(): People.Schema.Skill;
        // Create a new instance of Source
        newSource(): People.Schema.Source;
        // Create a new instance of Tagline
        newTagline(): People.Schema.Tagline;
        // Create a new instance of UpdateContactGroupRequest
        newUpdateContactGroupRequest(): People.Schema.UpdateContactGroupRequest;
        //  Create a new instance of UpdateContactPhotoRequest
        newUpdateContactPhotoRequest(): People.Schema.UpdateContactPhotoRequest;
        // Create a new instance of Url
        newUrl(): People.Schema.Url;
        // Create a new instance of UserDefined
        newUserDefined(): People.Schema.UserDefined;
    }
}

/**
 * The `People` advanced service must be enabled.
 */
declare var People: GoogleAppsScript.People | undefined;
