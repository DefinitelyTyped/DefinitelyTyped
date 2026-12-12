declare namespace GoogleAppsScript {
    namespace Classroom {
        namespace Collection {
            namespace Courses {
                namespace Announcements {
                    interface AddOnAttachmentsCollection {
                        create(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            args?: {
                                addOnToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: {
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.Empty;
                    }
                }
                namespace CourseWork {
                    namespace AddOnAttachments {
                        interface StudentSubmissionsCollection {
                            get(
                                courseId: string,
                                itemId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: {
                                    postId?: string | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                            list(
                                courseId: string,
                                itemId: string,
                                attachmentId: string,
                                args?: {
                                    pageSize?: number | undefined;
                                    pageToken?: string | undefined;
                                },
                            ): Classroom.Schema.ListAddOnAttachmentStudentSubmissionsResponse;
                            patch(
                                $resource: Classroom.Schema.AddOnAttachmentStudentSubmission,
                                courseId: string,
                                itemId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: {
                                    postId?: string | undefined;
                                    updateMask?: string | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                        }
                    }
                    interface AddOnAttachmentsCollection {
                        StudentSubmissions: AddOnAttachments.StudentSubmissionsCollection;
                        create(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            args?: {
                                addOnToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: {
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.Empty;
                    }
                    interface RubricsCollection {
                        create(
                            $resource: Classroom.Schema.Rubric,
                            courseId: string,
                            courseWorkId: string,
                        ): Classroom.Schema.Rubric;
                        get(
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.Rubric;
                        list(
                            courseId: string,
                            courseWorkId: string,
                            args?: {
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                            },
                        ): Classroom.Schema.ListRubricsResponse;
                        patch(
                            $resource: Classroom.Schema.Rubric,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                            args?: {
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.Rubric;
                        remove(
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.Empty;
                    }
                    interface StudentSubmissionsCollection {
                        get(
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.StudentSubmission;
                        list(
                            courseId: string,
                            courseWorkId: string,
                            args?: {
                                late?: "LATE_VALUES_UNSPECIFIED" | "LATE_ONLY" | "NOT_LATE_ONLY" | undefined;
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                                states?:
                                    | Array<
                                        | "SUBMISSION_STATE_UNSPECIFIED"
                                        | "NEW"
                                        | "CREATED"
                                        | "TURNED_IN"
                                        | "RETURNED"
                                        | "RECLAIMED_BY_STUDENT"
                                    >
                                    | undefined;
                                userId?: string | undefined;
                            },
                        ): Classroom.Schema.ListStudentSubmissionsResponse;
                        modifyAttachments(
                            $resource: Classroom.Schema.ModifyAttachmentsRequest,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.StudentSubmission;
                        patch(
                            $resource: Classroom.Schema.StudentSubmission,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                            args?: {
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.StudentSubmission;
                        reclaim(
                            $resource: Classroom.Schema.ReclaimStudentSubmissionRequest,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.Empty;
                        return(
                            $resource: Classroom.Schema.ReturnStudentSubmissionRequest,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.Empty;
                        turnIn(
                            $resource: Classroom.Schema.TurnInStudentSubmissionRequest,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                        ): Classroom.Schema.Empty;
                    }
                }
                namespace CourseWorkMaterials {
                    interface AddOnAttachmentsCollection {
                        create(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            args?: {
                                addOnToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: {
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: {
                                postId?: string | undefined;
                            },
                        ): Classroom.Schema.Empty;
                    }
                }
                namespace Posts {
                    namespace AddOnAttachments {
                        interface StudentSubmissionsCollection {
                            get(
                                courseId: string,
                                postId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: {
                                    itemId?: string | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                            patch(
                                $resource: Classroom.Schema.AddOnAttachmentStudentSubmission,
                                courseId: string,
                                postId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: {
                                    itemId?: string | undefined;
                                    updateMask?: string | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                        }
                    }
                    interface AddOnAttachmentsCollection {
                        StudentSubmissions: AddOnAttachments.StudentSubmissionsCollection;
                        create(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            postId: string,
                            args?: {
                                addOnToken?: string | undefined;
                                itemId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: {
                                itemId?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            postId: string,
                            args?: {
                                itemId?: string | undefined;
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: {
                                itemId?: string | undefined;
                                updateMask?: string | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: {
                                itemId?: string | undefined;
                            },
                        ): Classroom.Schema.Empty;
                    }
                }
                namespace StudentGroups {
                    interface StudentGroupMembersCollection {
                        create(
                            $resource: Classroom.Schema.StudentGroupMember,
                            courseId: string,
                            studentGroupId: string,
                        ): Classroom.Schema.StudentGroupMember;
                        list(
                            courseId: string,
                            studentGroupId: string,
                            args?: {
                                pageSize?: number | undefined;
                                pageToken?: string | undefined;
                            },
                        ): Classroom.Schema.ListStudentGroupMembersResponse;
                        remove(
                            courseId: string,
                            studentGroupId: string,
                            userId: string,
                        ): Classroom.Schema.Empty;
                    }
                }
                interface AliasesCollection {
                    create(
                        $resource: Classroom.Schema.CourseAlias,
                        courseId: string,
                    ): Classroom.Schema.CourseAlias;
                    list(
                        courseId: string,
                        args?: {
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListCourseAliasesResponse;
                    remove(
                        courseId: string,
                        alias: string,
                    ): Classroom.Schema.Empty;
                }
                interface AnnouncementsCollection {
                    AddOnAttachments: Announcements.AddOnAttachmentsCollection;
                    create(
                        $resource: Classroom.Schema.Announcement,
                        courseId: string,
                    ): Classroom.Schema.Announcement;
                    get(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Announcement;
                    getAddOnContext(
                        courseId: string,
                        itemId: string,
                        args?: {
                            addOnToken?: string | undefined;
                            attachmentId?: string | undefined;
                            postId?: string | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: {
                            announcementStates?:
                                | Array<"ANNOUNCEMENT_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | undefined;
                            orderBy?: string | undefined;
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListAnnouncementsResponse;
                    modifyAssignees(
                        $resource: Classroom.Schema.ModifyAnnouncementAssigneesRequest,
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Announcement;
                    patch(
                        $resource: Classroom.Schema.Announcement,
                        courseId: string,
                        id: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.Announcement;
                    remove(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Empty;
                }
                interface CourseWorkCollection {
                    AddOnAttachments: CourseWork.AddOnAttachmentsCollection;
                    Rubrics: CourseWork.RubricsCollection;
                    StudentSubmissions: CourseWork.StudentSubmissionsCollection;
                    create(
                        $resource: Classroom.Schema.CourseWork,
                        courseId: string,
                    ): Classroom.Schema.CourseWork;
                    get(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.CourseWork;
                    getAddOnContext(
                        courseId: string,
                        itemId: string,
                        args?: {
                            addOnToken?: string | undefined;
                            attachmentId?: string | undefined;
                            postId?: string | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: {
                            courseWorkStates?:
                                | Array<"COURSE_WORK_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | undefined;
                            orderBy?: string | undefined;
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListCourseWorkResponse;
                    modifyAssignees(
                        $resource: Classroom.Schema.ModifyCourseWorkAssigneesRequest,
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.CourseWork;
                    patch(
                        $resource: Classroom.Schema.CourseWork,
                        courseId: string,
                        id: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.CourseWork;
                    remove(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Empty;
                    updateRubric(
                        $resource: Classroom.Schema.Rubric,
                        courseId: string,
                        courseWorkId: string,
                        args?: {
                            id?: string | undefined;
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.Rubric;
                }
                interface CourseWorkMaterialsCollection {
                    AddOnAttachments: CourseWorkMaterials.AddOnAttachmentsCollection;
                    create(
                        $resource: Classroom.Schema.CourseWorkMaterial,
                        courseId: string,
                    ): Classroom.Schema.CourseWorkMaterial;
                    get(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.CourseWorkMaterial;
                    getAddOnContext(
                        courseId: string,
                        itemId: string,
                        args?: {
                            addOnToken?: string | undefined;
                            attachmentId?: string | undefined;
                            postId?: string | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: {
                            courseWorkMaterialStates?:
                                | Array<"COURSEWORK_MATERIAL_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | undefined;
                            materialDriveId?: string | undefined;
                            materialLink?: string | undefined;
                            orderBy?: string | undefined;
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListCourseWorkMaterialResponse;
                    patch(
                        $resource: Classroom.Schema.CourseWorkMaterial,
                        courseId: string,
                        id: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.CourseWorkMaterial;
                    remove(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Empty;
                }
                interface PostsCollection {
                    AddOnAttachments: Posts.AddOnAttachmentsCollection;
                    getAddOnContext(
                        courseId: string,
                        postId: string,
                        args?: {
                            addOnToken?: string | undefined;
                            attachmentId?: string | undefined;
                            itemId?: string | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                }
                interface StudentGroupsCollection {
                    StudentGroupMembers: StudentGroups.StudentGroupMembersCollection;
                    create(
                        $resource: Classroom.Schema.StudentGroup,
                        courseId: string,
                    ): Classroom.Schema.StudentGroup;
                    list(
                        courseId: string,
                        args?: {
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListStudentGroupsResponse;
                    patch(
                        $resource: Classroom.Schema.StudentGroup,
                        courseId: string,
                        id: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.StudentGroup;
                    remove(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Empty;
                }
                interface StudentsCollection {
                    create(
                        $resource: Classroom.Schema.Student,
                        courseId: string,
                        args?: {
                            enrollmentCode?: string | undefined;
                        },
                    ): Classroom.Schema.Student;
                    get(
                        courseId: string,
                        userId: string,
                    ): Classroom.Schema.Student;
                    list(
                        courseId: string,
                        args?: {
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListStudentsResponse;
                    remove(
                        courseId: string,
                        userId: string,
                    ): Classroom.Schema.Empty;
                }
                interface TeachersCollection {
                    create(
                        $resource: Classroom.Schema.Teacher,
                        courseId: string,
                    ): Classroom.Schema.Teacher;
                    get(
                        courseId: string,
                        userId: string,
                    ): Classroom.Schema.Teacher;
                    list(
                        courseId: string,
                        args?: {
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListTeachersResponse;
                    remove(
                        courseId: string,
                        userId: string,
                    ): Classroom.Schema.Empty;
                }
                interface TopicsCollection {
                    create(
                        $resource: Classroom.Schema.Topic,
                        courseId: string,
                    ): Classroom.Schema.Topic;
                    get(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Topic;
                    list(
                        courseId: string,
                        args?: {
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListTopicResponse;
                    patch(
                        $resource: Classroom.Schema.Topic,
                        courseId: string,
                        id: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.Topic;
                    remove(
                        courseId: string,
                        id: string,
                    ): Classroom.Schema.Empty;
                }
            }
            namespace UserProfiles {
                interface GuardianInvitationsCollection {
                    create(
                        $resource: Classroom.Schema.GuardianInvitation,
                        studentId: string,
                    ): Classroom.Schema.GuardianInvitation;
                    get(
                        studentId: string,
                        invitationId: string,
                    ): Classroom.Schema.GuardianInvitation;
                    list(
                        studentId: string,
                        args?: {
                            invitedEmailAddress?: string | undefined;
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                            states?:
                                | Array<"GUARDIAN_INVITATION_STATE_UNSPECIFIED" | "PENDING" | "COMPLETE">
                                | undefined;
                        },
                    ): Classroom.Schema.ListGuardianInvitationsResponse;
                    patch(
                        $resource: Classroom.Schema.GuardianInvitation,
                        studentId: string,
                        invitationId: string,
                        args?: {
                            updateMask?: string | undefined;
                        },
                    ): Classroom.Schema.GuardianInvitation;
                }
                interface GuardiansCollection {
                    get(
                        studentId: string,
                        guardianId: string,
                    ): Classroom.Schema.Guardian;
                    list(
                        studentId: string,
                        args?: {
                            invitedEmailAddress?: string | undefined;
                            pageSize?: number | undefined;
                            pageToken?: string | undefined;
                        },
                    ): Classroom.Schema.ListGuardiansResponse;
                    remove(
                        studentId: string,
                        guardianId: string,
                    ): Classroom.Schema.Empty;
                }
            }
            interface CoursesCollection {
                Aliases: Courses.AliasesCollection;
                Announcements: Courses.AnnouncementsCollection;
                CourseWork: Courses.CourseWorkCollection;
                CourseWorkMaterials: Courses.CourseWorkMaterialsCollection;
                Posts: Courses.PostsCollection;
                StudentGroups: Courses.StudentGroupsCollection;
                Students: Courses.StudentsCollection;
                Teachers: Courses.TeachersCollection;
                Topics: Courses.TopicsCollection;
                create(
                    $resource: Classroom.Schema.Course,
                ): Classroom.Schema.Course;
                get(
                    id: string,
                ): Classroom.Schema.Course;
                getGradingPeriodSettings(
                    courseId: string,
                ): Classroom.Schema.GradingPeriodSettings;
                list(
                    args?: {
                        courseStates?:
                            | Array<
                                | "COURSE_STATE_UNSPECIFIED"
                                | "ACTIVE"
                                | "ARCHIVED"
                                | "PROVISIONED"
                                | "DECLINED"
                                | "SUSPENDED"
                            >
                            | undefined;
                        pageSize?: number | undefined;
                        pageToken?: string | undefined;
                        studentId?: string | undefined;
                        teacherId?: string | undefined;
                    },
                ): Classroom.Schema.ListCoursesResponse;
                patch(
                    $resource: Classroom.Schema.Course,
                    id: string,
                    args?: {
                        updateMask?: string | undefined;
                    },
                ): Classroom.Schema.Course;
                remove(
                    id: string,
                ): Classroom.Schema.Empty;
                update(
                    $resource: Classroom.Schema.Course,
                    id: string,
                ): Classroom.Schema.Course;
                updateGradingPeriodSettings(
                    $resource: Classroom.Schema.GradingPeriodSettings,
                    courseId: string,
                    args?: {
                        updateMask?: string | undefined;
                    },
                ): Classroom.Schema.GradingPeriodSettings;
            }
            interface InvitationsCollection {
                accept(
                    id: string,
                ): Classroom.Schema.Empty;
                create(
                    $resource: Classroom.Schema.Invitation,
                ): Classroom.Schema.Invitation;
                get(
                    id: string,
                ): Classroom.Schema.Invitation;
                list(
                    args?: {
                        courseId?: string | undefined;
                        pageSize?: number | undefined;
                        pageToken?: string | undefined;
                        userId?: string | undefined;
                    },
                ): Classroom.Schema.ListInvitationsResponse;
                remove(
                    id: string,
                ): Classroom.Schema.Empty;
            }
            interface RegistrationsCollection {
                create(
                    $resource: Classroom.Schema.Registration,
                ): Classroom.Schema.Registration;
                remove(
                    registrationId: string,
                ): Classroom.Schema.Empty;
            }
            interface UserProfilesCollection {
                GuardianInvitations: UserProfiles.GuardianInvitationsCollection;
                Guardians: UserProfiles.GuardiansCollection;
                get(
                    userId: string,
                ): Classroom.Schema.UserProfile;
            }
        }
        namespace Schema {
            interface AddOnAttachment {
                copyHistory?: Classroom.Schema.CopyHistory[] | undefined;
                courseId?: string | undefined;
                dueDate?: Classroom.Schema.Date | undefined;
                dueTime?: Classroom.Schema.TimeOfDay | undefined;
                gradeSyncEnabled?: boolean | undefined;
                id?: string | undefined;
                itemId?: string | undefined;
                maxPoints?: number | undefined;
                postId?: string | undefined;
                studentViewUri?: Classroom.Schema.EmbedUri | undefined;
                studentWorkReviewUri?: Classroom.Schema.EmbedUri | undefined;
                teacherViewUri?: Classroom.Schema.EmbedUri | undefined;
                title?: string | undefined;
            }
            interface AddOnAttachmentStudentSubmission {
                courseWorkSubmissionId?: string | undefined;
                id?: string | undefined;
                pointsEarned?: number | undefined;
                postSubmissionState?:
                    | "SUBMISSION_STATE_UNSPECIFIED"
                    | "NEW"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | undefined;
                userId?: string | undefined;
            }
            interface AddOnContext {
                courseId?: string | undefined;
                itemId?: string | undefined;
                postId?: string | undefined;
                studentContext?: Classroom.Schema.StudentContext | undefined;
                supportsStudentWork?: boolean | undefined;
                teacherContext?: Classroom.Schema.TeacherContext | undefined;
            }
            interface Announcement {
                alternateLink?: string | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | undefined;
                courseId?: string | undefined;
                creationTime?: string | undefined;
                creatorUserId?: string | undefined;
                id?: string | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | undefined;
                materials?: Classroom.Schema.Material[] | undefined;
                scheduledTime?: string | undefined;
                state?: "ANNOUNCEMENT_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | undefined;
                text?: string | undefined;
                updateTime?: string | undefined;
            }
            interface Assignment {
                studentWorkFolder?: Classroom.Schema.DriveFolder | undefined;
            }
            interface AssignmentSubmission {
                attachments?: Classroom.Schema.Attachment[] | undefined;
            }
            interface Attachment {
                driveFile?: Classroom.Schema.DriveFile | undefined;
                form?: Classroom.Schema.Form | undefined;
                link?: Classroom.Schema.Link | undefined;
                youTubeVideo?: Classroom.Schema.YouTubeVideo | undefined;
            }
            interface CloudPubsubTopic {
                topicName?: string | undefined;
            }
            interface CopyHistory {
                attachmentId?: string | undefined;
                courseId?: string | undefined;
                itemId?: string | undefined;
                postId?: string | undefined;
            }
            interface Course {
                alternateLink?: string | undefined;
                calendarId?: string | undefined;
                courseGroupEmail?: string | undefined;
                courseMaterialSets?: Classroom.Schema.CourseMaterialSet[] | undefined;
                courseState?:
                    | "COURSE_STATE_UNSPECIFIED"
                    | "ACTIVE"
                    | "ARCHIVED"
                    | "PROVISIONED"
                    | "DECLINED"
                    | "SUSPENDED"
                    | undefined;
                creationTime?: string | undefined;
                description?: string | undefined;
                descriptionHeading?: string | undefined;
                enrollmentCode?: string | undefined;
                gradebookSettings?: Classroom.Schema.GradebookSettings | undefined;
                guardiansEnabled?: boolean | undefined;
                id?: string | undefined;
                levels?: string | undefined;
                name?: string | undefined;
                ownerId?: string | undefined;
                room?: string | undefined;
                section?: string | undefined;
                subject?: string | undefined;
                teacherFolder?: Classroom.Schema.DriveFolder | undefined;
                teacherGroupEmail?: string | undefined;
                updateTime?: string | undefined;
            }
            interface CourseAlias {
                alias?: string | undefined;
            }
            interface CourseMaterial {
                driveFile?: Classroom.Schema.DriveFile | undefined;
                form?: Classroom.Schema.Form | undefined;
                link?: Classroom.Schema.Link | undefined;
                youTubeVideo?: Classroom.Schema.YouTubeVideo | undefined;
            }
            interface CourseMaterialSet {
                materials?: Classroom.Schema.CourseMaterial[] | undefined;
                title?: string | undefined;
            }
            interface CourseRosterChangesInfo {
                courseId?: string | undefined;
            }
            interface CourseWork {
                alternateLink?: string | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | undefined;
                assignment?: Classroom.Schema.Assignment | undefined;
                associatedWithDeveloper?: boolean | undefined;
                courseId?: string | undefined;
                creationTime?: string | undefined;
                creatorUserId?: string | undefined;
                description?: string | undefined;
                dueDate?: Classroom.Schema.Date | undefined;
                dueTime?: Classroom.Schema.TimeOfDay | undefined;
                gradeCategory?: Classroom.Schema.GradeCategory | undefined;
                gradingPeriodId?: string | undefined;
                id?: string | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | undefined;
                materials?: Classroom.Schema.Material[] | undefined;
                maxPoints?: number | undefined;
                multipleChoiceQuestion?: Classroom.Schema.MultipleChoiceQuestion | undefined;
                scheduledTime?: string | undefined;
                state?: "COURSE_WORK_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | undefined;
                submissionModificationMode?:
                    | "SUBMISSION_MODIFICATION_MODE_UNSPECIFIED"
                    | "MODIFIABLE_UNTIL_TURNED_IN"
                    | "MODIFIABLE"
                    | undefined;
                title?: string | undefined;
                topicId?: string | undefined;
                updateTime?: string | undefined;
                workType?:
                    | "COURSE_WORK_TYPE_UNSPECIFIED"
                    | "ASSIGNMENT"
                    | "SHORT_ANSWER_QUESTION"
                    | "MULTIPLE_CHOICE_QUESTION"
                    | undefined;
            }
            interface CourseWorkChangesInfo {
                courseId?: string | undefined;
            }
            interface CourseWorkMaterial {
                alternateLink?: string | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | undefined;
                courseId?: string | undefined;
                creationTime?: string | undefined;
                creatorUserId?: string | undefined;
                description?: string | undefined;
                id?: string | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | undefined;
                materials?: Classroom.Schema.Material[] | undefined;
                scheduledTime?: string | undefined;
                state?: "COURSEWORK_MATERIAL_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | undefined;
                title?: string | undefined;
                topicId?: string | undefined;
                updateTime?: string | undefined;
            }
            interface Criterion {
                description?: string | undefined;
                id?: string | undefined;
                levels?: Classroom.Schema.Level[] | undefined;
                title?: string | undefined;
            }
            interface Date {
                day?: number | undefined;
                month?: number | undefined;
                year?: number | undefined;
            }
            interface DriveFile {
                alternateLink?: string | undefined;
                id?: string | undefined;
                thumbnailUrl?: string | undefined;
                title?: string | undefined;
            }
            interface DriveFolder {
                alternateLink?: string | undefined;
                id?: string | undefined;
                title?: string | undefined;
            }
            interface EmbedUri {
                uri?: string | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface Empty {
            }
            interface Feed {
                courseRosterChangesInfo?: Classroom.Schema.CourseRosterChangesInfo | undefined;
                courseWorkChangesInfo?: Classroom.Schema.CourseWorkChangesInfo | undefined;
                feedType?:
                    | "FEED_TYPE_UNSPECIFIED"
                    | "DOMAIN_ROSTER_CHANGES"
                    | "COURSE_ROSTER_CHANGES"
                    | "COURSE_WORK_CHANGES"
                    | undefined;
            }
            interface Form {
                formUrl?: string | undefined;
                responseUrl?: string | undefined;
                thumbnailUrl?: string | undefined;
                title?: string | undefined;
            }
            interface GeminiGem {
                id?: string | undefined;
                title?: string | undefined;
                url?: string | undefined;
            }
            interface GlobalPermission {
                permission?: "PERMISSION_UNSPECIFIED" | "CREATE_COURSE" | undefined;
            }
            interface GradebookSettings {
                calculationType?: "CALCULATION_TYPE_UNSPECIFIED" | "TOTAL_POINTS" | "WEIGHTED_CATEGORIES" | undefined;
                displaySetting?:
                    | "DISPLAY_SETTING_UNSPECIFIED"
                    | "SHOW_OVERALL_GRADE"
                    | "HIDE_OVERALL_GRADE"
                    | "SHOW_TEACHERS_ONLY"
                    | undefined;
                gradeCategories?: Classroom.Schema.GradeCategory[] | undefined;
            }
            interface GradeCategory {
                defaultGradeDenominator?: number | undefined;
                id?: string | undefined;
                name?: string | undefined;
                weight?: number | undefined;
            }
            interface GradeHistory {
                actorUserId?: string | undefined;
                gradeChangeType?:
                    | "UNKNOWN_GRADE_CHANGE_TYPE"
                    | "DRAFT_GRADE_POINTS_EARNED_CHANGE"
                    | "ASSIGNED_GRADE_POINTS_EARNED_CHANGE"
                    | "MAX_POINTS_CHANGE"
                    | undefined;
                gradeTimestamp?: string | undefined;
                maxPoints?: number | undefined;
                pointsEarned?: number | undefined;
            }
            interface GradingPeriod {
                endDate?: Classroom.Schema.Date | undefined;
                id?: string | undefined;
                startDate?: Classroom.Schema.Date | undefined;
                title?: string | undefined;
            }
            interface GradingPeriodSettings {
                applyToExistingCoursework?: boolean | undefined;
                gradingPeriods?: Classroom.Schema.GradingPeriod[] | undefined;
            }
            interface Guardian {
                guardianId?: string | undefined;
                guardianProfile?: Classroom.Schema.UserProfile | undefined;
                invitedEmailAddress?: string | undefined;
                studentId?: string | undefined;
            }
            interface GuardianInvitation {
                creationTime?: string | undefined;
                invitationId?: string | undefined;
                invitedEmailAddress?: string | undefined;
                state?: "GUARDIAN_INVITATION_STATE_UNSPECIFIED" | "PENDING" | "COMPLETE" | undefined;
                studentId?: string | undefined;
            }
            interface IndividualStudentsOptions {
                studentIds?: Array<string> | undefined;
            }
            interface Invitation {
                courseId?: string | undefined;
                id?: string | undefined;
                role?: "COURSE_ROLE_UNSPECIFIED" | "STUDENT" | "TEACHER" | "OWNER" | undefined;
                userId?: string | undefined;
            }
            interface Level {
                description?: string | undefined;
                id?: string | undefined;
                points?: number | undefined;
                title?: string | undefined;
            }
            interface Link {
                thumbnailUrl?: string | undefined;
                title?: string | undefined;
                url?: string | undefined;
            }
            interface ListAddOnAttachmentsResponse {
                addOnAttachments?: Classroom.Schema.AddOnAttachment[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListAddOnAttachmentStudentSubmissionsResponse {
                addOnAttachmentStudentSubmissions?:
                    | Classroom.Schema.AddOnAttachmentStudentSubmission[]
                    | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListAnnouncementsResponse {
                announcements?: Classroom.Schema.Announcement[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListCourseAliasesResponse {
                aliases?: Classroom.Schema.CourseAlias[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListCoursesResponse {
                courses?: Classroom.Schema.Course[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListCourseWorkMaterialResponse {
                courseWorkMaterial?: Classroom.Schema.CourseWorkMaterial[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListCourseWorkResponse {
                courseWork?: Classroom.Schema.CourseWork[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListGuardianInvitationsResponse {
                guardianInvitations?: Classroom.Schema.GuardianInvitation[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListGuardiansResponse {
                guardians?: Classroom.Schema.Guardian[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListInvitationsResponse {
                invitations?: Classroom.Schema.Invitation[] | undefined;
                nextPageToken?: string | undefined;
            }
            interface ListRubricsResponse {
                nextPageToken?: string | undefined;
                rubrics?: Classroom.Schema.Rubric[] | undefined;
            }
            interface ListStudentGroupMembersResponse {
                nextPageToken?: string | undefined;
                studentGroupMembers?: Classroom.Schema.StudentGroupMember[] | undefined;
            }
            interface ListStudentGroupsResponse {
                nextPageToken?: string | undefined;
                studentGroups?: Classroom.Schema.StudentGroup[] | undefined;
            }
            interface ListStudentsResponse {
                nextPageToken?: string | undefined;
                students?: Classroom.Schema.Student[] | undefined;
            }
            interface ListStudentSubmissionsResponse {
                nextPageToken?: string | undefined;
                studentSubmissions?: Classroom.Schema.StudentSubmission[] | undefined;
            }
            interface ListTeachersResponse {
                nextPageToken?: string | undefined;
                teachers?: Classroom.Schema.Teacher[] | undefined;
            }
            interface ListTopicResponse {
                nextPageToken?: string | undefined;
                topic?: Classroom.Schema.Topic[] | undefined;
            }
            interface Material {
                driveFile?: Classroom.Schema.SharedDriveFile | undefined;
                form?: Classroom.Schema.Form | undefined;
                gem?: Classroom.Schema.GeminiGem | undefined;
                link?: Classroom.Schema.Link | undefined;
                notebook?: Classroom.Schema.NotebookLmNotebook | undefined;
                youtubeVideo?: Classroom.Schema.YouTubeVideo | undefined;
            }
            interface ModifyAnnouncementAssigneesRequest {
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | undefined;
                modifyIndividualStudentsOptions?:
                    | Classroom.Schema.ModifyIndividualStudentsOptions
                    | undefined;
            }
            interface ModifyAttachmentsRequest {
                addAttachments?: Classroom.Schema.Attachment[] | undefined;
            }
            interface ModifyCourseWorkAssigneesRequest {
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | undefined;
                modifyIndividualStudentsOptions?:
                    | Classroom.Schema.ModifyIndividualStudentsOptions
                    | undefined;
            }
            interface ModifyIndividualStudentsOptions {
                addStudentIds?: Array<string> | undefined;
                removeStudentIds?: Array<string> | undefined;
            }
            interface MultipleChoiceQuestion {
                choices?: Array<string> | undefined;
            }
            interface MultipleChoiceSubmission {
                answer?: string | undefined;
            }
            interface Name {
                familyName?: string | undefined;
                fullName?: string | undefined;
                givenName?: string | undefined;
            }
            interface NotebookLmNotebook {
                id?: string | undefined;
                title?: string | undefined;
                url?: string | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ReclaimStudentSubmissionRequest {
            }
            interface Registration {
                cloudPubsubTopic?: Classroom.Schema.CloudPubsubTopic | undefined;
                expiryTime?: string | undefined;
                feed?: Classroom.Schema.Feed | undefined;
                registrationId?: string | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ReturnStudentSubmissionRequest {
            }
            interface Rubric {
                courseId?: string | undefined;
                courseWorkId?: string | undefined;
                creationTime?: string | undefined;
                criteria?: Classroom.Schema.Criterion[] | undefined;
                id?: string | undefined;
                sourceSpreadsheetId?: string | undefined;
                updateTime?: string | undefined;
            }
            interface RubricGrade {
                criterionId?: string | undefined;
                levelId?: string | undefined;
                points?: number | undefined;
            }
            interface SharedDriveFile {
                driveFile?: Classroom.Schema.DriveFile | undefined;
                shareMode?: "UNKNOWN_SHARE_MODE" | "VIEW" | "EDIT" | "STUDENT_COPY" | undefined;
            }
            interface ShortAnswerSubmission {
                answer?: string | undefined;
            }
            interface StateHistory {
                actorUserId?: string | undefined;
                state?:
                    | "STATE_UNSPECIFIED"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | "STUDENT_EDITED_AFTER_TURN_IN"
                    | undefined;
                stateTimestamp?: string | undefined;
            }
            interface Student {
                courseId?: string | undefined;
                profile?: Classroom.Schema.UserProfile | undefined;
                studentWorkFolder?: Classroom.Schema.DriveFolder | undefined;
                userId?: string | undefined;
            }
            interface StudentContext {
                submissionId?: string | undefined;
            }
            interface StudentGroup {
                courseId?: string | undefined;
                id?: string | undefined;
                title?: string | undefined;
            }
            interface StudentGroupMember {
                courseId?: string | undefined;
                studentGroupId?: string | undefined;
                userId?: string | undefined;
            }
            interface StudentSubmission {
                alternateLink?: string | undefined;
                assignedGrade?: number | undefined;
                assignedRubricGrades?: Record<string, Classroom.Schema.RubricGrade> | undefined;
                assignmentSubmission?: Classroom.Schema.AssignmentSubmission | undefined;
                associatedWithDeveloper?: boolean | undefined;
                courseId?: string | undefined;
                courseWorkId?: string | undefined;
                courseWorkType?:
                    | "COURSE_WORK_TYPE_UNSPECIFIED"
                    | "ASSIGNMENT"
                    | "SHORT_ANSWER_QUESTION"
                    | "MULTIPLE_CHOICE_QUESTION"
                    | undefined;
                creationTime?: string | undefined;
                draftGrade?: number | undefined;
                draftRubricGrades?: Record<string, Classroom.Schema.RubricGrade> | undefined;
                id?: string | undefined;
                late?: boolean | undefined;
                multipleChoiceSubmission?: Classroom.Schema.MultipleChoiceSubmission | undefined;
                shortAnswerSubmission?: Classroom.Schema.ShortAnswerSubmission | undefined;
                state?:
                    | "SUBMISSION_STATE_UNSPECIFIED"
                    | "NEW"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | undefined;
                submissionHistory?: Classroom.Schema.SubmissionHistory[] | undefined;
                updateTime?: string | undefined;
                userId?: string | undefined;
            }
            interface SubmissionHistory {
                gradeHistory?: Classroom.Schema.GradeHistory | undefined;
                stateHistory?: Classroom.Schema.StateHistory | undefined;
            }
            interface Teacher {
                courseId?: string | undefined;
                profile?: Classroom.Schema.UserProfile | undefined;
                userId?: string | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface TeacherContext {
            }
            interface TimeOfDay {
                hours?: number | undefined;
                minutes?: number | undefined;
                nanos?: number | undefined;
                seconds?: number | undefined;
            }
            interface Topic {
                courseId?: string | undefined;
                name?: string | undefined;
                topicId?: string | undefined;
                updateTime?: string | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface TurnInStudentSubmissionRequest {
            }
            interface UserProfile {
                emailAddress?: string | undefined;
                id?: string | undefined;
                name?: Classroom.Schema.Name | undefined;
                permissions?: Classroom.Schema.GlobalPermission[] | undefined;
                photoUrl?: string | undefined;
                verifiedTeacher?: boolean | undefined;
            }
            interface YouTubeVideo {
                alternateLink?: string | undefined;
                id?: string | undefined;
                thumbnailUrl?: string | undefined;
                title?: string | undefined;
            }
        }
    }
    interface Classroom {
        Courses: Classroom.Collection.CoursesCollection;
        Invitations: Classroom.Collection.InvitationsCollection;
        Registrations: Classroom.Collection.RegistrationsCollection;
        UserProfiles: Classroom.Collection.UserProfilesCollection;
        // Create a new instance of AddOnAttachment
        newAddOnAttachment(): Classroom.Schema.AddOnAttachment;
        // Create a new instance of AddOnAttachmentStudentSubmission
        newAddOnAttachmentStudentSubmission(): Classroom.Schema.AddOnAttachmentStudentSubmission;
        // Create a new instance of Announcement
        newAnnouncement(): Classroom.Schema.Announcement;
        // Create a new instance of Assignment
        newAssignment(): Classroom.Schema.Assignment;
        // Create a new instance of AssignmentSubmission
        newAssignmentSubmission(): Classroom.Schema.AssignmentSubmission;
        // Create a new instance of Attachment
        newAttachment(): Classroom.Schema.Attachment;
        // Create a new instance of CloudPubsubTopic
        newCloudPubsubTopic(): Classroom.Schema.CloudPubsubTopic;
        // Create a new instance of CopyHistory
        newCopyHistory(): Classroom.Schema.CopyHistory;
        // Create a new instance of Course
        newCourse(): Classroom.Schema.Course;
        // Create a new instance of CourseAlias
        newCourseAlias(): Classroom.Schema.CourseAlias;
        // Create a new instance of CourseMaterial
        newCourseMaterial(): Classroom.Schema.CourseMaterial;
        // Create a new instance of CourseMaterialSet
        newCourseMaterialSet(): Classroom.Schema.CourseMaterialSet;
        // Create a new instance of CourseRosterChangesInfo
        newCourseRosterChangesInfo(): Classroom.Schema.CourseRosterChangesInfo;
        // Create a new instance of CourseWork
        newCourseWork(): Classroom.Schema.CourseWork;
        // Create a new instance of CourseWorkChangesInfo
        newCourseWorkChangesInfo(): Classroom.Schema.CourseWorkChangesInfo;
        // Create a new instance of CourseWorkMaterial
        newCourseWorkMaterial(): Classroom.Schema.CourseWorkMaterial;
        // Create a new instance of Criterion
        newCriterion(): Classroom.Schema.Criterion;
        // Create a new instance of Date
        newDate(): Classroom.Schema.Date;
        // Create a new instance of DriveFile
        newDriveFile(): Classroom.Schema.DriveFile;
        // Create a new instance of DriveFolder
        newDriveFolder(): Classroom.Schema.DriveFolder;
        // Create a new instance of EmbedUri
        newEmbedUri(): Classroom.Schema.EmbedUri;
        // Create a new instance of Feed
        newFeed(): Classroom.Schema.Feed;
        // Create a new instance of Form
        newForm(): Classroom.Schema.Form;
        // Create a new instance of GeminiGem
        newGeminiGem(): Classroom.Schema.GeminiGem;
        // Create a new instance of GlobalPermission
        newGlobalPermission(): Classroom.Schema.GlobalPermission;
        // Create a new instance of GradeCategory
        newGradeCategory(): Classroom.Schema.GradeCategory;
        // Create a new instance of GradeHistory
        newGradeHistory(): Classroom.Schema.GradeHistory;
        // Create a new instance of GradebookSettings
        newGradebookSettings(): Classroom.Schema.GradebookSettings;
        // Create a new instance of GradingPeriod
        newGradingPeriod(): Classroom.Schema.GradingPeriod;
        // Create a new instance of GradingPeriodSettings
        newGradingPeriodSettings(): Classroom.Schema.GradingPeriodSettings;
        // Create a new instance of GuardianInvitation
        newGuardianInvitation(): Classroom.Schema.GuardianInvitation;
        // Create a new instance of IndividualStudentsOptions
        newIndividualStudentsOptions(): Classroom.Schema.IndividualStudentsOptions;
        // Create a new instance of Invitation
        newInvitation(): Classroom.Schema.Invitation;
        // Create a new instance of Level
        newLevel(): Classroom.Schema.Level;
        // Create a new instance of Link
        newLink(): Classroom.Schema.Link;
        // Create a new instance of Material
        newMaterial(): Classroom.Schema.Material;
        // Create a new instance of ModifyAnnouncementAssigneesRequest
        newModifyAnnouncementAssigneesRequest(): Classroom.Schema.ModifyAnnouncementAssigneesRequest;
        // Create a new instance of ModifyAttachmentsRequest
        newModifyAttachmentsRequest(): Classroom.Schema.ModifyAttachmentsRequest;
        // Create a new instance of ModifyCourseWorkAssigneesRequest
        newModifyCourseWorkAssigneesRequest(): Classroom.Schema.ModifyCourseWorkAssigneesRequest;
        // Create a new instance of ModifyIndividualStudentsOptions
        newModifyIndividualStudentsOptions(): Classroom.Schema.ModifyIndividualStudentsOptions;
        // Create a new instance of MultipleChoiceQuestion
        newMultipleChoiceQuestion(): Classroom.Schema.MultipleChoiceQuestion;
        // Create a new instance of MultipleChoiceSubmission
        newMultipleChoiceSubmission(): Classroom.Schema.MultipleChoiceSubmission;
        // Create a new instance of Name
        newName(): Classroom.Schema.Name;
        // Create a new instance of NotebookLmNotebook
        newNotebookLmNotebook(): Classroom.Schema.NotebookLmNotebook;
        // Create a new instance of ReclaimStudentSubmissionRequest
        newReclaimStudentSubmissionRequest(): Classroom.Schema.ReclaimStudentSubmissionRequest;
        // Create a new instance of Registration
        newRegistration(): Classroom.Schema.Registration;
        // Create a new instance of ReturnStudentSubmissionRequest
        newReturnStudentSubmissionRequest(): Classroom.Schema.ReturnStudentSubmissionRequest;
        // Create a new instance of Rubric
        newRubric(): Classroom.Schema.Rubric;
        // Create a new instance of SharedDriveFile
        newSharedDriveFile(): Classroom.Schema.SharedDriveFile;
        // Create a new instance of ShortAnswerSubmission
        newShortAnswerSubmission(): Classroom.Schema.ShortAnswerSubmission;
        // Create a new instance of StateHistory
        newStateHistory(): Classroom.Schema.StateHistory;
        // Create a new instance of Student
        newStudent(): Classroom.Schema.Student;
        // Create a new instance of StudentGroup
        newStudentGroup(): Classroom.Schema.StudentGroup;
        // Create a new instance of StudentGroupMember
        newStudentGroupMember(): Classroom.Schema.StudentGroupMember;
        // Create a new instance of StudentSubmission
        newStudentSubmission(): Classroom.Schema.StudentSubmission;
        // Create a new instance of SubmissionHistory
        newSubmissionHistory(): Classroom.Schema.SubmissionHistory;
        // Create a new instance of Teacher
        newTeacher(): Classroom.Schema.Teacher;
        // Create a new instance of TimeOfDay
        newTimeOfDay(): Classroom.Schema.TimeOfDay;
        // Create a new instance of Topic
        newTopic(): Classroom.Schema.Topic;
        // Create a new instance of TurnInStudentSubmissionRequest
        newTurnInStudentSubmissionRequest(): Classroom.Schema.TurnInStudentSubmissionRequest;
        // Create a new instance of UserProfile
        newUserProfile(): Classroom.Schema.UserProfile;
        // Create a new instance of YouTubeVideo
        newYouTubeVideo(): Classroom.Schema.YouTubeVideo;
    }
}

/**
 * The `Classroom` advanced service must be enabled.
 */
declare var Classroom: GoogleAppsScript.Classroom | undefined;
