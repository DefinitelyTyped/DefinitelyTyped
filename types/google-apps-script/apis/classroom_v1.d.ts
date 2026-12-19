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
                            args?: GoogleAppsScript.StandardParameters & {
                                addOnToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                                updateMask?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    postId?: string | null | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                            list(
                                courseId: string,
                                itemId: string,
                                attachmentId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    pageSize?: number | null | undefined;
                                    pageToken?: string | null | undefined;
                                },
                            ): Classroom.Schema.ListAddOnAttachmentStudentSubmissionsResponse;
                            patch(
                                $resource: Classroom.Schema.AddOnAttachmentStudentSubmission,
                                courseId: string,
                                itemId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    postId?: string | null | undefined;
                                    updateMask?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                addOnToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                                updateMask?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                            },
                        ): Classroom.Schema.ListRubricsResponse;
                        patch(
                            $resource: Classroom.Schema.Rubric,
                            courseId: string,
                            courseWorkId: string,
                            id: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                updateMask?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                late?: "LATE_VALUES_UNSPECIFIED" | "LATE_ONLY" | "NOT_LATE_ONLY" | null | undefined;
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                                states?:
                                    | Array<
                                        | "SUBMISSION_STATE_UNSPECIFIED"
                                        | "NEW"
                                        | "CREATED"
                                        | "TURNED_IN"
                                        | "RETURNED"
                                        | "RECLAIMED_BY_STUDENT"
                                    >
                                    | null
                                    | undefined;
                                userId?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                updateMask?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                addOnToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            itemId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                                postId?: string | null | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
                                updateMask?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            itemId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                postId?: string | null | undefined;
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
                                args?: GoogleAppsScript.StandardParameters & {
                                    itemId?: string | null | undefined;
                                },
                            ): Classroom.Schema.AddOnAttachmentStudentSubmission;
                            patch(
                                $resource: Classroom.Schema.AddOnAttachmentStudentSubmission,
                                courseId: string,
                                postId: string,
                                attachmentId: string,
                                submissionId: string,
                                args?: GoogleAppsScript.StandardParameters & {
                                    itemId?: string | null | undefined;
                                    updateMask?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                addOnToken?: string | null | undefined;
                                itemId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        get(
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                itemId?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        list(
                            courseId: string,
                            postId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                itemId?: string | null | undefined;
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
                            },
                        ): Classroom.Schema.ListAddOnAttachmentsResponse;
                        patch(
                            $resource: Classroom.Schema.AddOnAttachment,
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                itemId?: string | null | undefined;
                                updateMask?: string | null | undefined;
                            },
                        ): Classroom.Schema.AddOnAttachment;
                        remove(
                            courseId: string,
                            postId: string,
                            attachmentId: string,
                            args?: GoogleAppsScript.StandardParameters & {
                                itemId?: string | null | undefined;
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
                            args?: GoogleAppsScript.StandardParameters & {
                                pageSize?: number | null | undefined;
                                pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            addOnToken?: string | null | undefined;
                            attachmentId?: string | null | undefined;
                            postId?: string | null | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            announcementStates?:
                                | Array<"ANNOUNCEMENT_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | null
                                | undefined;
                            orderBy?: string | null | undefined;
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            addOnToken?: string | null | undefined;
                            attachmentId?: string | null | undefined;
                            postId?: string | null | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            courseWorkStates?:
                                | Array<"COURSE_WORK_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | null
                                | undefined;
                            orderBy?: string | null | undefined;
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            id?: string | null | undefined;
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            addOnToken?: string | null | undefined;
                            attachmentId?: string | null | undefined;
                            postId?: string | null | undefined;
                        },
                    ): Classroom.Schema.AddOnContext;
                    list(
                        courseId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            courseWorkMaterialStates?:
                                | Array<"COURSEWORK_MATERIAL_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED">
                                | null
                                | undefined;
                            materialDriveId?: string | null | undefined;
                            materialLink?: string | null | undefined;
                            orderBy?: string | null | undefined;
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
                        },
                    ): Classroom.Schema.ListCourseWorkMaterialResponse;
                    patch(
                        $resource: Classroom.Schema.CourseWorkMaterial,
                        courseId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            addOnToken?: string | null | undefined;
                            attachmentId?: string | null | undefined;
                            itemId?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
                        },
                    ): Classroom.Schema.ListStudentGroupsResponse;
                    patch(
                        $resource: Classroom.Schema.StudentGroup,
                        courseId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            enrollmentCode?: string | null | undefined;
                        },
                    ): Classroom.Schema.Student;
                    get(
                        courseId: string,
                        userId: string,
                    ): Classroom.Schema.Student;
                    list(
                        courseId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
                        },
                    ): Classroom.Schema.ListTopicResponse;
                    patch(
                        $resource: Classroom.Schema.Topic,
                        courseId: string,
                        id: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            invitedEmailAddress?: string | null | undefined;
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
                            states?:
                                | Array<"GUARDIAN_INVITATION_STATE_UNSPECIFIED" | "PENDING" | "COMPLETE">
                                | null
                                | undefined;
                        },
                    ): Classroom.Schema.ListGuardianInvitationsResponse;
                    patch(
                        $resource: Classroom.Schema.GuardianInvitation,
                        studentId: string,
                        invitationId: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            updateMask?: string | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            invitedEmailAddress?: string | null | undefined;
                            pageSize?: number | null | undefined;
                            pageToken?: string | null | undefined;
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
                    args?: GoogleAppsScript.StandardParameters & {
                        courseStates?:
                            | Array<
                                | "COURSE_STATE_UNSPECIFIED"
                                | "ACTIVE"
                                | "ARCHIVED"
                                | "PROVISIONED"
                                | "DECLINED"
                                | "SUSPENDED"
                            >
                            | null
                            | undefined;
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        studentId?: string | null | undefined;
                        teacherId?: string | null | undefined;
                    },
                ): Classroom.Schema.ListCoursesResponse;
                patch(
                    $resource: Classroom.Schema.Course,
                    id: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        updateMask?: string | null | undefined;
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
                    args?: GoogleAppsScript.StandardParameters & {
                        updateMask?: string | null | undefined;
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
                    args?: GoogleAppsScript.StandardParameters & {
                        courseId?: string | null | undefined;
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        userId?: string | null | undefined;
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
                copyHistory?: Classroom.Schema.CopyHistory[] | null | undefined;
                courseId?: string | null | undefined;
                dueDate?: Classroom.Schema.Date | null | undefined;
                dueTime?: Classroom.Schema.TimeOfDay | null | undefined;
                gradeSyncEnabled?: boolean | null | undefined;
                id?: string | null | undefined;
                itemId?: string | null | undefined;
                maxPoints?: number | null | undefined;
                postId?: string | null | undefined;
                studentViewUri?: Classroom.Schema.EmbedUri | null | undefined;
                studentWorkReviewUri?: Classroom.Schema.EmbedUri | null | undefined;
                teacherViewUri?: Classroom.Schema.EmbedUri | null | undefined;
                title?: string | null | undefined;
            }
            interface AddOnAttachmentStudentSubmission {
                courseWorkSubmissionId?: string | null | undefined;
                id?: string | null | undefined;
                pointsEarned?: number | null | undefined;
                postSubmissionState?:
                    | "SUBMISSION_STATE_UNSPECIFIED"
                    | "NEW"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | null
                    | undefined;
                userId?: string | null | undefined;
            }
            interface AddOnContext {
                courseId?: string | null | undefined;
                itemId?: string | null | undefined;
                postId?: string | null | undefined;
                studentContext?: Classroom.Schema.StudentContext | null | undefined;
                supportsStudentWork?: boolean | null | undefined;
                teacherContext?: Classroom.Schema.TeacherContext | null | undefined;
            }
            interface Announcement {
                alternateLink?: string | null | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | null | undefined;
                courseId?: string | null | undefined;
                creationTime?: string | null | undefined;
                creatorUserId?: string | null | undefined;
                id?: string | null | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | null | undefined;
                materials?: Classroom.Schema.Material[] | null | undefined;
                scheduledTime?: string | null | undefined;
                state?: "ANNOUNCEMENT_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | null | undefined;
                text?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface Assignment {
                studentWorkFolder?: Classroom.Schema.DriveFolder | null | undefined;
            }
            interface AssignmentSubmission {
                attachments?: Classroom.Schema.Attachment[] | null | undefined;
            }
            interface Attachment {
                driveFile?: Classroom.Schema.DriveFile | null | undefined;
                form?: Classroom.Schema.Form | null | undefined;
                link?: Classroom.Schema.Link | null | undefined;
                youTubeVideo?: Classroom.Schema.YouTubeVideo | null | undefined;
            }
            interface CloudPubsubTopic {
                topicName?: string | null | undefined;
            }
            interface CopyHistory {
                attachmentId?: string | null | undefined;
                courseId?: string | null | undefined;
                itemId?: string | null | undefined;
                postId?: string | null | undefined;
            }
            interface Course {
                alternateLink?: string | null | undefined;
                calendarId?: string | null | undefined;
                courseGroupEmail?: string | null | undefined;
                courseMaterialSets?: Classroom.Schema.CourseMaterialSet[] | null | undefined;
                courseState?:
                    | "COURSE_STATE_UNSPECIFIED"
                    | "ACTIVE"
                    | "ARCHIVED"
                    | "PROVISIONED"
                    | "DECLINED"
                    | "SUSPENDED"
                    | null
                    | undefined;
                creationTime?: string | null | undefined;
                description?: string | null | undefined;
                descriptionHeading?: string | null | undefined;
                enrollmentCode?: string | null | undefined;
                gradebookSettings?: Classroom.Schema.GradebookSettings | null | undefined;
                guardiansEnabled?: boolean | null | undefined;
                id?: string | null | undefined;
                levels?: string | null | undefined;
                name?: string | null | undefined;
                ownerId?: string | null | undefined;
                room?: string | null | undefined;
                section?: string | null | undefined;
                subject?: string | null | undefined;
                teacherFolder?: Classroom.Schema.DriveFolder | null | undefined;
                teacherGroupEmail?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface CourseAlias {
                alias?: string | null | undefined;
            }
            interface CourseMaterial {
                driveFile?: Classroom.Schema.DriveFile | null | undefined;
                form?: Classroom.Schema.Form | null | undefined;
                link?: Classroom.Schema.Link | null | undefined;
                youTubeVideo?: Classroom.Schema.YouTubeVideo | null | undefined;
            }
            interface CourseMaterialSet {
                materials?: Classroom.Schema.CourseMaterial[] | null | undefined;
                title?: string | null | undefined;
            }
            interface CourseRosterChangesInfo {
                courseId?: string | null | undefined;
            }
            interface CourseWork {
                alternateLink?: string | null | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | null | undefined;
                assignment?: Classroom.Schema.Assignment | null | undefined;
                associatedWithDeveloper?: boolean | null | undefined;
                courseId?: string | null | undefined;
                creationTime?: string | null | undefined;
                creatorUserId?: string | null | undefined;
                description?: string | null | undefined;
                dueDate?: Classroom.Schema.Date | null | undefined;
                dueTime?: Classroom.Schema.TimeOfDay | null | undefined;
                gradeCategory?: Classroom.Schema.GradeCategory | null | undefined;
                gradingPeriodId?: string | null | undefined;
                id?: string | null | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | null | undefined;
                materials?: Classroom.Schema.Material[] | null | undefined;
                maxPoints?: number | null | undefined;
                multipleChoiceQuestion?: Classroom.Schema.MultipleChoiceQuestion | null | undefined;
                scheduledTime?: string | null | undefined;
                state?: "COURSE_WORK_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | null | undefined;
                submissionModificationMode?:
                    | "SUBMISSION_MODIFICATION_MODE_UNSPECIFIED"
                    | "MODIFIABLE_UNTIL_TURNED_IN"
                    | "MODIFIABLE"
                    | null
                    | undefined;
                title?: string | null | undefined;
                topicId?: string | null | undefined;
                updateTime?: string | null | undefined;
                workType?:
                    | "COURSE_WORK_TYPE_UNSPECIFIED"
                    | "ASSIGNMENT"
                    | "SHORT_ANSWER_QUESTION"
                    | "MULTIPLE_CHOICE_QUESTION"
                    | null
                    | undefined;
            }
            interface CourseWorkChangesInfo {
                courseId?: string | null | undefined;
            }
            interface CourseWorkMaterial {
                alternateLink?: string | null | undefined;
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | null | undefined;
                courseId?: string | null | undefined;
                creationTime?: string | null | undefined;
                creatorUserId?: string | null | undefined;
                description?: string | null | undefined;
                id?: string | null | undefined;
                individualStudentsOptions?: Classroom.Schema.IndividualStudentsOptions | null | undefined;
                materials?: Classroom.Schema.Material[] | null | undefined;
                scheduledTime?: string | null | undefined;
                state?: "COURSEWORK_MATERIAL_STATE_UNSPECIFIED" | "PUBLISHED" | "DRAFT" | "DELETED" | null | undefined;
                title?: string | null | undefined;
                topicId?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface Criterion {
                description?: string | null | undefined;
                id?: string | null | undefined;
                levels?: Classroom.Schema.Level[] | null | undefined;
                title?: string | null | undefined;
            }
            interface Date {
                day?: number | null | undefined;
                month?: number | null | undefined;
                year?: number | null | undefined;
            }
            interface DriveFile {
                alternateLink?: string | null | undefined;
                id?: string | null | undefined;
                thumbnailUrl?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface DriveFolder {
                alternateLink?: string | null | undefined;
                id?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface EmbedUri {
                uri?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface Empty {
            }
            interface Feed {
                courseRosterChangesInfo?: Classroom.Schema.CourseRosterChangesInfo | null | undefined;
                courseWorkChangesInfo?: Classroom.Schema.CourseWorkChangesInfo | null | undefined;
                feedType?:
                    | "FEED_TYPE_UNSPECIFIED"
                    | "DOMAIN_ROSTER_CHANGES"
                    | "COURSE_ROSTER_CHANGES"
                    | "COURSE_WORK_CHANGES"
                    | null
                    | undefined;
            }
            interface Form {
                formUrl?: string | null | undefined;
                responseUrl?: string | null | undefined;
                thumbnailUrl?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface GeminiGem {
                id?: string | null | undefined;
                title?: string | null | undefined;
                url?: string | null | undefined;
            }
            interface GlobalPermission {
                permission?: "PERMISSION_UNSPECIFIED" | "CREATE_COURSE" | null | undefined;
            }
            interface GradebookSettings {
                calculationType?:
                    | "CALCULATION_TYPE_UNSPECIFIED"
                    | "TOTAL_POINTS"
                    | "WEIGHTED_CATEGORIES"
                    | null
                    | undefined;
                displaySetting?:
                    | "DISPLAY_SETTING_UNSPECIFIED"
                    | "SHOW_OVERALL_GRADE"
                    | "HIDE_OVERALL_GRADE"
                    | "SHOW_TEACHERS_ONLY"
                    | null
                    | undefined;
                gradeCategories?: Classroom.Schema.GradeCategory[] | null | undefined;
            }
            interface GradeCategory {
                defaultGradeDenominator?: number | null | undefined;
                id?: string | null | undefined;
                name?: string | null | undefined;
                weight?: number | null | undefined;
            }
            interface GradeHistory {
                actorUserId?: string | null | undefined;
                gradeChangeType?:
                    | "UNKNOWN_GRADE_CHANGE_TYPE"
                    | "DRAFT_GRADE_POINTS_EARNED_CHANGE"
                    | "ASSIGNED_GRADE_POINTS_EARNED_CHANGE"
                    | "MAX_POINTS_CHANGE"
                    | null
                    | undefined;
                gradeTimestamp?: string | null | undefined;
                maxPoints?: number | null | undefined;
                pointsEarned?: number | null | undefined;
            }
            interface GradingPeriod {
                endDate?: Classroom.Schema.Date | null | undefined;
                id?: string | null | undefined;
                startDate?: Classroom.Schema.Date | null | undefined;
                title?: string | null | undefined;
            }
            interface GradingPeriodSettings {
                applyToExistingCoursework?: boolean | null | undefined;
                gradingPeriods?: Classroom.Schema.GradingPeriod[] | null | undefined;
            }
            interface Guardian {
                guardianId?: string | null | undefined;
                guardianProfile?: Classroom.Schema.UserProfile | null | undefined;
                invitedEmailAddress?: string | null | undefined;
                studentId?: string | null | undefined;
            }
            interface GuardianInvitation {
                creationTime?: string | null | undefined;
                invitationId?: string | null | undefined;
                invitedEmailAddress?: string | null | undefined;
                state?: "GUARDIAN_INVITATION_STATE_UNSPECIFIED" | "PENDING" | "COMPLETE" | null | undefined;
                studentId?: string | null | undefined;
            }
            interface IndividualStudentsOptions {
                studentIds?: Array<string> | null | undefined;
            }
            interface Invitation {
                courseId?: string | null | undefined;
                id?: string | null | undefined;
                role?: "COURSE_ROLE_UNSPECIFIED" | "STUDENT" | "TEACHER" | "OWNER" | null | undefined;
                userId?: string | null | undefined;
            }
            interface Level {
                description?: string | null | undefined;
                id?: string | null | undefined;
                points?: number | null | undefined;
                title?: string | null | undefined;
            }
            interface Link {
                thumbnailUrl?: string | null | undefined;
                title?: string | null | undefined;
                url?: string | null | undefined;
            }
            interface ListAddOnAttachmentsResponse {
                addOnAttachments?: Classroom.Schema.AddOnAttachment[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListAddOnAttachmentStudentSubmissionsResponse {
                addOnAttachmentStudentSubmissions?:
                    | Classroom.Schema.AddOnAttachmentStudentSubmission[]
                    | null
                    | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListAnnouncementsResponse {
                announcements?: Classroom.Schema.Announcement[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListCourseAliasesResponse {
                aliases?: Classroom.Schema.CourseAlias[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListCoursesResponse {
                courses?: Classroom.Schema.Course[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListCourseWorkMaterialResponse {
                courseWorkMaterial?: Classroom.Schema.CourseWorkMaterial[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListCourseWorkResponse {
                courseWork?: Classroom.Schema.CourseWork[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListGuardianInvitationsResponse {
                guardianInvitations?: Classroom.Schema.GuardianInvitation[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListGuardiansResponse {
                guardians?: Classroom.Schema.Guardian[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListInvitationsResponse {
                invitations?: Classroom.Schema.Invitation[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListRubricsResponse {
                nextPageToken?: string | null | undefined;
                rubrics?: Classroom.Schema.Rubric[] | null | undefined;
            }
            interface ListStudentGroupMembersResponse {
                nextPageToken?: string | null | undefined;
                studentGroupMembers?: Classroom.Schema.StudentGroupMember[] | null | undefined;
            }
            interface ListStudentGroupsResponse {
                nextPageToken?: string | null | undefined;
                studentGroups?: Classroom.Schema.StudentGroup[] | null | undefined;
            }
            interface ListStudentsResponse {
                nextPageToken?: string | null | undefined;
                students?: Classroom.Schema.Student[] | null | undefined;
            }
            interface ListStudentSubmissionsResponse {
                nextPageToken?: string | null | undefined;
                studentSubmissions?: Classroom.Schema.StudentSubmission[] | null | undefined;
            }
            interface ListTeachersResponse {
                nextPageToken?: string | null | undefined;
                teachers?: Classroom.Schema.Teacher[] | null | undefined;
            }
            interface ListTopicResponse {
                nextPageToken?: string | null | undefined;
                topic?: Classroom.Schema.Topic[] | null | undefined;
            }
            interface Material {
                driveFile?: Classroom.Schema.SharedDriveFile | null | undefined;
                form?: Classroom.Schema.Form | null | undefined;
                gem?: Classroom.Schema.GeminiGem | null | undefined;
                link?: Classroom.Schema.Link | null | undefined;
                notebook?: Classroom.Schema.NotebookLmNotebook | null | undefined;
                youtubeVideo?: Classroom.Schema.YouTubeVideo | null | undefined;
            }
            interface ModifyAnnouncementAssigneesRequest {
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | null | undefined;
                modifyIndividualStudentsOptions?:
                    | Classroom.Schema.ModifyIndividualStudentsOptions
                    | null
                    | undefined;
            }
            interface ModifyAttachmentsRequest {
                addAttachments?: Classroom.Schema.Attachment[] | null | undefined;
            }
            interface ModifyCourseWorkAssigneesRequest {
                assigneeMode?: "ASSIGNEE_MODE_UNSPECIFIED" | "ALL_STUDENTS" | "INDIVIDUAL_STUDENTS" | null | undefined;
                modifyIndividualStudentsOptions?:
                    | Classroom.Schema.ModifyIndividualStudentsOptions
                    | null
                    | undefined;
            }
            interface ModifyIndividualStudentsOptions {
                addStudentIds?: Array<string> | null | undefined;
                removeStudentIds?: Array<string> | null | undefined;
            }
            interface MultipleChoiceQuestion {
                choices?: Array<string> | null | undefined;
            }
            interface MultipleChoiceSubmission {
                answer?: string | null | undefined;
            }
            interface Name {
                familyName?: string | null | undefined;
                fullName?: string | null | undefined;
                givenName?: string | null | undefined;
            }
            interface NotebookLmNotebook {
                id?: string | null | undefined;
                title?: string | null | undefined;
                url?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ReclaimStudentSubmissionRequest {
            }
            interface Registration {
                cloudPubsubTopic?: Classroom.Schema.CloudPubsubTopic | null | undefined;
                expiryTime?: string | null | undefined;
                feed?: Classroom.Schema.Feed | null | undefined;
                registrationId?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ReturnStudentSubmissionRequest {
            }
            interface Rubric {
                courseId?: string | null | undefined;
                courseWorkId?: string | null | undefined;
                creationTime?: string | null | undefined;
                criteria?: Classroom.Schema.Criterion[] | null | undefined;
                id?: string | null | undefined;
                sourceSpreadsheetId?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface RubricGrade {
                criterionId?: string | null | undefined;
                levelId?: string | null | undefined;
                points?: number | null | undefined;
            }
            interface SharedDriveFile {
                driveFile?: Classroom.Schema.DriveFile | null | undefined;
                shareMode?: "UNKNOWN_SHARE_MODE" | "VIEW" | "EDIT" | "STUDENT_COPY" | null | undefined;
            }
            interface ShortAnswerSubmission {
                answer?: string | null | undefined;
            }
            interface StateHistory {
                actorUserId?: string | null | undefined;
                state?:
                    | "STATE_UNSPECIFIED"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | "STUDENT_EDITED_AFTER_TURN_IN"
                    | null
                    | undefined;
                stateTimestamp?: string | null | undefined;
            }
            interface Student {
                courseId?: string | null | undefined;
                profile?: Classroom.Schema.UserProfile | null | undefined;
                studentWorkFolder?: Classroom.Schema.DriveFolder | null | undefined;
                userId?: string | null | undefined;
            }
            interface StudentContext {
                submissionId?: string | null | undefined;
            }
            interface StudentGroup {
                courseId?: string | null | undefined;
                id?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface StudentGroupMember {
                courseId?: string | null | undefined;
                studentGroupId?: string | null | undefined;
                userId?: string | null | undefined;
            }
            interface StudentSubmission {
                alternateLink?: string | null | undefined;
                assignedGrade?: number | null | undefined;
                assignedRubricGrades?: Record<string, Classroom.Schema.RubricGrade> | null | undefined;
                assignmentSubmission?: Classroom.Schema.AssignmentSubmission | null | undefined;
                associatedWithDeveloper?: boolean | null | undefined;
                courseId?: string | null | undefined;
                courseWorkId?: string | null | undefined;
                courseWorkType?:
                    | "COURSE_WORK_TYPE_UNSPECIFIED"
                    | "ASSIGNMENT"
                    | "SHORT_ANSWER_QUESTION"
                    | "MULTIPLE_CHOICE_QUESTION"
                    | null
                    | undefined;
                creationTime?: string | null | undefined;
                draftGrade?: number | null | undefined;
                draftRubricGrades?: Record<string, Classroom.Schema.RubricGrade> | null | undefined;
                id?: string | null | undefined;
                late?: boolean | null | undefined;
                multipleChoiceSubmission?: Classroom.Schema.MultipleChoiceSubmission | null | undefined;
                shortAnswerSubmission?: Classroom.Schema.ShortAnswerSubmission | null | undefined;
                state?:
                    | "SUBMISSION_STATE_UNSPECIFIED"
                    | "NEW"
                    | "CREATED"
                    | "TURNED_IN"
                    | "RETURNED"
                    | "RECLAIMED_BY_STUDENT"
                    | null
                    | undefined;
                submissionHistory?: Classroom.Schema.SubmissionHistory[] | null | undefined;
                updateTime?: string | null | undefined;
                userId?: string | null | undefined;
            }
            interface SubmissionHistory {
                gradeHistory?: Classroom.Schema.GradeHistory | null | undefined;
                stateHistory?: Classroom.Schema.StateHistory | null | undefined;
            }
            interface Teacher {
                courseId?: string | null | undefined;
                profile?: Classroom.Schema.UserProfile | null | undefined;
                userId?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface TeacherContext {
            }
            interface TimeOfDay {
                hours?: number | null | undefined;
                minutes?: number | null | undefined;
                nanos?: number | null | undefined;
                seconds?: number | null | undefined;
            }
            interface Topic {
                courseId?: string | null | undefined;
                name?: string | null | undefined;
                topicId?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface TurnInStudentSubmissionRequest {
            }
            interface UserProfile {
                emailAddress?: string | null | undefined;
                id?: string | null | undefined;
                name?: Classroom.Schema.Name | null | undefined;
                permissions?: Classroom.Schema.GlobalPermission[] | null | undefined;
                photoUrl?: string | null | undefined;
                verifiedTeacher?: boolean | null | undefined;
            }
            interface YouTubeVideo {
                alternateLink?: string | null | undefined;
                id?: string | null | undefined;
                thumbnailUrl?: string | null | undefined;
                title?: string | null | undefined;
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
