// Generated From https://github.com/googleapis/discovery-artifact-manager.
declare namespace GoogleAppsScript {
    namespace BigQuery {
        namespace Collection {
            interface DatasetsCollection {
                get(
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        accessPolicyVersion?: number | null | undefined;
                        datasetView?:
                            | "DATASET_VIEW_UNSPECIFIED"
                            | "METADATA"
                            | "ACL"
                            | "FULL"
                            | "BASIC"
                            | "BASIC_REPLICA_METADATA_VIEW"
                            | null
                            | undefined;
                    },
                ): BigQuery.Schema.Dataset;
                insert(
                    $resource: BigQuery.Schema.Dataset,
                    projectId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        accessPolicyVersion?: number | null | undefined;
                    },
                ): BigQuery.Schema.Dataset;
                list(
                    projectId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        all?: boolean | null | undefined;
                        filter?: string | null | undefined;
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): BigQuery.Schema.DatasetList;
                patch(
                    $resource: BigQuery.Schema.Dataset,
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        accessPolicyVersion?: number | null | undefined;
                        updateMode?:
                            | "UPDATE_MODE_UNSPECIFIED"
                            | "UPDATE_METADATA"
                            | "UPDATE_ACL"
                            | "UPDATE_FULL"
                            | null
                            | undefined;
                    },
                ): BigQuery.Schema.Dataset;
                remove(
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        deleteContents?: boolean | null | undefined;
                    },
                ): void;
                undelete(
                    $resource: BigQuery.Schema.UndeleteDatasetRequest,
                    projectId: string,
                    datasetId: string,
                ): BigQuery.Schema.Dataset;
                update(
                    $resource: BigQuery.Schema.Dataset,
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        accessPolicyVersion?: number | null | undefined;
                        updateMode?:
                            | "UPDATE_MODE_UNSPECIFIED"
                            | "UPDATE_METADATA"
                            | "UPDATE_ACL"
                            | "UPDATE_FULL"
                            | null
                            | undefined;
                    },
                ): BigQuery.Schema.Dataset;
            }
            interface JobsCollection {
                cancel(
                    projectId: string,
                    jobId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        location?: string | null | undefined;
                    },
                ): BigQuery.Schema.JobCancelResponse;
                get(
                    projectId: string,
                    jobId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        location?: string | null | undefined;
                    },
                ): BigQuery.Schema.Job;
                getQueryResults(
                    projectId: string,
                    jobId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        "formatOptions.timestampOutputFormat"?:
                            | "TIMESTAMP_OUTPUT_FORMAT_UNSPECIFIED"
                            | "FLOAT64"
                            | "INT64"
                            | "ISO8601_STRING"
                            | null
                            | undefined;
                        "formatOptions.useInt64Timestamp"?: boolean | null | undefined;
                        location?: string | null | undefined;
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        startIndex?: string | null | undefined;
                        timeoutMs?: number | null | undefined;
                    },
                ): BigQuery.Schema.GetQueryResultsResponse;
                insert(
                    $resource: BigQuery.Schema.Job,
                    projectId: string,
                    $mediaUpload?: Blob,
                ): BigQuery.Schema.Job;
                list(
                    projectId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        allUsers?: boolean | null | undefined;
                        maxCreationTime?: string | null | undefined;
                        maxResults?: number | null | undefined;
                        minCreationTime?: string | null | undefined;
                        pageToken?: string | null | undefined;
                        parentJobId?: string | null | undefined;
                        projection?: "full" | "minimal" | null | undefined;
                        stateFilter?: Array<"done" | "pending" | "running"> | null | undefined;
                    },
                ): BigQuery.Schema.JobList;
                query(
                    $resource: BigQuery.Schema.QueryRequest,
                    projectId: string,
                ): BigQuery.Schema.QueryResponse;
                remove(
                    projectId: string,
                    jobId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        location?: string | null | undefined;
                    },
                ): void;
            }
            interface ModelsCollection {
                get(
                    projectId: string,
                    datasetId: string,
                    modelId: string,
                ): BigQuery.Schema.Model;
                list(
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): BigQuery.Schema.ListModelsResponse;
                patch(
                    $resource: BigQuery.Schema.Model,
                    projectId: string,
                    datasetId: string,
                    modelId: string,
                ): BigQuery.Schema.Model;
                remove(
                    projectId: string,
                    datasetId: string,
                    modelId: string,
                ): void;
            }
            interface ProjectsCollection {
                getServiceAccount(
                    projectId: string,
                ): BigQuery.Schema.GetServiceAccountResponse;
                list(
                    args?: GoogleAppsScript.StandardParameters & {
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): BigQuery.Schema.ProjectList;
            }
            interface RoutinesCollection {
                get(
                    projectId: string,
                    datasetId: string,
                    routineId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        readMask?: string | null | undefined;
                    },
                ): BigQuery.Schema.Routine;
                getIamPolicy(
                    $resource: BigQuery.Schema.GetIamPolicyRequest,
                    resource: string,
                ): BigQuery.Schema.Policy;
                insert(
                    $resource: BigQuery.Schema.Routine,
                    projectId: string,
                    datasetId: string,
                ): BigQuery.Schema.Routine;
                list(
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        filter?: string | null | undefined;
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        readMask?: string | null | undefined;
                    },
                ): BigQuery.Schema.ListRoutinesResponse;
                remove(
                    projectId: string,
                    datasetId: string,
                    routineId: string,
                ): void;
                setIamPolicy(
                    $resource: BigQuery.Schema.SetIamPolicyRequest,
                    resource: string,
                ): BigQuery.Schema.Policy;
                testIamPermissions(
                    $resource: BigQuery.Schema.TestIamPermissionsRequest,
                    resource: string,
                ): BigQuery.Schema.TestIamPermissionsResponse;
                update(
                    $resource: BigQuery.Schema.Routine,
                    projectId: string,
                    datasetId: string,
                    routineId: string,
                ): BigQuery.Schema.Routine;
            }
            interface RowAccessPoliciesCollection {
                batchDelete(
                    $resource: BigQuery.Schema.BatchDeleteRowAccessPoliciesRequest,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                ): void;
                get(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    policyId: string,
                ): BigQuery.Schema.RowAccessPolicy;
                getIamPolicy(
                    $resource: BigQuery.Schema.GetIamPolicyRequest,
                    resource: string,
                ): BigQuery.Schema.Policy;
                insert(
                    $resource: BigQuery.Schema.RowAccessPolicy,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                ): BigQuery.Schema.RowAccessPolicy;
                list(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        pageSize?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): BigQuery.Schema.ListRowAccessPoliciesResponse;
                remove(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    policyId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        force?: boolean | null | undefined;
                    },
                ): void;
                testIamPermissions(
                    $resource: BigQuery.Schema.TestIamPermissionsRequest,
                    resource: string,
                ): BigQuery.Schema.TestIamPermissionsResponse;
                update(
                    $resource: BigQuery.Schema.RowAccessPolicy,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    policyId: string,
                ): BigQuery.Schema.RowAccessPolicy;
            }
            interface TabledataCollection {
                insertAll(
                    $resource: BigQuery.Schema.TableDataInsertAllRequest,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                ): BigQuery.Schema.TableDataInsertAllResponse;
                list(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        "formatOptions.timestampOutputFormat"?:
                            | "TIMESTAMP_OUTPUT_FORMAT_UNSPECIFIED"
                            | "FLOAT64"
                            | "INT64"
                            | "ISO8601_STRING"
                            | null
                            | undefined;
                        "formatOptions.useInt64Timestamp"?: boolean | null | undefined;
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                        selectedFields?: string | null | undefined;
                        startIndex?: string | null | undefined;
                    },
                ): BigQuery.Schema.TableDataList;
            }
            interface TablesCollection {
                get(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        selectedFields?: string | null | undefined;
                        view?:
                            | "TABLE_METADATA_VIEW_UNSPECIFIED"
                            | "BASIC"
                            | "STORAGE_STATS"
                            | "FULL"
                            | null
                            | undefined;
                    },
                ): BigQuery.Schema.Table;
                getIamPolicy(
                    $resource: BigQuery.Schema.GetIamPolicyRequest,
                    resource: string,
                ): BigQuery.Schema.Policy;
                insert(
                    $resource: BigQuery.Schema.Table,
                    projectId: string,
                    datasetId: string,
                ): BigQuery.Schema.Table;
                list(
                    projectId: string,
                    datasetId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): BigQuery.Schema.TableList;
                patch(
                    $resource: BigQuery.Schema.Table,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        autodetect_schema?: boolean | null | undefined;
                    },
                ): BigQuery.Schema.Table;
                remove(
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                ): void;
                setIamPolicy(
                    $resource: BigQuery.Schema.SetIamPolicyRequest,
                    resource: string,
                ): BigQuery.Schema.Policy;
                testIamPermissions(
                    $resource: BigQuery.Schema.TestIamPermissionsRequest,
                    resource: string,
                ): BigQuery.Schema.TestIamPermissionsResponse;
                update(
                    $resource: BigQuery.Schema.Table,
                    projectId: string,
                    datasetId: string,
                    tableId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        autodetect_schema?: boolean | null | undefined;
                    },
                ): BigQuery.Schema.Table;
            }
        }

        namespace Schema {
            interface AggregateClassificationMetrics {
                accuracy?: number | null | undefined;
                f1Score?: number | null | undefined;
                logLoss?: number | null | undefined;
                precision?: number | null | undefined;
                recall?: number | null | undefined;
                rocAuc?: number | null | undefined;
                threshold?: number | null | undefined;
            }
            interface AggregationThresholdPolicy {
                privacyUnitColumns?: Array<string> | null | undefined;
                threshold?: string | null | undefined;
            }
            interface Argument {
                argumentKind?:
                    | "ARGUMENT_KIND_UNSPECIFIED"
                    | "FIXED_TYPE"
                    | "ANY_TYPE"
                    | "FIXED_TABLE"
                    | "ANY_TABLE"
                    | null
                    | undefined;
                dataType?: BigQuery.Schema.StandardSqlDataType | null | undefined;
                isAggregate?: boolean | null | undefined;
                mode?: "MODE_UNSPECIFIED" | "IN" | "OUT" | "INOUT" | null | undefined;
                name?: string | null | undefined;
                tableType?: BigQuery.Schema.StandardSqlTableType | null | undefined;
            }
            interface ArimaCoefficients {
                autoRegressiveCoefficients?: Array<number> | null | undefined;
                interceptCoefficient?: number | null | undefined;
                movingAverageCoefficients?: Array<number> | null | undefined;
            }
            interface ArimaFittingMetrics {
                aic?: number | null | undefined;
                logLikelihood?: number | null | undefined;
                variance?: number | null | undefined;
            }
            interface ArimaForecastingMetrics {
                arimaFittingMetrics?: BigQuery.Schema.ArimaFittingMetrics[] | null | undefined;
                arimaSingleModelForecastingMetrics?:
                    | BigQuery.Schema.ArimaSingleModelForecastingMetrics[]
                    | null
                    | undefined;
                hasDrift?: Array<boolean> | null | undefined;
                nonSeasonalOrder?: BigQuery.Schema.ArimaOrder[] | null | undefined;
                seasonalPeriods?:
                    | Array<
                        | "SEASONAL_PERIOD_TYPE_UNSPECIFIED"
                        | "NO_SEASONALITY"
                        | "DAILY"
                        | "WEEKLY"
                        | "MONTHLY"
                        | "QUARTERLY"
                        | "YEARLY"
                        | "HOURLY"
                    >
                    | null
                    | undefined;
                timeSeriesId?: Array<string> | null | undefined;
            }
            interface ArimaModelInfo {
                arimaCoefficients?: BigQuery.Schema.ArimaCoefficients | null | undefined;
                arimaFittingMetrics?: BigQuery.Schema.ArimaFittingMetrics | null | undefined;
                hasDrift?: boolean | null | undefined;
                hasHolidayEffect?: boolean | null | undefined;
                hasSpikesAndDips?: boolean | null | undefined;
                hasStepChanges?: boolean | null | undefined;
                nonSeasonalOrder?: BigQuery.Schema.ArimaOrder | null | undefined;
                seasonalPeriods?:
                    | Array<
                        | "SEASONAL_PERIOD_TYPE_UNSPECIFIED"
                        | "NO_SEASONALITY"
                        | "DAILY"
                        | "WEEKLY"
                        | "MONTHLY"
                        | "QUARTERLY"
                        | "YEARLY"
                        | "HOURLY"
                    >
                    | null
                    | undefined;
                timeSeriesId?: string | null | undefined;
                timeSeriesIds?: Array<string> | null | undefined;
            }
            interface ArimaOrder {
                d?: string | null | undefined;
                p?: string | null | undefined;
                q?: string | null | undefined;
            }
            interface ArimaResult {
                arimaModelInfo?: BigQuery.Schema.ArimaModelInfo[] | null | undefined;
                seasonalPeriods?:
                    | Array<
                        | "SEASONAL_PERIOD_TYPE_UNSPECIFIED"
                        | "NO_SEASONALITY"
                        | "DAILY"
                        | "WEEKLY"
                        | "MONTHLY"
                        | "QUARTERLY"
                        | "YEARLY"
                        | "HOURLY"
                    >
                    | null
                    | undefined;
            }
            interface ArimaSingleModelForecastingMetrics {
                arimaFittingMetrics?: BigQuery.Schema.ArimaFittingMetrics | null | undefined;
                hasDrift?: boolean | null | undefined;
                hasHolidayEffect?: boolean | null | undefined;
                hasSpikesAndDips?: boolean | null | undefined;
                hasStepChanges?: boolean | null | undefined;
                nonSeasonalOrder?: BigQuery.Schema.ArimaOrder | null | undefined;
                seasonalPeriods?:
                    | Array<
                        | "SEASONAL_PERIOD_TYPE_UNSPECIFIED"
                        | "NO_SEASONALITY"
                        | "DAILY"
                        | "WEEKLY"
                        | "MONTHLY"
                        | "QUARTERLY"
                        | "YEARLY"
                        | "HOURLY"
                    >
                    | null
                    | undefined;
                timeSeriesId?: string | null | undefined;
                timeSeriesIds?: Array<string> | null | undefined;
            }
            interface ArrowRecordBatch {
                serializedRecordBatch?: string | null | undefined;
            }
            interface ArrowSchema {
                serializedSchema?: string | null | undefined;
            }
            interface ArrowSerializationOptions {
                bufferCompression?: "COMPRESSION_UNSPECIFIED" | "LZ4_FRAME" | "ZSTD" | null | undefined;
                picosTimestampPrecision?:
                    | "PICOS_TIMESTAMP_PRECISION_UNSPECIFIED"
                    | "TIMESTAMP_PRECISION_MICROS"
                    | "TIMESTAMP_PRECISION_NANOS"
                    | "TIMESTAMP_PRECISION_PICOS"
                    | null
                    | undefined;
            }
            interface AuditConfig {
                auditLogConfigs?: BigQuery.Schema.AuditLogConfig[] | null | undefined;
                service?: string | null | undefined;
            }
            interface AuditLogConfig {
                exemptedMembers?: Array<string> | null | undefined;
                logType?: "LOG_TYPE_UNSPECIFIED" | "ADMIN_READ" | "DATA_WRITE" | "DATA_READ" | null | undefined;
            }
            interface AvroOptions {
                useAvroLogicalTypes?: boolean | null | undefined;
            }
            interface BatchDeleteRowAccessPoliciesRequest {
                force?: boolean | null | undefined;
                policyIds?: Array<string> | null | undefined;
            }
            interface BiEngineReason {
                code?:
                    | "CODE_UNSPECIFIED"
                    | "NO_RESERVATION"
                    | "INSUFFICIENT_RESERVATION"
                    | "UNSUPPORTED_SQL_TEXT"
                    | "INPUT_TOO_LARGE"
                    | "OTHER_REASON"
                    | "TABLE_EXCLUDED"
                    | null
                    | undefined;
                message?: string | null | undefined;
            }
            interface BiEngineStatistics {
                accelerationMode?:
                    | "BI_ENGINE_ACCELERATION_MODE_UNSPECIFIED"
                    | "BI_ENGINE_DISABLED"
                    | "PARTIAL_INPUT"
                    | "FULL_INPUT"
                    | "FULL_QUERY"
                    | null
                    | undefined;
                biEngineMode?: "ACCELERATION_MODE_UNSPECIFIED" | "DISABLED" | "PARTIAL" | "FULL" | null | undefined;
                biEngineReasons?: BigQuery.Schema.BiEngineReason[] | null | undefined;
            }
            interface BigLakeConfiguration {
                connectionId?: string | null | undefined;
                fileFormat?: "FILE_FORMAT_UNSPECIFIED" | "PARQUET" | null | undefined;
                metadataExportMode?: "METADATA_EXPORT_MODE_UNSPECIFIED" | "ASYNC" | "MANUAL" | null | undefined;
                storageUri?: string | null | undefined;
                tableFormat?: "TABLE_FORMAT_UNSPECIFIED" | "ICEBERG" | null | undefined;
                tableFormatVersion?: string | null | undefined;
            }
            interface BigQueryModelTraining {
                currentIteration?: number | null | undefined;
                expectedTotalIterations?: string | null | undefined;
            }
            interface BigtableColumn {
                encoding?: string | null | undefined;
                fieldName?: string | null | undefined;
                onlyReadLatest?: boolean | null | undefined;
                protoConfig?: BigQuery.Schema.BigtableProtoConfig | null | undefined;
                qualifierEncoded?: string | null | undefined;
                qualifierString?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface BigtableColumnFamily {
                columns?: BigQuery.Schema.BigtableColumn[] | null | undefined;
                encoding?: string | null | undefined;
                familyId?: string | null | undefined;
                onlyReadLatest?: boolean | null | undefined;
                protoConfig?: BigQuery.Schema.BigtableProtoConfig | null | undefined;
                type?: string | null | undefined;
            }
            interface BigtableOptions {
                columnFamilies?: BigQuery.Schema.BigtableColumnFamily[] | null | undefined;
                ignoreUnspecifiedColumnFamilies?: boolean | null | undefined;
                outputColumnFamiliesAsJson?: boolean | null | undefined;
                readRowkeyAsString?: boolean | null | undefined;
            }
            interface BigtableProtoConfig {
                protoMessageName?: string | null | undefined;
                schemaBundleId?: string | null | undefined;
            }
            interface BinaryClassificationMetrics {
                aggregateClassificationMetrics?:
                    | BigQuery.Schema.AggregateClassificationMetrics
                    | null
                    | undefined;
                binaryConfusionMatrixList?: BigQuery.Schema.BinaryConfusionMatrix[] | null | undefined;
                negativeLabel?: string | null | undefined;
                positiveLabel?: string | null | undefined;
            }
            interface BinaryConfusionMatrix {
                accuracy?: number | null | undefined;
                f1Score?: number | null | undefined;
                falseNegatives?: string | null | undefined;
                falsePositives?: string | null | undefined;
                positiveClassThreshold?: number | null | undefined;
                precision?: number | null | undefined;
                recall?: number | null | undefined;
                trueNegatives?: string | null | undefined;
                truePositives?: string | null | undefined;
            }
            interface Binding {
                condition?: BigQuery.Schema.Expr | null | undefined;
                members?: Array<string> | null | undefined;
                role?: string | null | undefined;
            }
            interface BqmlIterationResult {
                durationMs?: string | null | undefined;
                evalLoss?: number | null | undefined;
                index?: number | null | undefined;
                learnRate?: number | null | undefined;
                trainingLoss?: number | null | undefined;
            }
            interface BqmlTrainingRun {
                iterationResults?: BigQuery.Schema.BqmlIterationResult[] | null | undefined;
                startTime?: string | null | undefined;
                state?: string | null | undefined;
                trainingOptions?:
                    | {
                        earlyStop?: boolean | null | undefined;
                        l1Reg?: number | null | undefined;
                        l2Reg?: number | null | undefined;
                        learnRate?: number | null | undefined;
                        learnRateStrategy?: string | null | undefined;
                        lineSearchInitLearnRate?: number | null | undefined;
                        maxIteration?: string | null | undefined;
                        minRelProgress?: number | null | undefined;
                        warmStart?: boolean | null | undefined;
                    }
                    | null
                    | undefined;
            }
            interface CategoricalValue {
                categoryCounts?: BigQuery.Schema.CategoryCount[] | null | undefined;
            }
            interface CategoryCount {
                category?: string | null | undefined;
                count?: string | null | undefined;
            }
            interface CloneDefinition {
                baseTableReference?: BigQuery.Schema.TableReference | null | undefined;
                cloneTime?: string | null | undefined;
            }
            interface Cluster {
                centroidId?: string | null | undefined;
                count?: string | null | undefined;
                featureValues?: BigQuery.Schema.FeatureValue[] | null | undefined;
            }
            interface ClusterInfo {
                centroidId?: string | null | undefined;
                clusterRadius?: number | null | undefined;
                clusterSize?: string | null | undefined;
            }
            interface Clustering {
                fields?: Array<string> | null | undefined;
            }
            interface ClusteringMetrics {
                clusters?: BigQuery.Schema.Cluster[] | null | undefined;
                daviesBouldinIndex?: number | null | undefined;
                meanSquaredDistance?: number | null | undefined;
            }
            interface ConfusionMatrix {
                confidenceThreshold?: number | null | undefined;
                rows?: BigQuery.Schema.Row[] | null | undefined;
            }
            interface ConnectionProperty {
                key?: string | null | undefined;
                value?: string | null | undefined;
            }
            interface CsvOptions {
                allowJaggedRows?: boolean | null | undefined;
                allowQuotedNewlines?: boolean | null | undefined;
                encoding?: string | null | undefined;
                fieldDelimiter?: string | null | undefined;
                nullMarker?: string | null | undefined;
                nullMarkers?: Array<string> | null | undefined;
                preserveAsciiControlCharacters?: boolean | null | undefined;
                quote?: string | null | undefined;
                skipLeadingRows?: string | null | undefined;
                sourceColumnMatch?: string | null | undefined;
            }
            interface DataFormatOptions {
                timestampOutputFormat?:
                    | "TIMESTAMP_OUTPUT_FORMAT_UNSPECIFIED"
                    | "FLOAT64"
                    | "INT64"
                    | "ISO8601_STRING"
                    | null
                    | undefined;
                useInt64Timestamp?: boolean | null | undefined;
            }
            interface DataMaskingStatistics {
                dataMaskingApplied?: boolean | null | undefined;
            }
            interface DataPolicyList {
                dataPolicies?: BigQuery.Schema.DataPolicyOption[] | null | undefined;
            }
            interface DataPolicyOption {
                name?: string | null | undefined;
            }
            interface Dataset {
                access?:
                    | Array<{
                        condition?: BigQuery.Schema.Expr | null | undefined;
                        dataset?: BigQuery.Schema.DatasetAccessEntry | null | undefined;
                        domain?: string | null | undefined;
                        groupByEmail?: string | null | undefined;
                        iamMember?: string | null | undefined;
                        role?: string | null | undefined;
                        routine?: BigQuery.Schema.RoutineReference | null | undefined;
                        specialGroup?: string | null | undefined;
                        userByEmail?: string | null | undefined;
                        view?: BigQuery.Schema.TableReference | null | undefined;
                    }>
                    | null
                    | undefined;
                catalogSource?: string | null | undefined;
                creationTime?: string | null | undefined;
                datasetReference?: BigQuery.Schema.DatasetReference | null | undefined;
                defaultCollation?: string | null | undefined;
                defaultEncryptionConfiguration?: BigQuery.Schema.EncryptionConfiguration | null | undefined;
                defaultPartitionExpirationMs?: string | null | undefined;
                defaultRoundingMode?:
                    | "ROUNDING_MODE_UNSPECIFIED"
                    | "ROUND_HALF_AWAY_FROM_ZERO"
                    | "ROUND_HALF_EVEN"
                    | null
                    | undefined;
                defaultTableExpirationMs?: string | null | undefined;
                description?: string | null | undefined;
                etag?: string | null | undefined;
                externalCatalogDatasetOptions?:
                    | BigQuery.Schema.ExternalCatalogDatasetOptions
                    | null
                    | undefined;
                externalDatasetReference?: BigQuery.Schema.ExternalDatasetReference | null | undefined;
                failoverReservationId?: string | null | undefined;
                friendlyName?: string | null | undefined;
                id?: string | null | undefined;
                isCaseInsensitive?: boolean | null | undefined;
                kind?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                lastModifiedTime?: string | null | undefined;
                linkedDatasetMetadata?: BigQuery.Schema.LinkedDatasetMetadata | null | undefined;
                linkedDatasetSource?: BigQuery.Schema.LinkedDatasetSource | null | undefined;
                location?: string | null | undefined;
                maxTimeTravelHours?: string | null | undefined;
                replicas?: BigQuery.Schema.Replica[] | null | undefined;
                resourceTags?: Record<string, string> | null | undefined;
                restrictions?: BigQuery.Schema.RestrictionConfig | null | undefined;
                satisfiesPzi?: boolean | null | undefined;
                satisfiesPzs?: boolean | null | undefined;
                selfLink?: string | null | undefined;
                storageBillingModel?: "STORAGE_BILLING_MODEL_UNSPECIFIED" | "LOGICAL" | "PHYSICAL" | null | undefined;
                tags?:
                    | Array<{
                        tagKey?: string | null | undefined;
                        tagValue?: string | null | undefined;
                    }>
                    | null
                    | undefined;
                type?: string | null | undefined;
            }
            interface DatasetAccessEntry {
                dataset?: BigQuery.Schema.DatasetReference | null | undefined;
                targetTypes?: Array<"TARGET_TYPE_UNSPECIFIED" | "VIEWS" | "ROUTINES"> | null | undefined;
            }
            interface DatasetList {
                datasets?:
                    | Array<{
                        catalogSource?: string | null | undefined;
                        datasetReference?: BigQuery.Schema.DatasetReference | null | undefined;
                        externalDatasetReference?:
                            | BigQuery.Schema.ExternalDatasetReference
                            | null
                            | undefined;
                        friendlyName?: string | null | undefined;
                        id?: string | null | undefined;
                        kind?: string | null | undefined;
                        labels?: Record<string, string> | null | undefined;
                        location?: string | null | undefined;
                        type?: string | null | undefined;
                    }>
                    | null
                    | undefined;
                etag?: string | null | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
                unreachable?: Array<string> | null | undefined;
            }
            interface DatasetReference {
                datasetId?: string | null | undefined;
                projectId?: string | null | undefined;
            }
            interface DataSplitResult {
                evaluationTable?: BigQuery.Schema.TableReference | null | undefined;
                testTable?: BigQuery.Schema.TableReference | null | undefined;
                trainingTable?: BigQuery.Schema.TableReference | null | undefined;
            }
            interface DestinationTableProperties {
                description?: string | null | undefined;
                expirationTime?: string | null | undefined;
                friendlyName?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
            }
            interface DifferentialPrivacyPolicy {
                deltaBudget?: number | null | undefined;
                deltaBudgetRemaining?: number | null | undefined;
                deltaPerQuery?: number | null | undefined;
                epsilonBudget?: number | null | undefined;
                epsilonBudgetRemaining?: number | null | undefined;
                maxEpsilonPerQuery?: number | null | undefined;
                maxGroupsContributed?: string | null | undefined;
                privacyUnitColumn?: string | null | undefined;
            }
            interface DimensionalityReductionMetrics {
                totalExplainedVarianceRatio?: number | null | undefined;
            }
            interface DmlStatistics {
                deletedRowCount?: string | null | undefined;
                dmlMode?: "DML_MODE_UNSPECIFIED" | "COARSE_GRAINED_DML" | "FINE_GRAINED_DML" | null | undefined;
                fineGrainedDmlUnusedReason?:
                    | "FINE_GRAINED_DML_UNUSED_REASON_UNSPECIFIED"
                    | "MAX_PARTITION_SIZE_EXCEEDED"
                    | "TABLE_NOT_ENROLLED"
                    | "DML_IN_MULTI_STATEMENT_TRANSACTION"
                    | null
                    | undefined;
                insertedRowCount?: string | null | undefined;
                updatedRowCount?: string | null | undefined;
            }
            interface DoubleCandidates {
                candidates?: Array<number> | null | undefined;
            }
            interface DoubleHparamSearchSpace {
                candidates?: BigQuery.Schema.DoubleCandidates | null | undefined;
                range?: BigQuery.Schema.DoubleRange | null | undefined;
            }
            interface DoubleRange {
                max?: number | null | undefined;
                min?: number | null | undefined;
            }
            interface EncryptionConfiguration {
                kmsKeyName?: string | null | undefined;
            }
            interface EndpointGenAiStats {
                cacheTokensDetails?: BigQuery.Schema.ModalityTokenCount[] | null | undefined;
                candidatesTokensDetails?: BigQuery.Schema.ModalityTokenCount[] | null | undefined;
                endpoint?: string | null | undefined;
                promptTokensDetails?: BigQuery.Schema.ModalityTokenCount[] | null | undefined;
                thoughtsTokenCount?: string | null | undefined;
                trafficType?: "TRAFFIC_TYPE_UNSPECIFIED" | "ON_DEMAND" | "PROVISIONED_THROUGHPUT" | null | undefined;
            }
            interface Entry {
                itemCount?: string | null | undefined;
                predictedLabel?: string | null | undefined;
            }
            interface ErrorProto {
                debugInfo?: string | null | undefined;
                location?: string | null | undefined;
                message?: string | null | undefined;
                reason?: string | null | undefined;
            }
            interface EvaluationMetrics {
                arimaForecastingMetrics?: BigQuery.Schema.ArimaForecastingMetrics | null | undefined;
                binaryClassificationMetrics?:
                    | BigQuery.Schema.BinaryClassificationMetrics
                    | null
                    | undefined;
                clusteringMetrics?: BigQuery.Schema.ClusteringMetrics | null | undefined;
                dimensionalityReductionMetrics?:
                    | BigQuery.Schema.DimensionalityReductionMetrics
                    | null
                    | undefined;
                multiClassClassificationMetrics?:
                    | BigQuery.Schema.MultiClassClassificationMetrics
                    | null
                    | undefined;
                rankingMetrics?: BigQuery.Schema.RankingMetrics | null | undefined;
                regressionMetrics?: BigQuery.Schema.RegressionMetrics | null | undefined;
            }
            interface ExplainQueryStage {
                completedParallelInputs?: string | null | undefined;
                computeMode?: "COMPUTE_MODE_UNSPECIFIED" | "BIGQUERY" | "BI_ENGINE" | null | undefined;
                computeMsAvg?: string | null | undefined;
                computeMsMax?: string | null | undefined;
                computeRatioAvg?: number | null | undefined;
                computeRatioMax?: number | null | undefined;
                endMs?: string | null | undefined;
                id?: string | null | undefined;
                inputStages?: Array<string> | null | undefined;
                name?: string | null | undefined;
                parallelInputs?: string | null | undefined;
                readMsAvg?: string | null | undefined;
                readMsMax?: string | null | undefined;
                readRatioAvg?: number | null | undefined;
                readRatioMax?: number | null | undefined;
                recordsRead?: string | null | undefined;
                recordsWritten?: string | null | undefined;
                shuffleOutputBytes?: string | null | undefined;
                shuffleOutputBytesSpilled?: string | null | undefined;
                slotMs?: string | null | undefined;
                startMs?: string | null | undefined;
                status?: string | null | undefined;
                steps?: BigQuery.Schema.ExplainQueryStep[] | null | undefined;
                waitMsAvg?: string | null | undefined;
                waitMsMax?: string | null | undefined;
                waitRatioAvg?: number | null | undefined;
                waitRatioMax?: number | null | undefined;
                writeMsAvg?: string | null | undefined;
                writeMsMax?: string | null | undefined;
                writeRatioAvg?: number | null | undefined;
                writeRatioMax?: number | null | undefined;
            }
            interface ExplainQueryStep {
                kind?: string | null | undefined;
                substeps?: Array<string> | null | undefined;
            }
            interface Explanation {
                attribution?: number | null | undefined;
                featureName?: string | null | undefined;
            }
            interface ExportDataStatistics {
                fileCount?: string | null | undefined;
                rowCount?: string | null | undefined;
            }
            interface Expr {
                description?: string | null | undefined;
                expression?: string | null | undefined;
                location?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface ExternalCatalogDatasetOptions {
                defaultStorageLocationUri?: string | null | undefined;
                parameters?: Record<string, string> | null | undefined;
            }
            interface ExternalCatalogTableOptions {
                connectionId?: string | null | undefined;
                parameters?: Record<string, string> | null | undefined;
                storageDescriptor?: BigQuery.Schema.StorageDescriptor | null | undefined;
            }
            interface ExternalDataConfiguration {
                autodetect?: boolean | null | undefined;
                avroOptions?: BigQuery.Schema.AvroOptions | null | undefined;
                bigtableOptions?: BigQuery.Schema.BigtableOptions | null | undefined;
                compression?: string | null | undefined;
                connectionId?: string | null | undefined;
                csvOptions?: BigQuery.Schema.CsvOptions | null | undefined;
                dateFormat?: string | null | undefined;
                datetimeFormat?: string | null | undefined;
                decimalTargetTypes?:
                    | Array<"DECIMAL_TARGET_TYPE_UNSPECIFIED" | "NUMERIC" | "BIGNUMERIC" | "STRING">
                    | null
                    | undefined;
                fileSetSpecType?:
                    | "FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH"
                    | "FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST"
                    | null
                    | undefined;
                googleSheetsOptions?: BigQuery.Schema.GoogleSheetsOptions | null | undefined;
                hivePartitioningOptions?: BigQuery.Schema.HivePartitioningOptions | null | undefined;
                ignoreUnknownValues?: boolean | null | undefined;
                jsonExtension?: "JSON_EXTENSION_UNSPECIFIED" | "GEOJSON" | null | undefined;
                jsonOptions?: BigQuery.Schema.JsonOptions | null | undefined;
                maxBadRecords?: number | null | undefined;
                metadataCacheMode?: "METADATA_CACHE_MODE_UNSPECIFIED" | "AUTOMATIC" | "MANUAL" | null | undefined;
                objectMetadata?: "OBJECT_METADATA_UNSPECIFIED" | "DIRECTORY" | "SIMPLE" | null | undefined;
                parquetOptions?: BigQuery.Schema.ParquetOptions | null | undefined;
                referenceFileSchemaUri?: string | null | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                sourceFormat?: string | null | undefined;
                sourceUris?: Array<string> | null | undefined;
                timeFormat?: string | null | undefined;
                timestampFormat?: string | null | undefined;
                timestampTargetPrecision?: Array<number> | null | undefined;
                timeZone?: string | null | undefined;
            }
            interface ExternalDatasetReference {
                connection?: string | null | undefined;
                externalSource?: string | null | undefined;
            }
            interface ExternalRuntimeOptions {
                containerCpu?: number | null | undefined;
                containerMemory?: string | null | undefined;
                containerRequestConcurrency?: string | null | undefined;
                maxBatchingRows?: string | null | undefined;
                runtimeConnection?: string | null | undefined;
                runtimeVersion?: string | null | undefined;
                volumeMounts?: BigQuery.Schema.ExternalVolumeMount[] | null | undefined;
            }
            interface ExternalServiceCost {
                billingMethod?: string | null | undefined;
                bytesBilled?: string | null | undefined;
                bytesProcessed?: string | null | undefined;
                externalService?: string | null | undefined;
                reservedSlotCount?: string | null | undefined;
                slotMs?: string | null | undefined;
            }
            interface ExternalVolumeMount {
                mountPath?: string | null | undefined;
                sourcePath?: string | null | undefined;
            }
            interface FeatureValue {
                categoricalValue?: BigQuery.Schema.CategoricalValue | null | undefined;
                featureColumn?: string | null | undefined;
                numericalValue?: number | null | undefined;
            }
            interface ForeignTypeInfo {
                typeSystem?: "TYPE_SYSTEM_UNSPECIFIED" | "HIVE" | null | undefined;
            }
            interface ForeignViewDefinition {
                dialect?: string | null | undefined;
                query?: string | null | undefined;
            }
            interface GenAiErrorStats {
                errors?: Array<string> | null | undefined;
            }
            interface GenAiFunctionCacheStats {
                numCacheHitRows?: string | null | undefined;
            }
            interface GenAiFunctionCostOptimizationStats {
                message?: string | null | undefined;
                numCostOptimizedRows?: string | null | undefined;
            }
            interface GenAiFunctionErrorStats {
                errors?: Array<string> | null | undefined;
                numFailedRows?: string | null | undefined;
            }
            interface GenAiFunctionStats {
                cacheStats?: BigQuery.Schema.GenAiFunctionCacheStats | null | undefined;
                costOptimizationStats?:
                    | BigQuery.Schema.GenAiFunctionCostOptimizationStats
                    | null
                    | undefined;
                errorStats?: BigQuery.Schema.GenAiFunctionErrorStats | null | undefined;
                functionName?: string | null | undefined;
                numProcessedRows?: string | null | undefined;
                prompt?: string | null | undefined;
            }
            interface GenAiStats {
                endpointStats?: BigQuery.Schema.EndpointGenAiStats[] | null | undefined;
                errorStats?: BigQuery.Schema.GenAiErrorStats | null | undefined;
                functionStats?: BigQuery.Schema.GenAiFunctionStats[] | null | undefined;
            }
            interface GeneratedColumn {
                generatedExpressionInfo?: BigQuery.Schema.GeneratedExpressionInfo | null | undefined;
                generatedMode?:
                    | "GENERATED_MODE_UNSPECIFIED"
                    | "GENERATED_ALWAYS"
                    | "GENERATED_BY_DEFAULT"
                    | null
                    | undefined;
            }
            interface GeneratedExpressionInfo {
                asynchronous?: boolean | null | undefined;
                generationExpression?: string | null | undefined;
                stored?: boolean | null | undefined;
            }
            interface GetIamPolicyRequest {
                options?: BigQuery.Schema.GetPolicyOptions | null | undefined;
            }
            interface GetPolicyOptions {
                requestedPolicyVersion?: number | null | undefined;
            }
            interface GetQueryResultsResponse {
                cacheHit?: boolean | null | undefined;
                errors?: BigQuery.Schema.ErrorProto[] | null | undefined;
                etag?: string | null | undefined;
                jobComplete?: boolean | null | undefined;
                jobReference?: BigQuery.Schema.JobReference | null | undefined;
                kind?: string | null | undefined;
                numDmlAffectedRows?: string | null | undefined;
                pageToken?: string | null | undefined;
                rows?: BigQuery.Schema.TableRow[] | null | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                totalBytesProcessed?: string | null | undefined;
                totalRows?: string | null | undefined;
            }
            interface GetServiceAccountResponse {
                email?: string | null | undefined;
                kind?: string | null | undefined;
            }
            interface GlobalExplanation {
                classLabel?: string | null | undefined;
                explanations?: BigQuery.Schema.Explanation[] | null | undefined;
            }
            interface GoogleSheetsOptions {
                range?: string | null | undefined;
                skipLeadingRows?: string | null | undefined;
            }
            interface HighCardinalityJoin {
                leftRows?: string | null | undefined;
                outputRows?: string | null | undefined;
                rightRows?: string | null | undefined;
                stepIndex?: number | null | undefined;
            }
            interface HivePartitioningOptions {
                fields?: Array<string> | null | undefined;
                mode?: string | null | undefined;
                requirePartitionFilter?: boolean | null | undefined;
                sourceUriPrefix?: string | null | undefined;
            }
            interface HparamSearchSpaces {
                activationFn?: BigQuery.Schema.StringHparamSearchSpace | null | undefined;
                batchSize?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                boosterType?: BigQuery.Schema.StringHparamSearchSpace | null | undefined;
                colsampleBylevel?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                colsampleBynode?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                colsampleBytree?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                dartNormalizeType?: BigQuery.Schema.StringHparamSearchSpace | null | undefined;
                dropout?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                hiddenUnits?: BigQuery.Schema.IntArrayHparamSearchSpace | null | undefined;
                l1Reg?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                l2Reg?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                learnRate?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                maxTreeDepth?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                minSplitLoss?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                minTreeChildWeight?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                numClusters?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                numFactors?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                numParallelTree?: BigQuery.Schema.IntHparamSearchSpace | null | undefined;
                optimizer?: BigQuery.Schema.StringHparamSearchSpace | null | undefined;
                subsample?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
                treeMethod?: BigQuery.Schema.StringHparamSearchSpace | null | undefined;
                walsAlpha?: BigQuery.Schema.DoubleHparamSearchSpace | null | undefined;
            }
            interface HparamTuningTrial {
                endTimeMs?: string | null | undefined;
                errorMessage?: string | null | undefined;
                evalLoss?: number | null | undefined;
                evaluationMetrics?: BigQuery.Schema.EvaluationMetrics | null | undefined;
                hparams?: BigQuery.Schema.TrainingOptions | null | undefined;
                hparamTuningEvaluationMetrics?: BigQuery.Schema.EvaluationMetrics | null | undefined;
                startTimeMs?: string | null | undefined;
                status?:
                    | "TRIAL_STATUS_UNSPECIFIED"
                    | "NOT_STARTED"
                    | "RUNNING"
                    | "SUCCEEDED"
                    | "FAILED"
                    | "INFEASIBLE"
                    | "STOPPED_EARLY"
                    | null
                    | undefined;
                trainingLoss?: number | null | undefined;
                trialId?: string | null | undefined;
            }
            interface IncrementalResultStats {
                disabledReason?: "DISABLED_REASON_UNSPECIFIED" | "OTHER" | "UNSUPPORTED_OPERATOR" | null | undefined;
                disabledReasonDetails?: string | null | undefined;
                firstIncrementalRowTime?: string | null | undefined;
                incrementalRowCount?: string | null | undefined;
                lastIncrementalRowTime?: string | null | undefined;
                resultSetLastModifyTime?: string | null | undefined;
                resultSetLastReplaceTime?: string | null | undefined;
            }
            interface IndexPruningStats {
                baseTable?: BigQuery.Schema.TableReference | null | undefined;
                indexId?: string | null | undefined;
                postIndexPruningParallelInputCount?: string | null | undefined;
                preIndexPruningParallelInputCount?: string | null | undefined;
            }
            interface IndexUnusedReason {
                baseTable?: BigQuery.Schema.TableReference | null | undefined;
                code?:
                    | "CODE_UNSPECIFIED"
                    | "INDEX_CONFIG_NOT_AVAILABLE"
                    | "PENDING_INDEX_CREATION"
                    | "BASE_TABLE_TRUNCATED"
                    | "INDEX_CONFIG_MODIFIED"
                    | "TIME_TRAVEL_QUERY"
                    | "NO_PRUNING_POWER"
                    | "UNINDEXED_SEARCH_FIELDS"
                    | "UNSUPPORTED_SEARCH_PATTERN"
                    | "OPTIMIZED_WITH_MATERIALIZED_VIEW"
                    | "SECURED_BY_DATA_MASKING"
                    | "MISMATCHED_TEXT_ANALYZER"
                    | "BASE_TABLE_TOO_SMALL"
                    | "BASE_TABLE_TOO_LARGE"
                    | "ESTIMATED_PERFORMANCE_GAIN_TOO_LOW"
                    | "COLUMN_METADATA_INDEX_NOT_USED"
                    | "NOT_SUPPORTED_IN_STANDARD_EDITION"
                    | "INDEX_SUPPRESSED_BY_FUNCTION_OPTION"
                    | "QUERY_CACHE_HIT"
                    | "STALE_INDEX"
                    | "INTERNAL_ERROR"
                    | "OTHER_REASON"
                    | null
                    | undefined;
                indexName?: string | null | undefined;
                message?: string | null | undefined;
            }
            interface InputDataChange {
                recordsReadDiffPercentage?: number | null | undefined;
            }
            interface InstalledPackage {
                name?: string | null | undefined;
                sourceRepository?: string | null | undefined;
                version?: string | null | undefined;
            }
            interface IntArray {
                elements?: Array<string> | null | undefined;
            }
            interface IntArrayHparamSearchSpace {
                candidates?: BigQuery.Schema.IntArray[] | null | undefined;
            }
            interface IntCandidates {
                candidates?: Array<string> | null | undefined;
            }
            interface IntHparamSearchSpace {
                candidates?: BigQuery.Schema.IntCandidates | null | undefined;
                range?: BigQuery.Schema.IntRange | null | undefined;
            }
            interface IntRange {
                max?: string | null | undefined;
                min?: string | null | undefined;
            }
            interface IterationResult {
                arimaResult?: BigQuery.Schema.ArimaResult | null | undefined;
                clusterInfos?: BigQuery.Schema.ClusterInfo[] | null | undefined;
                durationMs?: string | null | undefined;
                evalLoss?: number | null | undefined;
                index?: number | null | undefined;
                learnRate?: number | null | undefined;
                principalComponentInfos?: BigQuery.Schema.PrincipalComponentInfo[] | null | undefined;
                trainingLoss?: number | null | undefined;
            }
            interface Job {
                configuration?: BigQuery.Schema.JobConfiguration | null | undefined;
                etag?: string | null | undefined;
                id?: string | null | undefined;
                jobCreationReason?: BigQuery.Schema.JobCreationReason | null | undefined;
                jobReference?: BigQuery.Schema.JobReference | null | undefined;
                kind?: string | null | undefined;
                principal_subject?: string | null | undefined;
                selfLink?: string | null | undefined;
                statistics?: BigQuery.Schema.JobStatistics | null | undefined;
                status?: BigQuery.Schema.JobStatus | null | undefined;
                user_email?: string | null | undefined;
            }
            interface JobCancelResponse {
                job?: BigQuery.Schema.Job | null | undefined;
                kind?: string | null | undefined;
            }
            interface JobConfiguration {
                copy?: BigQuery.Schema.JobConfigurationTableCopy | null | undefined;
                dryRun?: boolean | null | undefined;
                extract?: BigQuery.Schema.JobConfigurationExtract | null | undefined;
                jobTimeoutMs?: string | null | undefined;
                jobType?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                load?: BigQuery.Schema.JobConfigurationLoad | null | undefined;
                maxSlots?: number | null | undefined;
                query?: BigQuery.Schema.JobConfigurationQuery | null | undefined;
                reservation?: string | null | undefined;
            }
            interface JobConfigurationExtract {
                compression?: string | null | undefined;
                destinationFormat?: string | null | undefined;
                destinationUri?: string | null | undefined;
                destinationUris?: Array<string> | null | undefined;
                fieldDelimiter?: string | null | undefined;
                modelExtractOptions?: BigQuery.Schema.ModelExtractOptions | null | undefined;
                nativeGeographyExportEnabled?: boolean | null | undefined;
                printHeader?: boolean | null | undefined;
                secureContext?: BigQuery.Schema.SecureContext | null | undefined;
                sourceModel?: BigQuery.Schema.ModelReference | null | undefined;
                sourceTable?: BigQuery.Schema.TableReference | null | undefined;
                useAvroLogicalTypes?: boolean | null | undefined;
            }
            interface JobConfigurationLoad {
                allowJaggedRows?: boolean | null | undefined;
                allowQuotedNewlines?: boolean | null | undefined;
                autodetect?: boolean | null | undefined;
                clustering?: BigQuery.Schema.Clustering | null | undefined;
                columnNameCharacterMap?:
                    | "COLUMN_NAME_CHARACTER_MAP_UNSPECIFIED"
                    | "STRICT"
                    | "V1"
                    | "V2"
                    | null
                    | undefined;
                connectionProperties?: BigQuery.Schema.ConnectionProperty[] | null | undefined;
                copyFilesOnly?: boolean | null | undefined;
                createDisposition?: string | null | undefined;
                createSession?: boolean | null | undefined;
                dateFormat?: string | null | undefined;
                datetimeFormat?: string | null | undefined;
                decimalTargetTypes?:
                    | Array<"DECIMAL_TARGET_TYPE_UNSPECIFIED" | "NUMERIC" | "BIGNUMERIC" | "STRING">
                    | null
                    | undefined;
                destinationEncryptionConfiguration?:
                    | BigQuery.Schema.EncryptionConfiguration
                    | null
                    | undefined;
                destinationTable?: BigQuery.Schema.TableReference | null | undefined;
                destinationTableProperties?: BigQuery.Schema.DestinationTableProperties | null | undefined;
                encoding?: string | null | undefined;
                fieldDelimiter?: string | null | undefined;
                fileSetSpecType?:
                    | "FILE_SET_SPEC_TYPE_FILE_SYSTEM_MATCH"
                    | "FILE_SET_SPEC_TYPE_NEW_LINE_DELIMITED_MANIFEST"
                    | null
                    | undefined;
                hivePartitioningOptions?: BigQuery.Schema.HivePartitioningOptions | null | undefined;
                ignoreUnknownValues?: boolean | null | undefined;
                jsonExtension?: "JSON_EXTENSION_UNSPECIFIED" | "GEOJSON" | null | undefined;
                maxBadRecords?: number | null | undefined;
                nullMarker?: string | null | undefined;
                nullMarkers?: Array<string> | null | undefined;
                parquetOptions?: BigQuery.Schema.ParquetOptions | null | undefined;
                preserveAsciiControlCharacters?: boolean | null | undefined;
                projectionFields?: Array<string> | null | undefined;
                quote?: string | null | undefined;
                rangePartitioning?: BigQuery.Schema.RangePartitioning | null | undefined;
                referenceFileSchemaUri?: string | null | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                schemaInline?: string | null | undefined;
                schemaInlineFormat?: string | null | undefined;
                schemaUpdateOptions?: Array<string> | null | undefined;
                skipLeadingRows?: number | null | undefined;
                sourceColumnMatch?: "SOURCE_COLUMN_MATCH_UNSPECIFIED" | "POSITION" | "NAME" | null | undefined;
                sourceFormat?: string | null | undefined;
                sourceUris?: Array<string> | null | undefined;
                timeFormat?: string | null | undefined;
                timePartitioning?: BigQuery.Schema.TimePartitioning | null | undefined;
                timestampFormat?: string | null | undefined;
                timestampTargetPrecision?: Array<number> | null | undefined;
                timeZone?: string | null | undefined;
                useAvroLogicalTypes?: boolean | null | undefined;
                writeDisposition?: string | null | undefined;
            }
            interface JobConfigurationQuery {
                allowLargeResults?: boolean | null | undefined;
                clustering?: BigQuery.Schema.Clustering | null | undefined;
                connectionProperties?: BigQuery.Schema.ConnectionProperty[] | null | undefined;
                continuous?: boolean | null | undefined;
                createDisposition?: string | null | undefined;
                createSession?: boolean | null | undefined;
                defaultDataset?: BigQuery.Schema.DatasetReference | null | undefined;
                destinationEncryptionConfiguration?:
                    | BigQuery.Schema.EncryptionConfiguration
                    | null
                    | undefined;
                destinationTable?: BigQuery.Schema.TableReference | null | undefined;
                flattenResults?: boolean | null | undefined;
                maximumBillingTier?: number | null | undefined;
                maximumBytesBilled?: string | null | undefined;
                parameterMode?: string | null | undefined;
                preserveNulls?: boolean | null | undefined;
                priority?: string | null | undefined;
                query?: string | null | undefined;
                queryParameters?: BigQuery.Schema.QueryParameter[] | null | undefined;
                rangePartitioning?: BigQuery.Schema.RangePartitioning | null | undefined;
                schemaUpdateOptions?: Array<string> | null | undefined;
                scriptOptions?: BigQuery.Schema.ScriptOptions | null | undefined;
                secureContext?: BigQuery.Schema.SecureContext | null | undefined;
                systemVariables?: BigQuery.Schema.SystemVariables | null | undefined;
                tableDefinitions?:
                    | Record<string, BigQuery.Schema.ExternalDataConfiguration>
                    | null
                    | undefined;
                timePartitioning?: BigQuery.Schema.TimePartitioning | null | undefined;
                useLegacySql?: boolean | null | undefined;
                useQueryCache?: boolean | null | undefined;
                userDefinedFunctionResources?:
                    | BigQuery.Schema.UserDefinedFunctionResource[]
                    | null
                    | undefined;
                writeDisposition?: string | null | undefined;
                writeIncrementalResults?: boolean | null | undefined;
            }
            interface JobConfigurationTableCopy {
                createDisposition?: string | null | undefined;
                destinationEncryptionConfiguration?:
                    | BigQuery.Schema.EncryptionConfiguration
                    | null
                    | undefined;
                destinationExpirationTime?: string | null | undefined;
                destinationTable?: BigQuery.Schema.TableReference | null | undefined;
                operationType?:
                    | "OPERATION_TYPE_UNSPECIFIED"
                    | "COPY"
                    | "SNAPSHOT"
                    | "RESTORE"
                    | "CLONE"
                    | null
                    | undefined;
                recoverFromFailsafeStorage?: boolean | null | undefined;
                sourceTable?: BigQuery.Schema.TableReference | null | undefined;
                sourceTables?: BigQuery.Schema.TableReference[] | null | undefined;
                writeDisposition?: string | null | undefined;
            }
            interface JobCreationReason {
                code?: "CODE_UNSPECIFIED" | "REQUESTED" | "LONG_RUNNING" | "LARGE_RESULTS" | "OTHER" | null | undefined;
            }
            interface JobList {
                etag?: string | null | undefined;
                jobs?:
                    | Array<{
                        configuration?: BigQuery.Schema.JobConfiguration | null | undefined;
                        errorResult?: BigQuery.Schema.ErrorProto | null | undefined;
                        id?: string | null | undefined;
                        jobReference?: BigQuery.Schema.JobReference | null | undefined;
                        kind?: string | null | undefined;
                        principal_subject?: string | null | undefined;
                        state?: string | null | undefined;
                        statistics?: BigQuery.Schema.JobStatistics | null | undefined;
                        status?: BigQuery.Schema.JobStatus | null | undefined;
                        user_email?: string | null | undefined;
                    }>
                    | null
                    | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
                unreachable?: Array<string> | null | undefined;
            }
            interface JobReference {
                jobId?: string | null | undefined;
                location?: string | null | undefined;
                projectId?: string | null | undefined;
            }
            interface JobStatistics {
                completionRatio?: number | null | undefined;
                copy?: BigQuery.Schema.JobStatistics5 | null | undefined;
                creationTime?: string | null | undefined;
                dataMaskingStatistics?: BigQuery.Schema.DataMaskingStatistics | null | undefined;
                edition?:
                    | "RESERVATION_EDITION_UNSPECIFIED"
                    | "STANDARD"
                    | "ENTERPRISE"
                    | "ENTERPRISE_PLUS"
                    | null
                    | undefined;
                endTime?: string | null | undefined;
                extract?: BigQuery.Schema.JobStatistics4 | null | undefined;
                finalExecutionDurationMs?: string | null | undefined;
                globalQueryRemoteRegions?: Array<string> | null | undefined;
                load?: BigQuery.Schema.JobStatistics3 | null | undefined;
                numChildJobs?: string | null | undefined;
                parentGlobalQueryJob?: BigQuery.Schema.JobReference | null | undefined;
                parentJobId?: string | null | undefined;
                query?: BigQuery.Schema.JobStatistics2 | null | undefined;
                quotaDeferments?: Array<string> | null | undefined;
                reservationGroupPath?: Array<string> | null | undefined;
                reservationUsage?:
                    | Array<{
                        name?: string | null | undefined;
                        slotMs?: string | null | undefined;
                    }>
                    | null
                    | undefined;
                reservation_id?: string | null | undefined;
                rowLevelSecurityStatistics?: BigQuery.Schema.RowLevelSecurityStatistics | null | undefined;
                scriptStatistics?: BigQuery.Schema.ScriptStatistics | null | undefined;
                sessionInfo?: BigQuery.Schema.SessionInfo | null | undefined;
                startTime?: string | null | undefined;
                totalBytesProcessed?: string | null | undefined;
                totalSlotMs?: string | null | undefined;
                transactionInfo?: BigQuery.Schema.TransactionInfo | null | undefined;
            }
            interface JobStatistics2 {
                biEngineStatistics?: BigQuery.Schema.BiEngineStatistics | null | undefined;
                billingTier?: number | null | undefined;
                cacheHit?: boolean | null | undefined;
                dclTargetDataset?: BigQuery.Schema.DatasetReference | null | undefined;
                dclTargetTable?: BigQuery.Schema.TableReference | null | undefined;
                dclTargetView?: BigQuery.Schema.TableReference | null | undefined;
                ddlAffectedRowAccessPolicyCount?: string | null | undefined;
                ddlDestinationTable?: BigQuery.Schema.TableReference | null | undefined;
                ddlOperationPerformed?: string | null | undefined;
                ddlTargetDataset?: BigQuery.Schema.DatasetReference | null | undefined;
                ddlTargetRoutine?: BigQuery.Schema.RoutineReference | null | undefined;
                ddlTargetRowAccessPolicy?: BigQuery.Schema.RowAccessPolicyReference | null | undefined;
                ddlTargetTable?: BigQuery.Schema.TableReference | null | undefined;
                dmlStats?: BigQuery.Schema.DmlStatistics | null | undefined;
                estimatedBytesProcessed?: string | null | undefined;
                exportDataStatistics?: BigQuery.Schema.ExportDataStatistics | null | undefined;
                externalServiceCosts?: BigQuery.Schema.ExternalServiceCost[] | null | undefined;
                genAiStats?: BigQuery.Schema.GenAiStats | null | undefined;
                incrementalResultStats?: BigQuery.Schema.IncrementalResultStats | null | undefined;
                loadQueryStatistics?: BigQuery.Schema.LoadQueryStatistics | null | undefined;
                materializedViewStatistics?: BigQuery.Schema.MaterializedViewStatistics | null | undefined;
                metadataCacheStatistics?: BigQuery.Schema.MetadataCacheStatistics | null | undefined;
                mlStatistics?: BigQuery.Schema.MlStatistics | null | undefined;
                modelTraining?: BigQuery.Schema.BigQueryModelTraining | null | undefined;
                modelTrainingCurrentIteration?: number | null | undefined;
                modelTrainingExpectedTotalIteration?: string | null | undefined;
                numDmlAffectedRows?: string | null | undefined;
                objectStorageStats?: BigQuery.Schema.ObjectStorageStats[] | null | undefined;
                performanceInsights?: BigQuery.Schema.PerformanceInsights | null | undefined;
                queryInfo?: BigQuery.Schema.QueryInfo | null | undefined;
                queryPlan?: BigQuery.Schema.ExplainQueryStage[] | null | undefined;
                referencedLogicalViews?: BigQuery.Schema.TableReference[] | null | undefined;
                referencedPropertyGraphs?: BigQuery.Schema.PropertyGraphReference[] | null | undefined;
                referencedRoutines?: BigQuery.Schema.RoutineReference[] | null | undefined;
                referencedTables?: BigQuery.Schema.TableReference[] | null | undefined;
                reservationUsage?:
                    | Array<{
                        name?: string | null | undefined;
                        slotMs?: string | null | undefined;
                    }>
                    | null
                    | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                searchIndexingStats?: BigQuery.Schema.SearchIndexingStats | null | undefined;
                searchStatistics?: BigQuery.Schema.SearchStatistics | null | undefined;
                sparkStatistics?: BigQuery.Schema.SparkStatistics | null | undefined;
                statementType?: string | null | undefined;
                timeline?: BigQuery.Schema.QueryTimelineSample[] | null | undefined;
                totalBytesBilled?: string | null | undefined;
                totalBytesProcessed?: string | null | undefined;
                totalBytesProcessedAccuracy?: string | null | undefined;
                totalPartitionsProcessed?: string | null | undefined;
                totalServicesSkuSlotMs?: string | null | undefined;
                totalSlotMs?: string | null | undefined;
                transferredBytes?: string | null | undefined;
                undeclaredQueryParameters?: BigQuery.Schema.QueryParameter[] | null | undefined;
                vectorSearchIndexingStats?: BigQuery.Schema.VectorSearchIndexingStats | null | undefined;
                vectorSearchStatistics?: BigQuery.Schema.VectorSearchStatistics | null | undefined;
            }
            interface JobStatistics3 {
                badRecords?: string | null | undefined;
                inputFileBytes?: string | null | undefined;
                inputFiles?: string | null | undefined;
                outputBytes?: string | null | undefined;
                outputRows?: string | null | undefined;
                timeline?: BigQuery.Schema.QueryTimelineSample[] | null | undefined;
            }
            interface JobStatistics4 {
                destinationUriFileCounts?: Array<string> | null | undefined;
                inputBytes?: string | null | undefined;
                timeline?: BigQuery.Schema.QueryTimelineSample[] | null | undefined;
            }
            interface JobStatistics5 {
                copiedLogicalBytes?: string | null | undefined;
                copiedRows?: string | null | undefined;
                remoteDestinationRegion?: string | null | undefined;
            }
            interface JobStatus {
                errorResult?: BigQuery.Schema.ErrorProto | null | undefined;
                errors?: BigQuery.Schema.ErrorProto[] | null | undefined;
                state?: string | null | undefined;
            }
            interface JoinRestrictionPolicy {
                joinAllowedColumns?: Array<string> | null | undefined;
                joinCondition?:
                    | "JOIN_CONDITION_UNSPECIFIED"
                    | "JOIN_ANY"
                    | "JOIN_ALL"
                    | "JOIN_NOT_REQUIRED"
                    | "JOIN_BLOCKED"
                    | null
                    | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface JsonObject {
            }
            interface JsonOptions {
                encoding?: string | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface JsonValue {
            }
            interface LinkedDatasetMetadata {
                linkState?: "LINK_STATE_UNSPECIFIED" | "LINKED" | "UNLINKED" | null | undefined;
            }
            interface LinkedDatasetSource {
                sourceDataset?: BigQuery.Schema.DatasetReference | null | undefined;
            }
            interface ListModelsResponse {
                models?: BigQuery.Schema.Model[] | null | undefined;
                nextPageToken?: string | null | undefined;
            }
            interface ListRoutinesResponse {
                nextPageToken?: string | null | undefined;
                routines?: BigQuery.Schema.Routine[] | null | undefined;
            }
            interface ListRowAccessPoliciesResponse {
                nextPageToken?: string | null | undefined;
                rowAccessPolicies?: BigQuery.Schema.RowAccessPolicy[] | null | undefined;
            }
            interface LoadQueryStatistics {
                badRecords?: string | null | undefined;
                bytesTransferred?: string | null | undefined;
                inputFileBytes?: string | null | undefined;
                inputFiles?: string | null | undefined;
                outputBytes?: string | null | undefined;
                outputRows?: string | null | undefined;
            }
            interface LocationMetadata {
                legacyLocationId?: string | null | undefined;
            }
            interface MaterializedView {
                chosen?: boolean | null | undefined;
                estimatedBytesSaved?: string | null | undefined;
                rejectedReason?:
                    | "REJECTED_REASON_UNSPECIFIED"
                    | "NO_DATA"
                    | "COST"
                    | "BASE_TABLE_TRUNCATED"
                    | "BASE_TABLE_DATA_CHANGE"
                    | "BASE_TABLE_PARTITION_EXPIRATION_CHANGE"
                    | "BASE_TABLE_EXPIRED_PARTITION"
                    | "BASE_TABLE_INCOMPATIBLE_METADATA_CHANGE"
                    | "TIME_ZONE"
                    | "OUT_OF_TIME_TRAVEL_WINDOW"
                    | "BASE_TABLE_FINE_GRAINED_SECURITY_POLICY"
                    | "BASE_TABLE_TOO_STALE"
                    | null
                    | undefined;
                tableReference?: BigQuery.Schema.TableReference | null | undefined;
            }
            interface MaterializedViewDefinition {
                allowNonIncrementalDefinition?: boolean | null | undefined;
                enableRefresh?: boolean | null | undefined;
                lastRefreshTime?: string | null | undefined;
                maxStaleness?: string | null | undefined;
                query?: string | null | undefined;
                refreshIntervalMs?: string | null | undefined;
            }
            interface MaterializedViewStatistics {
                materializedView?: BigQuery.Schema.MaterializedView[] | null | undefined;
            }
            interface MaterializedViewStatus {
                lastRefreshStatus?: BigQuery.Schema.ErrorProto | null | undefined;
                refreshWatermark?: string | null | undefined;
            }
            interface MetadataCacheStalenessInsight {
                avgPreviousStalenessMs?: string | null | undefined;
                stalenessPercentageIncrease?: number | null | undefined;
            }
            interface MetadataCacheStatistics {
                tableMetadataCacheUsage?: BigQuery.Schema.TableMetadataCacheUsage[] | null | undefined;
            }
            interface MlStatistics {
                hparamTrials?: BigQuery.Schema.HparamTuningTrial[] | null | undefined;
                iterationResults?: BigQuery.Schema.IterationResult[] | null | undefined;
                maxIterations?: string | null | undefined;
                modelType?:
                    | "MODEL_TYPE_UNSPECIFIED"
                    | "LINEAR_REGRESSION"
                    | "LOGISTIC_REGRESSION"
                    | "KMEANS"
                    | "MATRIX_FACTORIZATION"
                    | "DNN_CLASSIFIER"
                    | "TENSORFLOW"
                    | "DNN_REGRESSOR"
                    | "XGBOOST"
                    | "BOOSTED_TREE_REGRESSOR"
                    | "BOOSTED_TREE_CLASSIFIER"
                    | "ARIMA"
                    | "AUTOML_REGRESSOR"
                    | "AUTOML_CLASSIFIER"
                    | "PCA"
                    | "DNN_LINEAR_COMBINED_CLASSIFIER"
                    | "DNN_LINEAR_COMBINED_REGRESSOR"
                    | "AUTOENCODER"
                    | "ARIMA_PLUS"
                    | "ARIMA_PLUS_XREG"
                    | "RANDOM_FOREST_REGRESSOR"
                    | "RANDOM_FOREST_CLASSIFIER"
                    | "TENSORFLOW_LITE"
                    | "ONNX"
                    | "TRANSFORM_ONLY"
                    | "CONTRIBUTION_ANALYSIS"
                    | null
                    | undefined;
                trainingType?: "TRAINING_TYPE_UNSPECIFIED" | "SINGLE_TRAINING" | "HPARAM_TUNING" | null | undefined;
            }
            interface ModalityTokenCount {
                modality?:
                    | "MODALITY_UNSPECIFIED"
                    | "TEXT"
                    | "IMAGE"
                    | "VIDEO"
                    | "AUDIO"
                    | "DOCUMENT"
                    | null
                    | undefined;
                tokenCount?: string | null | undefined;
            }
            interface Model {
                bestTrialId?: string | null | undefined;
                creationTime?: string | null | undefined;
                defaultTrialId?: string | null | undefined;
                description?: string | null | undefined;
                encryptionConfiguration?: BigQuery.Schema.EncryptionConfiguration | null | undefined;
                etag?: string | null | undefined;
                expirationTime?: string | null | undefined;
                featureColumns?: BigQuery.Schema.StandardSqlField[] | null | undefined;
                friendlyName?: string | null | undefined;
                hparamSearchSpaces?: BigQuery.Schema.HparamSearchSpaces | null | undefined;
                hparamTrials?: BigQuery.Schema.HparamTuningTrial[] | null | undefined;
                labelColumns?: BigQuery.Schema.StandardSqlField[] | null | undefined;
                labels?: Record<string, string> | null | undefined;
                lastModifiedTime?: string | null | undefined;
                location?: string | null | undefined;
                modelReference?: BigQuery.Schema.ModelReference | null | undefined;
                modelType?:
                    | "MODEL_TYPE_UNSPECIFIED"
                    | "LINEAR_REGRESSION"
                    | "LOGISTIC_REGRESSION"
                    | "KMEANS"
                    | "MATRIX_FACTORIZATION"
                    | "DNN_CLASSIFIER"
                    | "TENSORFLOW"
                    | "DNN_REGRESSOR"
                    | "XGBOOST"
                    | "BOOSTED_TREE_REGRESSOR"
                    | "BOOSTED_TREE_CLASSIFIER"
                    | "ARIMA"
                    | "AUTOML_REGRESSOR"
                    | "AUTOML_CLASSIFIER"
                    | "PCA"
                    | "DNN_LINEAR_COMBINED_CLASSIFIER"
                    | "DNN_LINEAR_COMBINED_REGRESSOR"
                    | "AUTOENCODER"
                    | "ARIMA_PLUS"
                    | "ARIMA_PLUS_XREG"
                    | "RANDOM_FOREST_REGRESSOR"
                    | "RANDOM_FOREST_CLASSIFIER"
                    | "TENSORFLOW_LITE"
                    | "ONNX"
                    | "TRANSFORM_ONLY"
                    | "CONTRIBUTION_ANALYSIS"
                    | null
                    | undefined;
                optimalTrialIds?: Array<string> | null | undefined;
                remoteModelInfo?: BigQuery.Schema.RemoteModelInfo | null | undefined;
                trainingRuns?: BigQuery.Schema.TrainingRun[] | null | undefined;
                transformColumns?: BigQuery.Schema.TransformColumn[] | null | undefined;
            }
            interface ModelDefinition {
                modelOptions?:
                    | {
                        labels?: Array<string> | null | undefined;
                        lossType?: string | null | undefined;
                        modelType?: string | null | undefined;
                    }
                    | null
                    | undefined;
                trainingRuns?: BigQuery.Schema.BqmlTrainingRun[] | null | undefined;
            }
            interface ModelExtractOptions {
                trialId?: string | null | undefined;
            }
            interface ModelReference {
                datasetId?: string | null | undefined;
                modelId?: string | null | undefined;
                projectId?: string | null | undefined;
            }
            interface MultiClassClassificationMetrics {
                aggregateClassificationMetrics?:
                    | BigQuery.Schema.AggregateClassificationMetrics
                    | null
                    | undefined;
                confusionMatrixList?: BigQuery.Schema.ConfusionMatrix[] | null | undefined;
            }
            interface ObjectStorageStats {
                cacheBytesRead?: string | null | undefined;
                cloudProvider?: "CLOUD_PROVIDER_UNSPECIFIED" | "GCP" | "AWS" | "AZURE" | null | undefined;
                objectStorageBytesRead?: string | null | undefined;
            }
            interface ParquetOptions {
                enableListInference?: boolean | null | undefined;
                enumAsString?: boolean | null | undefined;
                mapTargetType?: "MAP_TARGET_TYPE_UNSPECIFIED" | "ARRAY_OF_STRUCT" | null | undefined;
            }
            interface PartitionedColumn {
                field?: string | null | undefined;
            }
            interface PartitioningDefinition {
                partitionedColumn?: BigQuery.Schema.PartitionedColumn[] | null | undefined;
            }
            interface PartitionSkew {
                skewSources?: BigQuery.Schema.SkewSource[] | null | undefined;
            }
            interface PerformanceInsights {
                avgPreviousExecutionMs?: string | null | undefined;
                stagePerformanceChangeInsights?:
                    | BigQuery.Schema.StagePerformanceChangeInsight[]
                    | null
                    | undefined;
                stagePerformanceStandaloneInsights?:
                    | BigQuery.Schema.StagePerformanceStandaloneInsight[]
                    | null
                    | undefined;
                tableChangeInsights?: BigQuery.Schema.TableChangeInsight[] | null | undefined;
            }
            interface Policy {
                auditConfigs?: BigQuery.Schema.AuditConfig[] | null | undefined;
                bindings?: BigQuery.Schema.Binding[] | null | undefined;
                etag?: string | null | undefined;
                version?: number | null | undefined;
            }
            interface PrincipalComponentInfo {
                cumulativeExplainedVarianceRatio?: number | null | undefined;
                explainedVariance?: number | null | undefined;
                explainedVarianceRatio?: number | null | undefined;
                principalComponentId?: string | null | undefined;
            }
            interface PrivacyPolicy {
                aggregationThresholdPolicy?: BigQuery.Schema.AggregationThresholdPolicy | null | undefined;
                differentialPrivacyPolicy?: BigQuery.Schema.DifferentialPrivacyPolicy | null | undefined;
                joinRestrictionPolicy?: BigQuery.Schema.JoinRestrictionPolicy | null | undefined;
            }
            interface ProjectList {
                etag?: string | null | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
                projects?:
                    | Array<{
                        friendlyName?: string | null | undefined;
                        id?: string | null | undefined;
                        kind?: string | null | undefined;
                        numericId?: string | null | undefined;
                        projectReference?: BigQuery.Schema.ProjectReference | null | undefined;
                    }>
                    | null
                    | undefined;
                totalItems?: number | null | undefined;
            }
            interface ProjectReference {
                projectId?: string | null | undefined;
            }
            interface PropertyGraphReference {
                datasetId?: string | null | undefined;
                projectId?: string | null | undefined;
                propertyGraphId?: string | null | undefined;
            }
            interface PruningStats {
                postCmetaPruningParallelInputCount?: string | null | undefined;
                postCmetaPruningPartitionCount?: string | null | undefined;
                preCmetaPruningParallelInputCount?: string | null | undefined;
            }
            interface PythonOptions {
                buildConnection?: string | null | undefined;
                entryPoint?: string | null | undefined;
                extraPackageRepositories?: Array<string> | null | undefined;
                packages?: Array<string> | null | undefined;
            }
            interface QueryInfo {
                optimizationDetails?: Record<string, any> | null | undefined;
            }
            interface QueryParameter {
                name?: string | null | undefined;
                parameterType?: BigQuery.Schema.QueryParameterType | null | undefined;
                parameterValue?: BigQuery.Schema.QueryParameterValue | null | undefined;
            }
            interface QueryParameterType {
                arrayType?: BigQuery.Schema.QueryParameterType | null | undefined;
                rangeElementType?: BigQuery.Schema.QueryParameterType | null | undefined;
                structTypes?:
                    | Array<{
                        description?: string | null | undefined;
                        name?: string | null | undefined;
                        type?: BigQuery.Schema.QueryParameterType | null | undefined;
                    }>
                    | null
                    | undefined;
                timestampPrecision?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface QueryParameterValue {
                arrayValues?: BigQuery.Schema.QueryParameterValue[] | null | undefined;
                rangeValue?: BigQuery.Schema.RangeValue | null | undefined;
                structValues?: Record<string, BigQuery.Schema.QueryParameterValue> | null | undefined;
                value?: string | null | undefined;
            }
            interface QueryRequest {
                arrowSerializationOptions?: BigQuery.Schema.ArrowSerializationOptions | null | undefined;
                connectionProperties?: BigQuery.Schema.ConnectionProperty[] | null | undefined;
                continuous?: boolean | null | undefined;
                createSession?: boolean | null | undefined;
                defaultDataset?: BigQuery.Schema.DatasetReference | null | undefined;
                destinationEncryptionConfiguration?:
                    | BigQuery.Schema.EncryptionConfiguration
                    | null
                    | undefined;
                dryRun?: boolean | null | undefined;
                formatOptions?: BigQuery.Schema.DataFormatOptions | null | undefined;
                jobCreationMode?:
                    | "JOB_CREATION_MODE_UNSPECIFIED"
                    | "JOB_CREATION_REQUIRED"
                    | "JOB_CREATION_OPTIONAL"
                    | null
                    | undefined;
                jobTimeoutMs?: string | null | undefined;
                kind?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                location?: string | null | undefined;
                maximumBytesBilled?: string | null | undefined;
                maxResults?: number | null | undefined;
                maxSlots?: number | null | undefined;
                parameterMode?: string | null | undefined;
                preserveNulls?: boolean | null | undefined;
                query?: string | null | undefined;
                queryParameters?: BigQuery.Schema.QueryParameter[] | null | undefined;
                queryResultsFormat?:
                    | "QUERY_RESULTS_FORMAT_UNSPECIFIED"
                    | "STRUCT_ENCODING"
                    | "ARROW"
                    | null
                    | undefined;
                requestId?: string | null | undefined;
                reservation?: string | null | undefined;
                secureContext?: BigQuery.Schema.SecureContext | null | undefined;
                timeoutMs?: number | null | undefined;
                useLegacySql?: boolean | null | undefined;
                useQueryCache?: boolean | null | undefined;
                writeIncrementalResults?: boolean | null | undefined;
            }
            interface QueryResponse {
                arrowRecordBatch?: BigQuery.Schema.ArrowRecordBatch | null | undefined;
                arrowSchema?: BigQuery.Schema.ArrowSchema | null | undefined;
                cacheHit?: boolean | null | undefined;
                creationTime?: string | null | undefined;
                dmlStats?: BigQuery.Schema.DmlStatistics | null | undefined;
                endTime?: string | null | undefined;
                errors?: BigQuery.Schema.ErrorProto[] | null | undefined;
                jobComplete?: boolean | null | undefined;
                jobCreationReason?: BigQuery.Schema.JobCreationReason | null | undefined;
                jobReference?: BigQuery.Schema.JobReference | null | undefined;
                kind?: string | null | undefined;
                location?: string | null | undefined;
                numDmlAffectedRows?: string | null | undefined;
                pageRowCount?: string | null | undefined;
                pageToken?: string | null | undefined;
                queryId?: string | null | undefined;
                rows?: BigQuery.Schema.TableRow[] | null | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                sessionInfo?: BigQuery.Schema.SessionInfo | null | undefined;
                startTime?: string | null | undefined;
                statementType?: string | null | undefined;
                totalBytesBilled?: string | null | undefined;
                totalBytesProcessed?: string | null | undefined;
                totalRows?: string | null | undefined;
                totalSlotMs?: string | null | undefined;
            }
            interface QueryTimelineSample {
                activeUnits?: string | null | undefined;
                completedUnits?: string | null | undefined;
                elapsedMs?: string | null | undefined;
                estimatedRunnableUnits?: string | null | undefined;
                pendingUnits?: string | null | undefined;
                shuffleRamUsageRatio?: number | null | undefined;
                totalSlotMs?: string | null | undefined;
            }
            interface RangePartitioning {
                field?: string | null | undefined;
                range?:
                    | {
                        end?: string | null | undefined;
                        interval?: string | null | undefined;
                        start?: string | null | undefined;
                    }
                    | null
                    | undefined;
            }
            interface RangeValue {
                end?: BigQuery.Schema.QueryParameterValue | null | undefined;
                start?: BigQuery.Schema.QueryParameterValue | null | undefined;
            }
            interface RankingMetrics {
                averageRank?: number | null | undefined;
                meanAveragePrecision?: number | null | undefined;
                meanSquaredError?: number | null | undefined;
                normalizedDiscountedCumulativeGain?: number | null | undefined;
            }
            interface RegressionMetrics {
                meanAbsoluteError?: number | null | undefined;
                meanSquaredError?: number | null | undefined;
                meanSquaredLogError?: number | null | undefined;
                medianAbsoluteError?: number | null | undefined;
                rSquared?: number | null | undefined;
            }
            interface RemoteFunctionOptions {
                connection?: string | null | undefined;
                endpoint?: string | null | undefined;
                maxBatchingRows?: string | null | undefined;
                userDefinedContext?: Record<string, string> | null | undefined;
            }
            interface RemoteModelInfo {
                connection?: string | null | undefined;
                endpoint?: string | null | undefined;
                maxBatchingRows?: string | null | undefined;
                remoteModelVersion?: string | null | undefined;
                remoteServiceType?:
                    | "REMOTE_SERVICE_TYPE_UNSPECIFIED"
                    | "CLOUD_AI_TRANSLATE_V3"
                    | "CLOUD_AI_VISION_V1"
                    | "CLOUD_AI_NATURAL_LANGUAGE_V1"
                    | "CLOUD_AI_SPEECH_TO_TEXT_V2"
                    | null
                    | undefined;
                speechRecognizer?: string | null | undefined;
            }
            interface Replica {
                backfillCompletionTime?: string | null | undefined;
                creationTime?: string | null | undefined;
                failoverReservationUri?: string | null | undefined;
                id?: string | null | undefined;
                location?: string | null | undefined;
                primaryAssignmentCompletionTime?: string | null | undefined;
                primaryAssignmentTime?: string | null | undefined;
                replicaOptions?: BigQuery.Schema.ReplicaOptions | null | undefined;
                replicaState?:
                    | "REPLICA_STATE_UNSPECIFIED"
                    | "PRIMARY"
                    | "SECONDARY"
                    | "ASSIGNED_PRIMARY"
                    | "PREVIOUSLY_ASSIGNED_PRIMARY"
                    | "BACKFILLING"
                    | null
                    | undefined;
            }
            interface ReplicaOptions {
                defaultKmsKeyName?: string | null | undefined;
            }
            interface ResourcePolicyMember {
                iamPolicyNamePrincipal?: string | null | undefined;
                iamPolicyUidPrincipal?: string | null | undefined;
            }
            interface RestrictionConfig {
                type?: "RESTRICTION_TYPE_UNSPECIFIED" | "RESTRICTED_DATA_EGRESS" | null | undefined;
            }
            interface Routine {
                arguments?: BigQuery.Schema.Argument[] | null | undefined;
                buildStatus?: BigQuery.Schema.RoutineBuildStatus | null | undefined;
                creationTime?: string | null | undefined;
                dataGovernanceType?: "DATA_GOVERNANCE_TYPE_UNSPECIFIED" | "DATA_MASKING" | null | undefined;
                definitionBody?: string | null | undefined;
                description?: string | null | undefined;
                determinismLevel?:
                    | "DETERMINISM_LEVEL_UNSPECIFIED"
                    | "DETERMINISTIC"
                    | "NOT_DETERMINISTIC"
                    | null
                    | undefined;
                etag?: string | null | undefined;
                externalRuntimeOptions?: BigQuery.Schema.ExternalRuntimeOptions | null | undefined;
                importedLibraries?: Array<string> | null | undefined;
                language?:
                    | "LANGUAGE_UNSPECIFIED"
                    | "SQL"
                    | "JAVASCRIPT"
                    | "PYTHON"
                    | "JAVA"
                    | "SCALA"
                    | null
                    | undefined;
                lastModifiedTime?: string | null | undefined;
                pythonOptions?: BigQuery.Schema.PythonOptions | null | undefined;
                remoteFunctionOptions?: BigQuery.Schema.RemoteFunctionOptions | null | undefined;
                returnTableType?: BigQuery.Schema.StandardSqlTableType | null | undefined;
                returnType?: BigQuery.Schema.StandardSqlDataType | null | undefined;
                routineReference?: BigQuery.Schema.RoutineReference | null | undefined;
                routineType?:
                    | "ROUTINE_TYPE_UNSPECIFIED"
                    | "SCALAR_FUNCTION"
                    | "PROCEDURE"
                    | "TABLE_VALUED_FUNCTION"
                    | "AGGREGATE_FUNCTION"
                    | null
                    | undefined;
                securityMode?: "SECURITY_MODE_UNSPECIFIED" | "DEFINER" | "INVOKER" | null | undefined;
                sparkOptions?: BigQuery.Schema.SparkOptions | null | undefined;
                strictMode?: boolean | null | undefined;
            }
            interface RoutineBuildStatus {
                buildDuration?: string | null | undefined;
                buildState?: "BUILD_STATE_UNSPECIFIED" | "IN_PROGRESS" | "SUCCEEDED" | "FAILED" | null | undefined;
                buildStateUpdateTime?: string | null | undefined;
                errorResult?: BigQuery.Schema.ErrorProto | null | undefined;
                imageSizeBytes?: string | null | undefined;
                installedPackages?: BigQuery.Schema.InstalledPackage[] | null | undefined;
            }
            interface RoutineReference {
                datasetId?: string | null | undefined;
                projectId?: string | null | undefined;
                routineId?: string | null | undefined;
            }
            interface Row {
                actualLabel?: string | null | undefined;
                entries?: BigQuery.Schema.Entry[] | null | undefined;
            }
            interface RowAccessPolicy {
                creationTime?: string | null | undefined;
                etag?: string | null | undefined;
                filterPredicate?: string | null | undefined;
                grantees?: Array<string> | null | undefined;
                lastModifiedTime?: string | null | undefined;
                rowAccessPolicyReference?: BigQuery.Schema.RowAccessPolicyReference | null | undefined;
            }
            interface RowAccessPolicyReference {
                datasetId?: string | null | undefined;
                policyId?: string | null | undefined;
                projectId?: string | null | undefined;
                tableId?: string | null | undefined;
            }
            interface RowLevelSecurityStatistics {
                rowLevelSecurityApplied?: boolean | null | undefined;
            }
            interface ScriptOptions {
                keyResultStatement?:
                    | "KEY_RESULT_STATEMENT_KIND_UNSPECIFIED"
                    | "LAST"
                    | "FIRST_SELECT"
                    | null
                    | undefined;
                statementByteBudget?: string | null | undefined;
                statementTimeoutMs?: string | null | undefined;
            }
            interface ScriptStackFrame {
                endColumn?: number | null | undefined;
                endLine?: number | null | undefined;
                procedureId?: string | null | undefined;
                startColumn?: number | null | undefined;
                startLine?: number | null | undefined;
                text?: string | null | undefined;
            }
            interface ScriptStatistics {
                evaluationKind?: "EVALUATION_KIND_UNSPECIFIED" | "STATEMENT" | "EXPRESSION" | null | undefined;
                stackFrames?: BigQuery.Schema.ScriptStackFrame[] | null | undefined;
            }
            interface SearchIndexingStats {
                baseTable?: BigQuery.Schema.TableReference | null | undefined;
                indexName?: string | null | undefined;
            }
            interface SearchStatistics {
                indexPruningStats?: BigQuery.Schema.IndexPruningStats[] | null | undefined;
                indexUnusedReasons?: BigQuery.Schema.IndexUnusedReason[] | null | undefined;
                indexUsageMode?:
                    | "INDEX_USAGE_MODE_UNSPECIFIED"
                    | "UNUSED"
                    | "PARTIALLY_USED"
                    | "FULLY_USED"
                    | null
                    | undefined;
            }
            interface SecureContext {
                secureParameterEntries?: Record<string, any> | null | undefined;
            }
            interface SerDeInfo {
                name?: string | null | undefined;
                parameters?: Record<string, string> | null | undefined;
                serializationLibrary?: string | null | undefined;
            }
            interface SessionInfo {
                sessionId?: string | null | undefined;
            }
            interface SetIamPolicyRequest {
                policy?: BigQuery.Schema.Policy | null | undefined;
                updateMask?: string | null | undefined;
            }
            interface SkewSource {
                outputBytesMax?: string | null | undefined;
                outputBytesMedian?: string | null | undefined;
                outputBytesP95?: string | null | undefined;
                stageId?: string | null | undefined;
            }
            interface SnapshotDefinition {
                baseTableReference?: BigQuery.Schema.TableReference | null | undefined;
                snapshotTime?: string | null | undefined;
            }
            interface SparkLoggingInfo {
                projectId?: string | null | undefined;
                resourceType?: string | null | undefined;
            }
            interface SparkOptions {
                archiveUris?: Array<string> | null | undefined;
                connection?: string | null | undefined;
                containerImage?: string | null | undefined;
                fileUris?: Array<string> | null | undefined;
                jarUris?: Array<string> | null | undefined;
                mainClass?: string | null | undefined;
                mainFileUri?: string | null | undefined;
                properties?: Record<string, string> | null | undefined;
                pyFileUris?: Array<string> | null | undefined;
                runtimeVersion?: string | null | undefined;
            }
            interface SparkStatistics {
                endpoints?: Record<string, string> | null | undefined;
                gcsStagingBucket?: string | null | undefined;
                kmsKeyName?: string | null | undefined;
                loggingInfo?: BigQuery.Schema.SparkLoggingInfo | null | undefined;
                sparkJobId?: string | null | undefined;
                sparkJobLocation?: string | null | undefined;
            }
            interface StagePerformanceChangeInsight {
                inputDataChange?: BigQuery.Schema.InputDataChange | null | undefined;
                stageId?: string | null | undefined;
            }
            interface StagePerformanceStandaloneInsight {
                biEngineReasons?: BigQuery.Schema.BiEngineReason[] | null | undefined;
                highCardinalityJoins?: BigQuery.Schema.HighCardinalityJoin[] | null | undefined;
                insufficientShuffleQuota?: boolean | null | undefined;
                partitionSkew?: BigQuery.Schema.PartitionSkew | null | undefined;
                slotContention?: boolean | null | undefined;
                stageId?: string | null | undefined;
            }
            interface StandardSqlDataType {
                arrayElementType?: BigQuery.Schema.StandardSqlDataType | null | undefined;
                rangeElementType?: BigQuery.Schema.StandardSqlDataType | null | undefined;
                structType?: BigQuery.Schema.StandardSqlStructType | null | undefined;
                typeKind?:
                    | "TYPE_KIND_UNSPECIFIED"
                    | "INT64"
                    | "BOOL"
                    | "FLOAT64"
                    | "STRING"
                    | "BYTES"
                    | "TIMESTAMP"
                    | "DATE"
                    | "TIME"
                    | "DATETIME"
                    | "INTERVAL"
                    | "GEOGRAPHY"
                    | "NUMERIC"
                    | "BIGNUMERIC"
                    | "JSON"
                    | "ARRAY"
                    | "STRUCT"
                    | "RANGE"
                    | "UUID"
                    | null
                    | undefined;
            }
            interface StandardSqlField {
                name?: string | null | undefined;
                type?: BigQuery.Schema.StandardSqlDataType | null | undefined;
            }
            interface StandardSqlStructType {
                fields?: BigQuery.Schema.StandardSqlField[] | null | undefined;
            }
            interface StandardSqlTableType {
                columns?: BigQuery.Schema.StandardSqlField[] | null | undefined;
            }
            interface StorageDescriptor {
                inputFormat?: string | null | undefined;
                locationUri?: string | null | undefined;
                outputFormat?: string | null | undefined;
                serdeInfo?: BigQuery.Schema.SerDeInfo | null | undefined;
            }
            interface StoredColumnsUnusedReason {
                code?:
                    | "CODE_UNSPECIFIED"
                    | "STORED_COLUMNS_COVER_INSUFFICIENT"
                    | "BASE_TABLE_HAS_RLS"
                    | "BASE_TABLE_HAS_CLS"
                    | "UNSUPPORTED_PREFILTER"
                    | "INTERNAL_ERROR"
                    | "OTHER_REASON"
                    | null
                    | undefined;
                message?: string | null | undefined;
                uncoveredColumns?: Array<string> | null | undefined;
            }
            interface StoredColumnsUsage {
                baseTable?: BigQuery.Schema.TableReference | null | undefined;
                isQueryAccelerated?: boolean | null | undefined;
                storedColumnsUnusedReasons?: BigQuery.Schema.StoredColumnsUnusedReason[] | null | undefined;
            }
            interface Streamingbuffer {
                estimatedBytes?: string | null | undefined;
                estimatedRows?: string | null | undefined;
                oldestEntryTime?: string | null | undefined;
            }
            interface StringHparamSearchSpace {
                candidates?: Array<string> | null | undefined;
            }
            interface SystemVariables {
                types?: Record<string, BigQuery.Schema.StandardSqlDataType> | null | undefined;
                values?: Record<string, any> | null | undefined;
            }
            interface Table {
                biglakeConfiguration?: BigQuery.Schema.BigLakeConfiguration | null | undefined;
                cloneDefinition?: BigQuery.Schema.CloneDefinition | null | undefined;
                clustering?: BigQuery.Schema.Clustering | null | undefined;
                creationTime?: string | null | undefined;
                defaultCollation?: string | null | undefined;
                defaultRoundingMode?:
                    | "ROUNDING_MODE_UNSPECIFIED"
                    | "ROUND_HALF_AWAY_FROM_ZERO"
                    | "ROUND_HALF_EVEN"
                    | null
                    | undefined;
                description?: string | null | undefined;
                encryptionConfiguration?: BigQuery.Schema.EncryptionConfiguration | null | undefined;
                etag?: string | null | undefined;
                expirationTime?: string | null | undefined;
                externalCatalogTableOptions?:
                    | BigQuery.Schema.ExternalCatalogTableOptions
                    | null
                    | undefined;
                externalDataConfiguration?: BigQuery.Schema.ExternalDataConfiguration | null | undefined;
                friendlyName?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                lastModifiedTime?: string | null | undefined;
                location?: string | null | undefined;
                managedTableType?: "MANAGED_TABLE_TYPE_UNSPECIFIED" | "NATIVE" | "BIGLAKE" | null | undefined;
                materializedView?: BigQuery.Schema.MaterializedViewDefinition | null | undefined;
                materializedViewStatus?: BigQuery.Schema.MaterializedViewStatus | null | undefined;
                maxStaleness?: string | null | undefined;
                model?: BigQuery.Schema.ModelDefinition | null | undefined;
                numActiveLogicalBytes?: string | null | undefined;
                numActivePhysicalBytes?: string | null | undefined;
                numBytes?: string | null | undefined;
                numCurrentPhysicalBytes?: string | null | undefined;
                numLongTermBytes?: string | null | undefined;
                numLongTermLogicalBytes?: string | null | undefined;
                numLongTermPhysicalBytes?: string | null | undefined;
                numPartitions?: string | null | undefined;
                numPhysicalBytes?: string | null | undefined;
                numRows?: string | null | undefined;
                numTimeTravelPhysicalBytes?: string | null | undefined;
                numTotalLogicalBytes?: string | null | undefined;
                numTotalPhysicalBytes?: string | null | undefined;
                partitionDefinition?: BigQuery.Schema.PartitioningDefinition | null | undefined;
                policyMember?: BigQuery.Schema.ResourcePolicyMember | null | undefined;
                rangePartitioning?: BigQuery.Schema.RangePartitioning | null | undefined;
                replicas?: BigQuery.Schema.TableReference[] | null | undefined;
                requirePartitionFilter?: boolean | null | undefined;
                resourceTags?: Record<string, string> | null | undefined;
                restrictions?: BigQuery.Schema.RestrictionConfig | null | undefined;
                schema?: BigQuery.Schema.TableSchema | null | undefined;
                selfLink?: string | null | undefined;
                snapshotDefinition?: BigQuery.Schema.SnapshotDefinition | null | undefined;
                streamingBuffer?: BigQuery.Schema.Streamingbuffer | null | undefined;
                tableConstraints?: BigQuery.Schema.TableConstraints | null | undefined;
                tableReference?: BigQuery.Schema.TableReference | null | undefined;
                tableReplicationInfo?: BigQuery.Schema.TableReplicationInfo | null | undefined;
                timePartitioning?: BigQuery.Schema.TimePartitioning | null | undefined;
                type?: string | null | undefined;
                view?: BigQuery.Schema.ViewDefinition | null | undefined;
            }
            interface TableCell {
                v?: any;
            }
            interface TableChangeInsight {
                metadataCacheNotUsedButUsedPreviously?: boolean | null | undefined;
                metadataCacheStalenessInsight?:
                    | BigQuery.Schema.MetadataCacheStalenessInsight
                    | null
                    | undefined;
                tableReference?: BigQuery.Schema.TableReference | null | undefined;
            }
            interface TableConstraints {
                foreignKeys?:
                    | Array<{
                        columnReferences?:
                            | Array<{
                                referencedColumn?: string | null | undefined;
                                referencingColumn?: string | null | undefined;
                            }>
                            | null
                            | undefined;
                        name?: string | null | undefined;
                        referencedTable?:
                            | {
                                datasetId?: string | null | undefined;
                                projectId?: string | null | undefined;
                                tableId?: string | null | undefined;
                            }
                            | null
                            | undefined;
                    }>
                    | null
                    | undefined;
                primaryKey?:
                    | {
                        columns?: Array<string> | null | undefined;
                    }
                    | null
                    | undefined;
            }
            interface TableDataInsertAllRequest {
                ignoreUnknownValues?: boolean | null | undefined;
                kind?: string | null | undefined;
                rows?:
                    | Array<{
                        insertId?: string | null | undefined;
                        json?: BigQuery.Schema.JsonObject | null | undefined;
                    }>
                    | null
                    | undefined;
                skipInvalidRows?: boolean | null | undefined;
                templateSuffix?: string | null | undefined;
                traceId?: string | null | undefined;
            }
            interface TableDataInsertAllResponse {
                insertErrors?:
                    | Array<{
                        errors?: BigQuery.Schema.ErrorProto[] | null | undefined;
                        index?: number | null | undefined;
                    }>
                    | null
                    | undefined;
                kind?: string | null | undefined;
            }
            interface TableDataList {
                etag?: string | null | undefined;
                kind?: string | null | undefined;
                pageToken?: string | null | undefined;
                rows?: BigQuery.Schema.TableRow[] | null | undefined;
                totalRows?: string | null | undefined;
            }
            interface TableFieldSchema {
                categories?:
                    | {
                        names?: Array<string> | null | undefined;
                    }
                    | null
                    | undefined;
                collation?: string | null | undefined;
                dataGovernanceTagsInfo?:
                    | {
                        dataGovernanceTags?: Record<string, string> | null | undefined;
                    }
                    | null
                    | undefined;
                dataPolicies?: BigQuery.Schema.DataPolicyOption[] | null | undefined;
                dataPolicyList?: BigQuery.Schema.DataPolicyList | null | undefined;
                defaultValueExpression?: string | null | undefined;
                description?: string | null | undefined;
                fields?: BigQuery.Schema.TableFieldSchema[] | null | undefined;
                foreignTypeDefinition?: string | null | undefined;
                generatedColumn?: BigQuery.Schema.GeneratedColumn | null | undefined;
                maxLength?: string | null | undefined;
                mode?: string | null | undefined;
                name?: string | null | undefined;
                policyTags?:
                    | {
                        names?: Array<string> | null | undefined;
                    }
                    | null
                    | undefined;
                precision?: string | null | undefined;
                rangeElementType?:
                    | {
                        type?: string | null | undefined;
                    }
                    | null
                    | undefined;
                roundingMode?:
                    | "ROUNDING_MODE_UNSPECIFIED"
                    | "ROUND_HALF_AWAY_FROM_ZERO"
                    | "ROUND_HALF_EVEN"
                    | null
                    | undefined;
                scale?: string | null | undefined;
                timestampPrecision?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface TableList {
                etag?: string | null | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
                tables?:
                    | Array<{
                        clustering?: BigQuery.Schema.Clustering | null | undefined;
                        creationTime?: string | null | undefined;
                        expirationTime?: string | null | undefined;
                        friendlyName?: string | null | undefined;
                        id?: string | null | undefined;
                        kind?: string | null | undefined;
                        labels?: Record<string, string> | null | undefined;
                        rangePartitioning?: BigQuery.Schema.RangePartitioning | null | undefined;
                        requirePartitionFilter?: boolean | null | undefined;
                        tableReference?: BigQuery.Schema.TableReference | null | undefined;
                        timePartitioning?: BigQuery.Schema.TimePartitioning | null | undefined;
                        type?: string | null | undefined;
                        view?:
                            | {
                                privacyPolicy?: BigQuery.Schema.PrivacyPolicy | null | undefined;
                                useLegacySql?: boolean | null | undefined;
                            }
                            | null
                            | undefined;
                    }>
                    | null
                    | undefined;
                totalItems?: number | null | undefined;
            }
            interface TableMetadataCacheUsage {
                explanation?: string | null | undefined;
                pruningStats?: BigQuery.Schema.PruningStats | null | undefined;
                staleness?: string | null | undefined;
                tableReference?: BigQuery.Schema.TableReference | null | undefined;
                tableType?: string | null | undefined;
                unusedReason?:
                    | "UNUSED_REASON_UNSPECIFIED"
                    | "EXCEEDED_MAX_STALENESS"
                    | "METADATA_CACHING_NOT_ENABLED"
                    | "OTHER_REASON"
                    | null
                    | undefined;
            }
            interface TableReference {
                datasetId?: string | null | undefined;
                projectId?: string | null | undefined;
                tableId?: string | null | undefined;
            }
            interface TableReplicationInfo {
                replicatedSourceLastRefreshTime?: string | null | undefined;
                replicationError?: BigQuery.Schema.ErrorProto | null | undefined;
                replicationIntervalMs?: string | null | undefined;
                replicationStatus?:
                    | "REPLICATION_STATUS_UNSPECIFIED"
                    | "ACTIVE"
                    | "SOURCE_DELETED"
                    | "PERMISSION_DENIED"
                    | "UNSUPPORTED_CONFIGURATION"
                    | null
                    | undefined;
                sourceTable?: BigQuery.Schema.TableReference | null | undefined;
            }
            interface TableRow {
                f?: BigQuery.Schema.TableCell[] | null | undefined;
            }
            interface TableSchema {
                fields?: BigQuery.Schema.TableFieldSchema[] | null | undefined;
                foreignTypeInfo?: BigQuery.Schema.ForeignTypeInfo | null | undefined;
            }
            interface TestIamPermissionsRequest {
                permissions?: Array<string> | null | undefined;
            }
            interface TestIamPermissionsResponse {
                permissions?: Array<string> | null | undefined;
            }
            interface TimePartitioning {
                expirationMs?: string | null | undefined;
                field?: string | null | undefined;
                requirePartitionFilter?: boolean | null | undefined;
                type?: string | null | undefined;
            }
            interface TrainingOptions {
                activationFn?: string | null | undefined;
                adjustStepChanges?: boolean | null | undefined;
                approxGlobalFeatureContrib?: boolean | null | undefined;
                autoArima?: boolean | null | undefined;
                autoArimaMaxOrder?: string | null | undefined;
                autoArimaMinOrder?: string | null | undefined;
                autoClassWeights?: boolean | null | undefined;
                batchSize?: string | null | undefined;
                boosterType?: "BOOSTER_TYPE_UNSPECIFIED" | "GBTREE" | "DART" | null | undefined;
                budgetHours?: number | null | undefined;
                calculatePValues?: boolean | null | undefined;
                categoryEncodingMethod?:
                    | "ENCODING_METHOD_UNSPECIFIED"
                    | "ONE_HOT_ENCODING"
                    | "LABEL_ENCODING"
                    | "DUMMY_ENCODING"
                    | null
                    | undefined;
                cleanSpikesAndDips?: boolean | null | undefined;
                colorSpace?: "COLOR_SPACE_UNSPECIFIED" | "RGB" | "HSV" | "YIQ" | "YUV" | "GRAYSCALE" | null | undefined;
                colsampleBylevel?: number | null | undefined;
                colsampleBynode?: number | null | undefined;
                colsampleBytree?: number | null | undefined;
                contributionMetric?: string | null | undefined;
                dartNormalizeType?: "DART_NORMALIZE_TYPE_UNSPECIFIED" | "TREE" | "FOREST" | null | undefined;
                dataFrequency?:
                    | "DATA_FREQUENCY_UNSPECIFIED"
                    | "AUTO_FREQUENCY"
                    | "YEARLY"
                    | "QUARTERLY"
                    | "MONTHLY"
                    | "WEEKLY"
                    | "DAILY"
                    | "HOURLY"
                    | "PER_MINUTE"
                    | null
                    | undefined;
                dataSplitColumn?: string | null | undefined;
                dataSplitEvalFraction?: number | null | undefined;
                dataSplitMethod?:
                    | "DATA_SPLIT_METHOD_UNSPECIFIED"
                    | "RANDOM"
                    | "CUSTOM"
                    | "SEQUENTIAL"
                    | "NO_SPLIT"
                    | "AUTO_SPLIT"
                    | null
                    | undefined;
                decomposeTimeSeries?: boolean | null | undefined;
                dimensionIdColumns?: Array<string> | null | undefined;
                distanceType?: "DISTANCE_TYPE_UNSPECIFIED" | "EUCLIDEAN" | "COSINE" | null | undefined;
                dropout?: number | null | undefined;
                earlyStop?: boolean | null | undefined;
                enableGlobalExplain?: boolean | null | undefined;
                endpointIdleTtl?: string | null | undefined;
                feedbackType?: "FEEDBACK_TYPE_UNSPECIFIED" | "IMPLICIT" | "EXPLICIT" | null | undefined;
                fitIntercept?: boolean | null | undefined;
                forecastLimitLowerBound?: number | null | undefined;
                forecastLimitUpperBound?: number | null | undefined;
                hiddenUnits?: Array<string> | null | undefined;
                holidayRegion?:
                    | "HOLIDAY_REGION_UNSPECIFIED"
                    | "GLOBAL"
                    | "NA"
                    | "JAPAC"
                    | "EMEA"
                    | "LAC"
                    | "AE"
                    | "AR"
                    | "AT"
                    | "AU"
                    | "BE"
                    | "BR"
                    | "CA"
                    | "CH"
                    | "CL"
                    | "CN"
                    | "CO"
                    | "CS"
                    | "CZ"
                    | "DE"
                    | "DK"
                    | "DZ"
                    | "EC"
                    | "EE"
                    | "EG"
                    | "ES"
                    | "FI"
                    | "FR"
                    | "GB"
                    | "GR"
                    | "HK"
                    | "HU"
                    | "ID"
                    | "IE"
                    | "IL"
                    | "IN"
                    | "IR"
                    | "IT"
                    | "JP"
                    | "KR"
                    | "LV"
                    | "MA"
                    | "MX"
                    | "MY"
                    | "NG"
                    | "NL"
                    | "NO"
                    | "NZ"
                    | "PE"
                    | "PH"
                    | "PK"
                    | "PL"
                    | "PT"
                    | "RO"
                    | "RS"
                    | "RU"
                    | "SA"
                    | "SE"
                    | "SG"
                    | "SI"
                    | "SK"
                    | "TH"
                    | "TR"
                    | "TW"
                    | "UA"
                    | "US"
                    | "VE"
                    | "VN"
                    | "ZA"
                    | null
                    | undefined;
                holidayRegions?:
                    | Array<
                        | "HOLIDAY_REGION_UNSPECIFIED"
                        | "GLOBAL"
                        | "NA"
                        | "JAPAC"
                        | "EMEA"
                        | "LAC"
                        | "AE"
                        | "AR"
                        | "AT"
                        | "AU"
                        | "BE"
                        | "BR"
                        | "CA"
                        | "CH"
                        | "CL"
                        | "CN"
                        | "CO"
                        | "CS"
                        | "CZ"
                        | "DE"
                        | "DK"
                        | "DZ"
                        | "EC"
                        | "EE"
                        | "EG"
                        | "ES"
                        | "FI"
                        | "FR"
                        | "GB"
                        | "GR"
                        | "HK"
                        | "HU"
                        | "ID"
                        | "IE"
                        | "IL"
                        | "IN"
                        | "IR"
                        | "IT"
                        | "JP"
                        | "KR"
                        | "LV"
                        | "MA"
                        | "MX"
                        | "MY"
                        | "NG"
                        | "NL"
                        | "NO"
                        | "NZ"
                        | "PE"
                        | "PH"
                        | "PK"
                        | "PL"
                        | "PT"
                        | "RO"
                        | "RS"
                        | "RU"
                        | "SA"
                        | "SE"
                        | "SG"
                        | "SI"
                        | "SK"
                        | "TH"
                        | "TR"
                        | "TW"
                        | "UA"
                        | "US"
                        | "VE"
                        | "VN"
                        | "ZA"
                    >
                    | null
                    | undefined;
                horizon?: string | null | undefined;
                hparamTuningObjectives?:
                    | Array<
                        | "HPARAM_TUNING_OBJECTIVE_UNSPECIFIED"
                        | "MEAN_ABSOLUTE_ERROR"
                        | "MEAN_SQUARED_ERROR"
                        | "MEAN_SQUARED_LOG_ERROR"
                        | "MEDIAN_ABSOLUTE_ERROR"
                        | "R_SQUARED"
                        | "EXPLAINED_VARIANCE"
                        | "PRECISION"
                        | "RECALL"
                        | "ACCURACY"
                        | "F1_SCORE"
                        | "LOG_LOSS"
                        | "ROC_AUC"
                        | "DAVIES_BOULDIN_INDEX"
                        | "MEAN_AVERAGE_PRECISION"
                        | "NORMALIZED_DISCOUNTED_CUMULATIVE_GAIN"
                        | "AVERAGE_RANK"
                    >
                    | null
                    | undefined;
                huggingFaceModelId?: string | null | undefined;
                includeDrift?: boolean | null | undefined;
                initialLearnRate?: number | null | undefined;
                inputLabelColumns?: Array<string> | null | undefined;
                instanceWeightColumn?: string | null | undefined;
                integratedGradientsNumSteps?: string | null | undefined;
                isTestColumn?: string | null | undefined;
                itemColumn?: string | null | undefined;
                kmeansInitializationColumn?: string | null | undefined;
                kmeansInitializationMethod?:
                    | "KMEANS_INITIALIZATION_METHOD_UNSPECIFIED"
                    | "RANDOM"
                    | "CUSTOM"
                    | "KMEANS_PLUS_PLUS"
                    | null
                    | undefined;
                l1RegActivation?: number | null | undefined;
                l1Regularization?: number | null | undefined;
                l2Regularization?: number | null | undefined;
                labelClassWeights?: Record<string, number> | null | undefined;
                learnRate?: number | null | undefined;
                learnRateStrategy?: "LEARN_RATE_STRATEGY_UNSPECIFIED" | "LINE_SEARCH" | "CONSTANT" | null | undefined;
                lossType?: "LOSS_TYPE_UNSPECIFIED" | "MEAN_SQUARED_LOSS" | "MEAN_LOG_LOSS" | null | undefined;
                machineType?: string | null | undefined;
                maxIterations?: string | null | undefined;
                maxParallelTrials?: string | null | undefined;
                maxReplicaCount?: string | null | undefined;
                maxTimeSeriesLength?: string | null | undefined;
                maxTreeDepth?: string | null | undefined;
                minAprioriSupport?: number | null | undefined;
                minRelativeProgress?: number | null | undefined;
                minReplicaCount?: string | null | undefined;
                minSplitLoss?: number | null | undefined;
                minTimeSeriesLength?: string | null | undefined;
                minTreeChildWeight?: string | null | undefined;
                modelGardenModelName?: string | null | undefined;
                modelRegistry?: "MODEL_REGISTRY_UNSPECIFIED" | "VERTEX_AI" | null | undefined;
                modelUri?: string | null | undefined;
                nonSeasonalOrder?: BigQuery.Schema.ArimaOrder | null | undefined;
                numClusters?: string | null | undefined;
                numFactors?: string | null | undefined;
                numParallelTree?: string | null | undefined;
                numPrincipalComponents?: string | null | undefined;
                numTrials?: string | null | undefined;
                optimizationStrategy?:
                    | "OPTIMIZATION_STRATEGY_UNSPECIFIED"
                    | "BATCH_GRADIENT_DESCENT"
                    | "NORMAL_EQUATION"
                    | null
                    | undefined;
                optimizer?: string | null | undefined;
                pcaExplainedVarianceRatio?: number | null | undefined;
                pcaSolver?: "UNSPECIFIED" | "FULL" | "RANDOMIZED" | "AUTO" | null | undefined;
                reservationAffinityKey?: string | null | undefined;
                reservationAffinityType?:
                    | "RESERVATION_AFFINITY_TYPE_UNSPECIFIED"
                    | "NO_RESERVATION"
                    | "ANY_RESERVATION"
                    | "SPECIFIC_RESERVATION"
                    | null
                    | undefined;
                reservationAffinityValues?: Array<string> | null | undefined;
                sampledShapleyNumPaths?: string | null | undefined;
                scaleFeatures?: boolean | null | undefined;
                standardizeFeatures?: boolean | null | undefined;
                subsample?: number | null | undefined;
                tfVersion?: string | null | undefined;
                timeSeriesDataColumn?: string | null | undefined;
                timeSeriesIdColumn?: string | null | undefined;
                timeSeriesIdColumns?: Array<string> | null | undefined;
                timeSeriesLengthFraction?: number | null | undefined;
                timeSeriesTimestampColumn?: string | null | undefined;
                treeMethod?: "TREE_METHOD_UNSPECIFIED" | "AUTO" | "EXACT" | "APPROX" | "HIST" | null | undefined;
                trendSmoothingWindowSize?: string | null | undefined;
                userColumn?: string | null | undefined;
                vertexAiModelVersionAliases?: Array<string> | null | undefined;
                walsAlpha?: number | null | undefined;
                warmStart?: boolean | null | undefined;
                xgboostVersion?: string | null | undefined;
            }
            interface TrainingRun {
                classLevelGlobalExplanations?: BigQuery.Schema.GlobalExplanation[] | null | undefined;
                dataSplitResult?: BigQuery.Schema.DataSplitResult | null | undefined;
                evaluationMetrics?: BigQuery.Schema.EvaluationMetrics | null | undefined;
                modelLevelGlobalExplanation?: BigQuery.Schema.GlobalExplanation | null | undefined;
                results?: BigQuery.Schema.IterationResult[] | null | undefined;
                startTime?: string | null | undefined;
                trainingOptions?: BigQuery.Schema.TrainingOptions | null | undefined;
                trainingStartTime?: string | null | undefined;
                vertexAiModelId?: string | null | undefined;
                vertexAiModelVersion?: string | null | undefined;
            }
            interface TransactionInfo {
                transactionId?: string | null | undefined;
            }
            interface TransformColumn {
                name?: string | null | undefined;
                transformSql?: string | null | undefined;
                type?: BigQuery.Schema.StandardSqlDataType | null | undefined;
            }
            interface UndeleteDatasetRequest {
                deletionTime?: string | null | undefined;
            }
            interface UserDefinedFunctionResource {
                inlineCode?: string | null | undefined;
                resourceUri?: string | null | undefined;
            }
            interface VectorSearchIndexingStats {
                baseTable?: BigQuery.Schema.TableReference | null | undefined;
                indexName?: string | null | undefined;
            }
            interface VectorSearchStatistics {
                indexUnusedReasons?: BigQuery.Schema.IndexUnusedReason[] | null | undefined;
                indexUsageMode?:
                    | "INDEX_USAGE_MODE_UNSPECIFIED"
                    | "UNUSED"
                    | "PARTIALLY_USED"
                    | "FULLY_USED"
                    | null
                    | undefined;
                storedColumnsUsages?: BigQuery.Schema.StoredColumnsUsage[] | null | undefined;
            }
            interface ViewDefinition {
                foreignDefinitions?: BigQuery.Schema.ForeignViewDefinition[] | null | undefined;
                privacyPolicy?: BigQuery.Schema.PrivacyPolicy | null | undefined;
                query?: string | null | undefined;
                useExplicitColumnNames?: boolean | null | undefined;
                useLegacySql?: boolean | null | undefined;
                userDefinedFunctionResources?:
                    | BigQuery.Schema.UserDefinedFunctionResource[]
                    | null
                    | undefined;
            }
        }
    }
}

// Handwritten patch for backward compatibility regarding types,
// or for adding back missing types against discovery-artifact-manager.
declare namespace GoogleAppsScript {
    namespace BigQuery {
        namespace Schema {
            interface BqmlTrainingRunTrainingOptions {
                earlyStop?: boolean | null | undefined;
                l1Reg?: number | null | undefined;
                l2Reg?: number | null | undefined;
                learnRate?: number | null | undefined;
                learnRateStrategy?: string | null | undefined;
                lineSearchInitLearnRate?: number | null | undefined;
                maxIteration?: string | null | undefined;
                minRelProgress?: number | null | undefined;
                warmStart?: boolean | null | undefined;
            }
            interface DatasetAccess {
                domain?: string | null | undefined;
                groupByEmail?: string | null | undefined;
                iamMember?: string | null | undefined;
                role?: string | null | undefined;
                specialGroup?: string | null | undefined;
                userByEmail?: string | null | undefined;
                view?: BigQuery.Schema.TableReference | null | undefined;
            }
            interface JobStatistics2ReservationUsage {
                name?: string | null | undefined;
                slotMs?: string | null | undefined;
            }
            interface JobStatisticsReservationUsage {
                name?: string | null | undefined;
                slotMs?: string | null | undefined;
            }
            interface ModelDefinitionModelOptions {
                labels?: string[] | null | undefined;
                lossType?: string | null | undefined;
                modelType?: string | null | undefined;
            }
            interface QueryParameterTypeStructTypes {
                description?: string | null | undefined;
                name?: string | null | undefined;
                type?: BigQuery.Schema.QueryParameterType | null | undefined;
            }
            interface RangePartitioningRange {
                end?: string | null | undefined;
                interval?: string | null | undefined;
                start?: string | null | undefined;
            }
            interface TableDataInsertAllRequestRows {
                insertId?: string | null | undefined;
                json?: object | null | undefined;
            }
            interface TableFieldSchemaCategories {
                names?: string[] | null | undefined;
            }
            interface DatasetListDatasets {
                catalogSource?: string | null | undefined;
                datasetReference?: BigQuery.Schema.DatasetReference | null | undefined;
                externalDatasetReference?: BigQuery.Schema.ExternalDatasetReference | null | undefined;
                friendlyName?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                location?: string | null | undefined;
                type?: string | null | undefined;
            }
            interface JobListJobs {
                configuration?: BigQuery.Schema.JobConfiguration | null | undefined;
                errorResult?: BigQuery.Schema.ErrorProto | null | undefined;
                id?: string | null | undefined;
                jobReference?: BigQuery.Schema.JobReference | null | undefined;
                kind?: string | null | undefined;
                state?: string | null | undefined;
                statistics?: BigQuery.Schema.JobStatistics | null | undefined;
                status?: BigQuery.Schema.JobStatus | null | undefined;
                user_email?: string | null | undefined;
            }
            interface ProjectListProjects {
                friendlyName?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                numericId?: string | null | undefined;
                projectReference?: BigQuery.Schema.ProjectReference | null | undefined;
            }
            interface TableListTables {
                clustering?: BigQuery.Schema.Clustering | null | undefined;
                creationTime?: string | null | undefined;
                expirationTime?: string | null | undefined;
                friendlyName?: string | null | undefined;
                id?: string | null | undefined;
                kind?: string | null | undefined;
                labels?: Record<string, string> | null | undefined;
                rangePartitioning?: BigQuery.Schema.RangePartitioning | null | undefined;
                requirePartitionFilter?: boolean | null | undefined;
                tableReference?: BigQuery.Schema.TableReference | null | undefined;
                timePartitioning?: BigQuery.Schema.TimePartitioning | null | undefined;
                type?: string | null | undefined;
                view?: BigQuery.Schema.TableListTablesView | null | undefined;
            }
            interface TableListTablesView {
                privacyPolicy?: BigQuery.Schema.PrivacyPolicy | null | undefined;
                useLegacySql?: boolean | null | undefined;
            }
        }
    }

    interface BigQuery {
        Datasets: BigQuery.Collection.DatasetsCollection;
        Jobs: BigQuery.Collection.JobsCollection;
        Projects: BigQuery.Collection.ProjectsCollection;
        Tabledata: BigQuery.Collection.TabledataCollection;
        Tables: BigQuery.Collection.TablesCollection;
        // Create a new instance of AggregateClassificationMetrics
        newAggregateClassificationMetrics(): BigQuery.Schema.AggregateClassificationMetrics;
        // Create a new instance of AggregationThresholdPolicy
        newAggregationThresholdPolicy(): BigQuery.Schema.AggregationThresholdPolicy;
        // Create a new instance of Argument
        newArgument(): BigQuery.Schema.Argument;
        // Create a new instance of ArimaCoefficients
        newArimaCoefficients(): BigQuery.Schema.ArimaCoefficients;
        // Create a new instance of ArimaFittingMetrics
        newArimaFittingMetrics(): BigQuery.Schema.ArimaFittingMetrics;
        // Create a new instance of ArimaForecastingMetrics
        newArimaForecastingMetrics(): BigQuery.Schema.ArimaForecastingMetrics;
        // Create a new instance of ArimaModelInfo
        newArimaModelInfo(): BigQuery.Schema.ArimaModelInfo;
        // Create a new instance of ArimaOrder
        newArimaOrder(): BigQuery.Schema.ArimaOrder;
        // Create a new instance of ArimaResult
        newArimaResult(): BigQuery.Schema.ArimaResult;
        // Create a new instance of ArimaSingleModelForecastingMetrics
        newArimaSingleModelForecastingMetrics(): BigQuery.Schema.ArimaSingleModelForecastingMetrics;
        // Create a new instance of ArrowSerializationOptions
        newArrowSerializationOptions(): BigQuery.Schema.ArrowSerializationOptions;
        // Create a new instance of AuditConfig
        newAuditConfig(): BigQuery.Schema.AuditConfig;
        // Create a new instance of AuditLogConfig
        newAuditLogConfig(): BigQuery.Schema.AuditLogConfig;
        // Create a new instance of AvroOptions
        newAvroOptions(): BigQuery.Schema.AvroOptions;
        // Create a new instance of BatchDeleteRowAccessPoliciesRequest
        newBatchDeleteRowAccessPoliciesRequest(): BigQuery.Schema.BatchDeleteRowAccessPoliciesRequest;
        // Create a new instance of BiEngineReason
        newBiEngineReason(): BigQuery.Schema.BiEngineReason;
        // Create a new instance of BiEngineStatistics
        newBiEngineStatistics(): BigQuery.Schema.BiEngineStatistics;
        // Create a new instance of BigLakeConfiguration
        newBigLakeConfiguration(): BigQuery.Schema.BigLakeConfiguration;
        // Create a new instance of BigQueryModelTraining
        newBigQueryModelTraining(): BigQuery.Schema.BigQueryModelTraining;
        // Create a new instance of BigtableColumn
        newBigtableColumn(): BigQuery.Schema.BigtableColumn;
        // Create a new instance of BigtableColumnFamily
        newBigtableColumnFamily(): BigQuery.Schema.BigtableColumnFamily;
        // Create a new instance of BigtableOptions
        newBigtableOptions(): BigQuery.Schema.BigtableOptions;
        // Create a new instance of BigtableProtoConfig
        newBigtableProtoConfig(): BigQuery.Schema.BigtableProtoConfig;
        // Create a new instance of BinaryClassificationMetrics
        newBinaryClassificationMetrics(): BigQuery.Schema.BinaryClassificationMetrics;
        // Create a new instance of BinaryConfusionMatrix
        newBinaryConfusionMatrix(): BigQuery.Schema.BinaryConfusionMatrix;
        // Create a new instance of Binding
        newBinding(): BigQuery.Schema.Binding;
        // Create a new instance of BqmlIterationResult
        newBqmlIterationResult(): BigQuery.Schema.BqmlIterationResult;
        // Create a new instance of BqmlTrainingRun
        newBqmlTrainingRun(): BigQuery.Schema.BqmlTrainingRun;
        // Create a new instance of BqmlTrainingRunTrainingOptions
        newBqmlTrainingRunTrainingOptions(): BigQuery.Schema.BqmlTrainingRunTrainingOptions;
        // Create a new instance of CategoricalValue
        newCategoricalValue(): BigQuery.Schema.CategoricalValue;
        // Create a new instance of CategoryCount
        newCategoryCount(): BigQuery.Schema.CategoryCount;
        // Create a new instance of CloneDefinition
        newCloneDefinition(): BigQuery.Schema.CloneDefinition;
        // Create a new instance of Cluster
        newCluster(): BigQuery.Schema.Cluster;
        // Create a new instance of ClusterInfo
        newClusterInfo(): BigQuery.Schema.ClusterInfo;
        // Create a new instance of Clustering
        newClustering(): BigQuery.Schema.Clustering;
        // Create a new instance of ClusteringMetrics
        newClusteringMetrics(): BigQuery.Schema.ClusteringMetrics;
        // Create a new instance of ConfusionMatrix
        newConfusionMatrix(): BigQuery.Schema.ConfusionMatrix;
        // Create a new instance of ConnectionProperty
        newConnectionProperty(): BigQuery.Schema.ConnectionProperty;
        // Create a new instance of CsvOptions
        newCsvOptions(): BigQuery.Schema.CsvOptions;
        // Create a new instance of DataFormatOptions
        newDataFormatOptions(): BigQuery.Schema.DataFormatOptions;
        // Create a new instance of DataMaskingStatistics
        newDataMaskingStatistics(): BigQuery.Schema.DataMaskingStatistics;
        // Create a new instance of DataPolicyList
        newDataPolicyList(): BigQuery.Schema.DataPolicyList;
        // Create a new instance of DataPolicyOption
        newDataPolicyOption(): BigQuery.Schema.DataPolicyOption;
        // Create a new instance of DataSplitResult
        newDataSplitResult(): BigQuery.Schema.DataSplitResult;
        // Create a new instance of Dataset
        newDataset(): BigQuery.Schema.Dataset;
        // Create a new instance of DatasetAccess
        newDatasetAccess(): BigQuery.Schema.DatasetAccess;
        // Create a new instance of DatasetAccessEntry
        newDatasetAccessEntry(): BigQuery.Schema.DatasetAccessEntry;
        // Create a new instance of DatasetReference
        newDatasetReference(): BigQuery.Schema.DatasetReference;
        // Create a new instance of DestinationTableProperties
        newDestinationTableProperties(): BigQuery.Schema.DestinationTableProperties;
        // Create a new instance of DifferentialPrivacyPolicy
        newDifferentialPrivacyPolicy(): BigQuery.Schema.DifferentialPrivacyPolicy;
        // Create a new instance of DimensionalityReductionMetrics
        newDimensionalityReductionMetrics(): BigQuery.Schema.DimensionalityReductionMetrics;
        // Create a new instance of DmlStatistics
        newDmlStatistics(): BigQuery.Schema.DmlStatistics;
        // Create a new instance of DoubleCandidates
        newDoubleCandidates(): BigQuery.Schema.DoubleCandidates;
        // Create a new instance of DoubleHparamSearchSpace
        newDoubleHparamSearchSpace(): BigQuery.Schema.DoubleHparamSearchSpace;
        // Create a new instance of DoubleRange
        newDoubleRange(): BigQuery.Schema.DoubleRange;
        // Create a new instance of EncryptionConfiguration
        newEncryptionConfiguration(): BigQuery.Schema.EncryptionConfiguration;
        // Create a new instance of Entry
        newEntry(): BigQuery.Schema.Entry;
        // Create a new instance of ErrorProto
        newErrorProto(): BigQuery.Schema.ErrorProto;
        // Create a new instance of EvaluationMetrics
        newEvaluationMetrics(): BigQuery.Schema.EvaluationMetrics;
        // Create a new instance of ExplainQueryStage
        newExplainQueryStage(): BigQuery.Schema.ExplainQueryStage;
        // Create a new instance of ExplainQueryStep
        newExplainQueryStep(): BigQuery.Schema.ExplainQueryStep;
        // Create a new instance of Explanation
        newExplanation(): BigQuery.Schema.Explanation;
        // Create a new instance of ExportDataStatistics
        newExportDataStatistics(): BigQuery.Schema.ExportDataStatistics;
        // Create a new instance of Expr
        newExpr(): BigQuery.Schema.Expr;
        // Create a new instance of ExternalCatalogDatasetOptions
        newExternalCatalogDatasetOptions(): BigQuery.Schema.ExternalCatalogDatasetOptions;
        // Create a new instance of ExternalCatalogTableOptions
        newExternalCatalogTableOptions(): BigQuery.Schema.ExternalCatalogTableOptions;
        // Create a new instance of ExternalDataConfiguration
        newExternalDataConfiguration(): BigQuery.Schema.ExternalDataConfiguration;
        // Create a new instance of ExternalDatasetReference
        newExternalDatasetReference(): BigQuery.Schema.ExternalDatasetReference;
        // Create a new instance of ExternalRuntimeOptions
        newExternalRuntimeOptions(): BigQuery.Schema.ExternalRuntimeOptions;
        // Create a new instance of ExternalServiceCost
        newExternalServiceCost(): BigQuery.Schema.ExternalServiceCost;
        // Create a new instance of ExternalVolumeMount
        newExternalVolumeMount(): BigQuery.Schema.ExternalVolumeMount;
        // Create a new instance of FeatureValue
        newFeatureValue(): BigQuery.Schema.FeatureValue;
        // Create a new instance of ForeignTypeInfo
        newForeignTypeInfo(): BigQuery.Schema.ForeignTypeInfo;
        // Create a new instance of ForeignViewDefinition
        newForeignViewDefinition(): BigQuery.Schema.ForeignViewDefinition;
        // Create a new instance of GenAiErrorStats
        newGenAiErrorStats(): BigQuery.Schema.GenAiErrorStats;
        // Create a new instance of GenAiFunctionCacheStats
        newGenAiFunctionCacheStats(): BigQuery.Schema.GenAiFunctionCacheStats;
        // Create a new instance of GenAiFunctionCostOptimizationStats
        newGenAiFunctionCostOptimizationStats(): BigQuery.Schema.GenAiFunctionCostOptimizationStats;
        // Create a new instance of GenAiFunctionErrorStats
        newGenAiFunctionErrorStats(): BigQuery.Schema.GenAiFunctionErrorStats;
        // Create a new instance of GenAiFunctionStats
        newGenAiFunctionStats(): BigQuery.Schema.GenAiFunctionStats;
        // Create a new instance of GenAiStats
        newGenAiStats(): BigQuery.Schema.GenAiStats;
        // Create a new instance of GeneratedColumn
        newGeneratedColumn(): BigQuery.Schema.GeneratedColumn;
        // Create a new instance of GeneratedExpressionInfo
        newGeneratedExpressionInfo(): BigQuery.Schema.GeneratedExpressionInfo;
        // Create a new instance of GetIamPolicyRequest
        newGetIamPolicyRequest(): BigQuery.Schema.GetIamPolicyRequest;
        // Create a new instance of GetPolicyOptions
        newGetPolicyOptions(): BigQuery.Schema.GetPolicyOptions;
        // Create a new instance of GlobalExplanation
        newGlobalExplanation(): BigQuery.Schema.GlobalExplanation;
        // Create a new instance of GoogleSheetsOptions
        newGoogleSheetsOptions(): BigQuery.Schema.GoogleSheetsOptions;
        // Create a new instance of HighCardinalityJoin
        newHighCardinalityJoin(): BigQuery.Schema.HighCardinalityJoin;
        // Create a new instance of HivePartitioningOptions
        newHivePartitioningOptions(): BigQuery.Schema.HivePartitioningOptions;
        // Create a new instance of HparamSearchSpaces
        newHparamSearchSpaces(): BigQuery.Schema.HparamSearchSpaces;
        // Create a new instance of HparamTuningTrial
        newHparamTuningTrial(): BigQuery.Schema.HparamTuningTrial;
        // Create a new instance of IncrementalResultStats
        newIncrementalResultStats(): BigQuery.Schema.IncrementalResultStats;
        // Create a new instance of IndexPruningStats
        newIndexPruningStats(): BigQuery.Schema.IndexPruningStats;
        // Create a new instance of IndexUnusedReason
        newIndexUnusedReason(): BigQuery.Schema.IndexUnusedReason;
        // Create a new instance of InputDataChange
        newInputDataChange(): BigQuery.Schema.InputDataChange;
        // Create a new instance of IntArray
        newIntArray(): BigQuery.Schema.IntArray;
        // Create a new instance of IntArrayHparamSearchSpace
        newIntArrayHparamSearchSpace(): BigQuery.Schema.IntArrayHparamSearchSpace;
        // Create a new instance of IntCandidates
        newIntCandidates(): BigQuery.Schema.IntCandidates;
        // Create a new instance of IntHparamSearchSpace
        newIntHparamSearchSpace(): BigQuery.Schema.IntHparamSearchSpace;
        // Create a new instance of IntRange
        newIntRange(): BigQuery.Schema.IntRange;
        // Create a new instance of IterationResult
        newIterationResult(): BigQuery.Schema.IterationResult;
        // Create a new instance of Job
        newJob(): BigQuery.Schema.Job;
        // Create a new instance of JobConfiguration
        newJobConfiguration(): BigQuery.Schema.JobConfiguration;
        // Create a new instance of JobConfigurationExtract
        newJobConfigurationExtract(): BigQuery.Schema.JobConfigurationExtract;
        // Create a new instance of JobConfigurationLoad
        newJobConfigurationLoad(): BigQuery.Schema.JobConfigurationLoad;
        // Create a new instance of JobConfigurationQuery
        newJobConfigurationQuery(): BigQuery.Schema.JobConfigurationQuery;
        // Create a new instance of JobConfigurationTableCopy
        newJobConfigurationTableCopy(): BigQuery.Schema.JobConfigurationTableCopy;
        // Create a new instance of JobCreationReason
        newJobCreationReason(): BigQuery.Schema.JobCreationReason;
        // Create a new instance of JobReference
        newJobReference(): BigQuery.Schema.JobReference;
        // Create a new instance of JobStatistics
        newJobStatistics(): BigQuery.Schema.JobStatistics;
        // Create a new instance of JobStatistics2
        newJobStatistics2(): BigQuery.Schema.JobStatistics2;
        // Create a new instance of JobStatistics2ReservationUsage
        newJobStatistics2ReservationUsage(): BigQuery.Schema.JobStatistics2ReservationUsage;
        // Create a new instance of JobStatistics3
        newJobStatistics3(): BigQuery.Schema.JobStatistics3;
        // Create a new instance of JobStatistics4
        newJobStatistics4(): BigQuery.Schema.JobStatistics4;
        // Create a new instance of JobStatistics5
        newJobStatistics5(): BigQuery.Schema.JobStatistics5;
        // Create a new instance of JobStatisticsReservationUsage
        newJobStatisticsReservationUsage(): BigQuery.Schema.JobStatisticsReservationUsage;
        // Create a new instance of JobStatus
        newJobStatus(): BigQuery.Schema.JobStatus;
        // Create a new instance of JoinRestrictionPolicy
        newJoinRestrictionPolicy(): BigQuery.Schema.JoinRestrictionPolicy;
        // Create a new instance of JsonOptions
        newJsonOptions(): BigQuery.Schema.JsonOptions;
        // Create a new instance of LinkedDatasetMetadata
        newLinkedDatasetMetadata(): BigQuery.Schema.LinkedDatasetMetadata;
        // Create a new instance of LinkedDatasetSource
        newLinkedDatasetSource(): BigQuery.Schema.LinkedDatasetSource;
        // Create a new instance of LoadQueryStatistics
        newLoadQueryStatistics(): BigQuery.Schema.LoadQueryStatistics;
        // Create a new instance of MaterializedView
        newMaterializedView(): BigQuery.Schema.MaterializedView;
        // Create a new instance of MaterializedViewDefinition
        newMaterializedViewDefinition(): BigQuery.Schema.MaterializedViewDefinition;
        // Create a new instance of MaterializedViewStatistics
        newMaterializedViewStatistics(): BigQuery.Schema.MaterializedViewStatistics;
        // Create a new instance of MaterializedViewStatus
        newMaterializedViewStatus(): BigQuery.Schema.MaterializedViewStatus;
        // Create a new instance of MetadataCacheStalenessInsight
        newMetadataCacheStalenessInsight(): BigQuery.Schema.MetadataCacheStalenessInsight;
        // Create a new instance of MetadataCacheStatistics
        newMetadataCacheStatistics(): BigQuery.Schema.MetadataCacheStatistics;
        // Create a new instance of MlStatistics
        newMlStatistics(): BigQuery.Schema.MlStatistics;
        // Create a new instance of Model
        newModel(): BigQuery.Schema.Model;
        // Create a new instance of ModelDefinition
        newModelDefinition(): BigQuery.Schema.ModelDefinition;
        // Create a new instance of ModelDefinitionModelOptions
        newModelDefinitionModelOptions(): BigQuery.Schema.ModelDefinitionModelOptions;
        // Create a new instance of ModelExtractOptions
        newModelExtractOptions(): BigQuery.Schema.ModelExtractOptions;
        // Create a new instance of ModelReference
        newModelReference(): BigQuery.Schema.ModelReference;
        // Create a new instance of MultiClassClassificationMetrics
        newMultiClassClassificationMetrics(): BigQuery.Schema.MultiClassClassificationMetrics;
        // Create a new instance of ObjectStorageStats
        newObjectStorageStats(): BigQuery.Schema.ObjectStorageStats;
        // Create a new instance of ParquetOptions
        newParquetOptions(): BigQuery.Schema.ParquetOptions;
        // Create a new instance of PartitionSkew
        newPartitionSkew(): BigQuery.Schema.PartitionSkew;
        // Create a new instance of PartitionedColumn
        newPartitionedColumn(): BigQuery.Schema.PartitionedColumn;
        // Create a new instance of PartitioningDefinition
        newPartitioningDefinition(): BigQuery.Schema.PartitioningDefinition;
        // Create a new instance of PerformanceInsights
        newPerformanceInsights(): BigQuery.Schema.PerformanceInsights;
        // Create a new instance of Policy
        newPolicy(): BigQuery.Schema.Policy;
        // Create a new instance of PrincipalComponentInfo
        newPrincipalComponentInfo(): BigQuery.Schema.PrincipalComponentInfo;
        // Create a new instance of PrivacyPolicy
        newPrivacyPolicy(): BigQuery.Schema.PrivacyPolicy;
        // Create a new instance of PropertyGraphReference
        newPropertyGraphReference(): BigQuery.Schema.PropertyGraphReference;
        // Create a new instance of PruningStats
        newPruningStats(): BigQuery.Schema.PruningStats;
        // Create a new instance of PythonOptions
        newPythonOptions(): BigQuery.Schema.PythonOptions;
        // Create a new instance of QueryInfo
        newQueryInfo(): BigQuery.Schema.QueryInfo;
        // Create a new instance of QueryParameter
        newQueryParameter(): BigQuery.Schema.QueryParameter;
        // Create a new instance of QueryParameterType
        newQueryParameterType(): BigQuery.Schema.QueryParameterType;
        // Create a new instance of QueryParameterTypeStructTypes
        newQueryParameterTypeStructTypes(): BigQuery.Schema.QueryParameterTypeStructTypes;
        // Create a new instance of QueryParameterValue
        newQueryParameterValue(): BigQuery.Schema.QueryParameterValue;
        // Create a new instance of QueryRequest
        newQueryRequest(): BigQuery.Schema.QueryRequest;
        // Create a new instance of QueryTimelineSample
        newQueryTimelineSample(): BigQuery.Schema.QueryTimelineSample;
        // Create a new instance of RangePartitioning
        newRangePartitioning(): BigQuery.Schema.RangePartitioning;
        // Create a new instance of RangePartitioningRange
        newRangePartitioningRange(): BigQuery.Schema.RangePartitioningRange;
        // Create a new instance of RangeValue
        newRangeValue(): BigQuery.Schema.RangeValue;
        // Create a new instance of RankingMetrics
        newRankingMetrics(): BigQuery.Schema.RankingMetrics;
        // Create a new instance of RegressionMetrics
        newRegressionMetrics(): BigQuery.Schema.RegressionMetrics;
        // Create a new instance of RemoteFunctionOptions
        newRemoteFunctionOptions(): BigQuery.Schema.RemoteFunctionOptions;
        // Create a new instance of RemoteModelInfo
        newRemoteModelInfo(): BigQuery.Schema.RemoteModelInfo;
        // Create a new instance of RestrictionConfig
        newRestrictionConfig(): BigQuery.Schema.RestrictionConfig;
        // Create a new instance of Routine
        newRoutine(): BigQuery.Schema.Routine;
        // Create a new instance of RoutineBuildStatus
        newRoutineBuildStatus(): BigQuery.Schema.RoutineBuildStatus;
        // Create a new instance of RoutineReference
        newRoutineReference(): BigQuery.Schema.RoutineReference;
        // Create a new instance of Row
        newRow(): BigQuery.Schema.Row;
        // Create a new instance of RowAccessPolicy
        newRowAccessPolicy(): BigQuery.Schema.RowAccessPolicy;
        // Create a new instance of RowAccessPolicyReference
        newRowAccessPolicyReference(): BigQuery.Schema.RowAccessPolicyReference;
        // Create a new instance of RowLevelSecurityStatistics
        newRowLevelSecurityStatistics(): BigQuery.Schema.RowLevelSecurityStatistics;
        // Create a new instance of ScriptOptions
        newScriptOptions(): BigQuery.Schema.ScriptOptions;
        // Create a new instance of ScriptStackFrame
        newScriptStackFrame(): BigQuery.Schema.ScriptStackFrame;
        // Create a new instance of ScriptStatistics
        newScriptStatistics(): BigQuery.Schema.ScriptStatistics;
        // Create a new instance of SearchStatistics
        newSearchStatistics(): BigQuery.Schema.SearchStatistics;
        // Create a new instance of SecureContext
        newSecureContext(): BigQuery.Schema.SecureContext;
        // Create a new instance of SerDeInfo
        newSerDeInfo(): BigQuery.Schema.SerDeInfo;
        // Create a new instance of SessionInfo
        newSessionInfo(): BigQuery.Schema.SessionInfo;
        // Create a new instance of SetIamPolicyRequest
        newSetIamPolicyRequest(): BigQuery.Schema.SetIamPolicyRequest;
        // Create a new instance of SkewSource
        newSkewSource(): BigQuery.Schema.SkewSource;
        // Create a new instance of SnapshotDefinition
        newSnapshotDefinition(): BigQuery.Schema.SnapshotDefinition;
        // Create a new instance of SparkLoggingInfo
        newSparkLoggingInfo(): BigQuery.Schema.SparkLoggingInfo;
        // Create a new instance of SparkOptions
        newSparkOptions(): BigQuery.Schema.SparkOptions;
        // Create a new instance of SparkStatistics
        newSparkStatistics(): BigQuery.Schema.SparkStatistics;
        // Create a new instance of StagePerformanceChangeInsight
        newStagePerformanceChangeInsight(): BigQuery.Schema.StagePerformanceChangeInsight;
        // Create a new instance of StagePerformanceStandaloneInsight
        newStagePerformanceStandaloneInsight(): BigQuery.Schema.StagePerformanceStandaloneInsight;
        // Create a new instance of StandardSqlDataType
        newStandardSqlDataType(): BigQuery.Schema.StandardSqlDataType;
        // Create a new instance of StandardSqlField
        newStandardSqlField(): BigQuery.Schema.StandardSqlField;
        // Create a new instance of StandardSqlStructType
        newStandardSqlStructType(): BigQuery.Schema.StandardSqlStructType;
        // Create a new instance of StandardSqlTableType
        newStandardSqlTableType(): BigQuery.Schema.StandardSqlTableType;
        // Create a new instance of StorageDescriptor
        newStorageDescriptor(): BigQuery.Schema.StorageDescriptor;
        // Create a new instance of StoredColumnsUnusedReason
        newStoredColumnsUnusedReason(): BigQuery.Schema.StoredColumnsUnusedReason;
        // Create a new instance of StoredColumnsUsage
        newStoredColumnsUsage(): BigQuery.Schema.StoredColumnsUsage;
        // Create a new instance of Streamingbuffer
        newStreamingbuffer(): BigQuery.Schema.Streamingbuffer;
        // Create a new instance of StringHparamSearchSpace
        newStringHparamSearchSpace(): BigQuery.Schema.StringHparamSearchSpace;
        // Create a new instance of SystemVariables
        newSystemVariables(): BigQuery.Schema.SystemVariables;
        // Create a new instance of Table
        newTable(): BigQuery.Schema.Table;
        // Create a new instance of TableChangeInsight
        newTableChangeInsight(): BigQuery.Schema.TableChangeInsight;
        // Create a new instance of TableConstraints
        newTableConstraints(): BigQuery.Schema.TableConstraints;
        // Create a new instance of TableConstraintsForeignKeys
        newTableConstraintsForeignKeys(): NonNullable<
            NonNullable<BigQuery.Schema.TableConstraints["foreignKeys"]>[number]
        >;
        // Create a new instance of TableConstraintsForeignKeysColumnReferences
        newTableConstraintsForeignKeysColumnReferences(): NonNullable<
            NonNullable<BigQuery.Schema.TableConstraints["foreignKeys"]>[number]["columnReferences"]
        >;
        // Create a new instance of TableConstraintsForeignKeysReferencedTable
        newTableConstraintsForeignKeysReferencedTable(): NonNullable<
            NonNullable<BigQuery.Schema.TableConstraints["foreignKeys"]>[number]["referencedTable"]
        >;
        // Create a new instance of TableConstraintsPrimaryKey
        newTableConstraintsPrimaryKey(): NonNullable<BigQuery.Schema.TableConstraints["primaryKey"]>;
        // Create a new instance of TableDataInsertAllRequest
        newTableDataInsertAllRequest(): BigQuery.Schema.TableDataInsertAllRequest;
        // Create a new instance of TableDataInsertAllRequestRows
        newTableDataInsertAllRequestRows(): BigQuery.Schema.TableDataInsertAllRequestRows;
        // Create a new instance of TableFieldSchema
        newTableFieldSchema(): BigQuery.Schema.TableFieldSchema;
        // Create a new instance of TableFieldSchemaCategories
        newTableFieldSchemaCategories(): BigQuery.Schema.TableFieldSchemaCategories;
        // Create a new instance of TableFieldSchemaDataGovernanceTagsInfo
        newTableFieldSchemaDataGovernanceTagsInfo(): NonNullable<
            BigQuery.Schema.TableFieldSchema["dataGovernanceTagsInfo"]
        >;
        // Create a new instance of TableFieldSchemaPolicyTags
        newTableFieldSchemaPolicyTags(): NonNullable<BigQuery.Schema.TableFieldSchema["policyTags"]>;
        // Create a new instance of TableFieldSchemaRangeElementType
        newTableFieldSchemaRangeElementType(): NonNullable<BigQuery.Schema.TableFieldSchema["rangeElementType"]>;
        // Create a new instance of TableMetadataCacheUsage
        newTableMetadataCacheUsage(): BigQuery.Schema.TableMetadataCacheUsage;
        // Create a new instance of TableReference
        newTableReference(): BigQuery.Schema.TableReference;
        // Create a new instance of TableReplicationInfo
        newTableReplicationInfo(): BigQuery.Schema.TableReplicationInfo;
        // Create a new instance of TableSchema
        newTableSchema(): BigQuery.Schema.TableSchema;
        // Create a new instance of TestIamPermissionsRequest
        newTestIamPermissionsRequest(): BigQuery.Schema.TestIamPermissionsRequest;
        // Create a new instance of TimePartitioning
        newTimePartitioning(): BigQuery.Schema.TimePartitioning;
        // Create a new instance of TrainingOptions
        newTrainingOptions(): BigQuery.Schema.TrainingOptions;
        // Create a new instance of TrainingRun
        newTrainingRun(): BigQuery.Schema.TrainingRun;
        // Create a new instance of TransactionInfo
        newTransactionInfo(): BigQuery.Schema.TransactionInfo;
        // Create a new instance of TransformColumn
        newTransformColumn(): BigQuery.Schema.TransformColumn;
        // Create a new instance of UndeleteDatasetRequest
        newUndeleteDatasetRequest(): BigQuery.Schema.UndeleteDatasetRequest;
        // Create a new instance of UserDefinedFunctionResource
        newUserDefinedFunctionResource(): BigQuery.Schema.UserDefinedFunctionResource;
        // Create a new instance of VectorSearchStatistics
        newVectorSearchStatistics(): BigQuery.Schema.VectorSearchStatistics;
        // Create a new instance of ViewDefinition
        newViewDefinition(): BigQuery.Schema.ViewDefinition;
    }
}

/**
 * The `BigQuery` advanced service must be enabled.
 */
declare var BigQuery: GoogleAppsScript.BigQuery | undefined;
