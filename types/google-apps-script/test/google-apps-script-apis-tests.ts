// Tests for Google Apps Script Advanced Services APIs
// These tests verify that the global service variables are optional
// and that their properties are required when the service is defined.

function testAdsense() {
    if (!Adsense) return;
    // $ExpectType Adsense
    const adsense = Adsense;
    // $ExpectType AccountsCollection
    const accounts = adsense.Accounts;
    // $ExpectType Accounts
    const list = accounts.list();
}

function testCalendar() {
    if (!Calendar) return;
    // $ExpectType Calendar
    const calendar = Calendar;
    // $ExpectType AclCollection
    const acl = calendar.Acl;
    // $ExpectType Acl
    const list = acl.list("primary");
}

function testDriveV2() {
    if (!Drive_v2) return; // Drive v2 global is Drive_v2
    // $ExpectType Drive_v2
    const drive = Drive_v2;
    // $ExpectType FilesCollection
    const files = drive.Files;
    // $ExpectType FileList
    const list = files.list();
}

function testDriveV3() {
    if (!Drive) return; // Drive v3 global is Drive
    // $ExpectType Drive
    const drive = Drive;
    // $ExpectType FilesCollection
    const files = drive.Files;
    // $ExpectType FileList
    const list = files.list();
}

function testAdminDirectory() {
    if (!AdminDirectory) return;
    // $ExpectType AdminDirectory
    const admin = AdminDirectory;
    // $ExpectType UsersCollection
    const users = admin.Users;
    // $ExpectType Users
    const list = users.list();
}

function testSheets() {
    if (!Sheets) return;
    // $ExpectType Sheets
    const sheets = Sheets;
    // $ExpectType SpreadsheetsCollection
    const spreadsheets = sheets.Spreadsheets;
    // $ExpectType Spreadsheet
    const create = spreadsheets.create({});
    // $ExpectType Spreadsheet
    const get1 = Sheets.Spreadsheets.get("spreeadsheet_id");
    // $ExpectType Spreadsheet
    const get2 = Sheets.Spreadsheets.get("spreeadsheet_id", {});
    // $ExpectType Spreadsheet
    const getByDataFilter1 = Sheets.Spreadsheets.getByDataFilter(
        Sheets.newGetSpreadsheetByDataFilterRequest(),
        "spreeadsheet_id",
    );
    // $ExpectType Spreadsheet
    const getByDataFilter2 = Sheets.Spreadsheets.getByDataFilter(
        Sheets.newGetSpreadsheetByDataFilterRequest(),
        "spreeadsheet_id",
        {},
    );
}

function testSheetShallow() {
    if (!Sheets) return;
    // $ExpectType Spreadsheet
    const spreadsheet = Sheets.Spreadsheets.get("spreeadsheet_id");
    // $ExpectType Sheet
    const sheet = spreadsheet.sheets![0]!;
    // $ExpectType BandedRange[];
    const bandedRanges = sheet.bandedRanges!;
    // $ExpectType BasicFilter;
    const basicFilter = sheet.basicFilter!;
    // $ExpectType EmbeddedChart[]
    const charts = sheet.charts!;
    // $ExpectType DimensionGroup[]
    const columnGroups = sheet.columnGroups!;
    // $ExpectType ConditionalFormatRule[]
    const conditionalFormats = sheet.conditionalFormats!;
    // $ExpectType GridData[]
    const data = sheet.data!;
    // $ExpectType DeveloperMetadata[]
    const developerMetadata = sheet.developerMetadata!;
    // $ExpectType FilterView[]
    const filterViews = sheet.filterViews!;
    // $ExpectType GridRange[]
    const merges = sheet.merges!;
    // $ExpectType SheetProperties
    const properties = sheet.properties!;
    // $ExpectType ProtectedRange[]
    const protectedRanges = sheet.protectedRanges!;
    // $ExpectType DimensionGroup[]
    const rowGroups = sheet.rowGroups!;
    // TODO: ExpectType Slicer[] const slicers = sheet.slicers!;
    // $ExpectType Table[]
    const tables = sheet.tables!;
}

function testSheetsTables() {
    if (!Sheets) return;
    // $ExpectType AddTableRequest
    const addTableReq = Sheets.newAddTableRequest();
    // $ExpectType DeleteTableRequest
    const deleteTableReq = Sheets.newDeleteTableRequest();
    // $ExpectType Table
    const table = Sheets.newTable();
    // $ExpectType TableColumnDataValidationRule
    const tableColumnDataValidationRule = Sheets.newTableColumnDataValidationRule();
    // $ExpectType TableColumnProperties
    const tableColumnProperties = Sheets.newTableColumnProperties();
    // $ExpectType TableRowsProperties
    const tableRowsProperties = Sheets.newTableRowsProperties();
    // $ExpectType UpdateTableRequest
    const updateTableReq = Sheets.newUpdateTableRequest();

    // Test Table interface
    tableColumnDataValidationRule.condition = { "values": [{ "userEnteredValue": "option1" }] };
    tableColumnProperties.columnIndex = 1;
    tableColumnProperties.columnName = "Col1";
    tableColumnProperties.columnType = "ONE_OF_LIST";
    tableColumnProperties.dataValidationRule = tableColumnDataValidationRule;
    tableRowsProperties.firstBandColorStyle = { themeColor: "blue" };
    tableRowsProperties.footerColorStyle = { themeColor: "cyan" };
    tableRowsProperties.headerColorStyle = { themeColor: "magenta" };
    tableRowsProperties.secondBandColorStyle = { themeColor: "mauve" };
    table.columnProperties = [tableColumnProperties];
    table.name = "Table1";
    table.range = {
        endColumnIndex: 3,
        endRowIndex: 5,
        sheetId: 1234,
        startColumnIndex: 1,
        startRowIndex: 1,
    };
    table.rowsProperties = tableRowsProperties;
    table.tableId = "1729";

    // Test table batch requests and response
    const batchResp = Sheets.Spreadsheets.batchUpdate(
        {
            requests: [
                {
                    addTable: addTableReq,
                },
                {
                    deleteTable: deleteTableReq,
                },
                {
                    updateTable: updateTableReq,
                },
            ],
        },
        "spreadsheet_id",
    );
    // $ExpectType AddTableResponse
    const addTableResp = batchResp.replies![0].addTable!;

    // Test tableId in various types
    // $ExpectType string
    const tableId1 = Sheets.newAppendCellsRequest().tableId!;
    // $ExpectType string
    const tableId2 = Sheets.newBasicFilter().tableId!;
    // $ExpectType string
    const tableId3 = Sheets.newFilterView().tableId!;
    // $ExpectType string
    const tableId4 = Sheets.newProtectedRange().tableId!;
    // $ExpectType string
    const tableId5 = Sheets.newFilterView().tableId!;

    // Test excludeTablesInBandedRanges field in one type
    // $ExpectType boolean
    const excludeTablesInBandedRanges = Sheets.newGetSpreadsheetByDataFilterRequest().excludeTablesInBandedRanges!;
}

function testSlides() {
    if (!Slides) return;
    // $ExpectType Slides
    const slides = Slides;
    // $ExpectType PresentationsCollection
    const presentations = slides.Presentations;
    // $ExpectType Presentation
    const create = presentations.create({});
}

function testGmail() {
    if (!Gmail) return;
    // $ExpectType Gmail
    const gmail = Gmail;
    // $ExpectType UsersCollection
    const users = gmail.Users;
    // $ExpectType Profile
    const profile = users.getProfile("me");
}

function testTasks() {
    if (!Tasks) return;
    // $ExpectType Tasks
    const tasks = Tasks;
    // $ExpectType TasklistsCollection
    const tasklists = tasks.Tasklists;
    // $ExpectType TaskLists
    const list = tasklists.list();
}

function testYouTube() {
    if (!YouTube) return;
    // $ExpectType YouTube
    const youtube = YouTube;
    // $ExpectType VideosCollection
    const videos = youtube.Videos;
    // $ExpectType VideoListResponse
    const list = videos.list("snippet");
}

function testBigQuery() {
    if (!BigQuery) return;
    // $ExpectType BigQuery
    const bigquery = BigQuery;
    // $ExpectType JobsCollection
    const jobs = bigquery.Jobs;
    // $ExpectType JobList
    const list = jobs.list("project-id");

    const dataset: GoogleAppsScript.BigQuery.Schema.Dataset = {
        access: [{
            condition: { expression: "resource.name.startsWith('projects/')" },
            dataset: {
                dataset: { datasetId: "dataset", projectId: "project" },
                targetTypes: ["TARGET_TYPE_UNSPECIFIED"],
            },
            domain: "example.com",
            groupByEmail: "group@example.com",
            iamMember: "member",
            role: "READER",
            routine: { datasetId: "dataset", projectId: "project", routineId: "routine" },
            specialGroup: "projectReaders",
            userByEmail: "user@example.com",
            view: { datasetId: "dataset", projectId: "project", tableId: "table" },
        }],
        creationTime: "1",
        datasetReference: { datasetId: "dataset", projectId: "project" },
        defaultPartitionExpirationMs: "2",
        defaultTableExpirationMs: "3",
        description: "description",
        etag: "etag",
        friendlyName: "dataset",
        id: "project:dataset",
        kind: "bigquery#dataset",
        labels: { environment: "test" },
        lastModifiedTime: "4",
        location: "US",
        selfLink: "https://example.com/dataset",
        tags: [{ tagKey: "12345/environment", tagValue: "test" }],
        type: "DEFAULT",
    };
    const tableReference: GoogleAppsScript.BigQuery.Schema.TableReference = {
        datasetId: "dataset",
        projectId: "project",
        tableId: "table",
    };
    const fieldSchema: GoogleAppsScript.BigQuery.Schema.TableFieldSchema = {
        categories: { names: ["one", "two"] },
        description: "field",
        fields: [{ name: "nested", type: "STRING" }],
        mode: "NULLABLE",
        name: "field",
        type: "STRING",
    };
    const queryParameter: GoogleAppsScript.BigQuery.Schema.QueryParameter = {
        name: "parameter",
        parameterType: {
            arrayType: { type: "STRING" },
            structTypes: [{ description: "field", name: "field", type: { type: "INT64" } }],
            type: "ARRAY",
        },
        parameterValue: { arrayValues: [{ value: "one" }], structValues: { field: { value: "one" } }, value: "one" },
    };
    const queryRequest: GoogleAppsScript.BigQuery.Schema.QueryRequest = {
        arrowSerializationOptions: {
            bufferCompression: "ZSTD",
            picosTimestampPrecision: "PICOS_TIMESTAMP_PRECISION_UNSPECIFIED",
        },
        connectionProperties: [{ key: "time_zone", value: "UTC" }],
        continuous: false,
        createSession: true,
        defaultDataset: tableReference,
        destinationEncryptionConfiguration: { kmsKeyName: "key" },
        dryRun: false,
        formatOptions: { useInt64Timestamp: true },
        jobCreationMode: "JOB_CREATION_OPTIONAL",
        jobTimeoutMs: "1000",
        kind: "bigquery#queryRequest",
        labels: { environment: "test" },
        location: "US",
        maximumBytesBilled: "1000",
        maxResults: 10,
        maxSlots: 10,
        parameterMode: "NAMED",
        preserveNulls: true,
        query: "select 1",
        queryParameters: [queryParameter],
        queryResultsFormat: "STRUCT_ENCODING",
        requestId: "request-id",
        reservation: "projects/project/locations/US/reservations/reservation",
        timeoutMs: 1000,
        useLegacySql: false,
        useQueryCache: true,
        writeIncrementalResults: false,
    };
    const loadConfiguration: GoogleAppsScript.BigQuery.Schema.JobConfigurationLoad = {
        allowJaggedRows: true,
        allowQuotedNewlines: true,
        autodetect: true,
        clustering: { fields: ["field"] },
        createDisposition: "CREATE_IF_NEEDED",
        destinationEncryptionConfiguration: { kmsKeyName: "key" },
        destinationTable: tableReference,
        destinationTableProperties: { description: "description", friendlyName: "table", labels: { key: "value" } },
        encoding: "UTF-8",
        fieldDelimiter: ",",
        ignoreUnknownValues: true,
        maxBadRecords: 1,
        nullMarker: "NULL",
        projectionFields: ["field"],
        quote: "\"",
        rangePartitioning: { field: "id", range: { end: "10", interval: "1", start: "0" } },
        schema: { fields: [fieldSchema] },
        schemaInline: "field:STRING",
        schemaInlineFormat: "CSV",
        schemaUpdateOptions: ["ALLOW_FIELD_ADDITION"],
        skipLeadingRows: 1,
        sourceFormat: "CSV",
        sourceUris: ["gs://bucket/file.csv"],
        timePartitioning: { expirationMs: "1000", field: "created", requirePartitionFilter: true, type: "DAY" },
        useAvroLogicalTypes: true,
        writeDisposition: "WRITE_APPEND",
    };
    const queryConfiguration: GoogleAppsScript.BigQuery.Schema.JobConfigurationQuery = {
        allowLargeResults: true,
        clustering: { fields: ["field"] },
        createDisposition: "CREATE_IF_NEEDED",
        defaultDataset: tableReference,
        destinationEncryptionConfiguration: { kmsKeyName: "key" },
        destinationTable: tableReference,
        flattenResults: true,
        maximumBillingTier: 1,
        maximumBytesBilled: "1000",
        parameterMode: "NAMED",
        preserveNulls: true,
        priority: "INTERACTIVE",
        query: "select 1",
        queryParameters: [queryParameter],
        rangePartitioning: { field: "id", range: { end: "10", interval: "1", start: "0" } },
        schemaUpdateOptions: ["ALLOW_FIELD_ADDITION"],
        tableDefinitions: { table: { sourceUris: ["gs://bucket/file.csv"] } },
        timePartitioning: { expirationMs: "1000", field: "created", requirePartitionFilter: true, type: "DAY" },
        useLegacySql: false,
        useQueryCache: true,
        userDefinedFunctionResources: [{ inlineCode: "return 1;" }, { resourceUri: "gs://bucket/function.js" }],
        writeDisposition: "WRITE_TRUNCATE",
    };
    const jobConfiguration: GoogleAppsScript.BigQuery.Schema.JobConfiguration = {
        copy: {
            createDisposition: "CREATE_IF_NEEDED",
            destinationEncryptionConfiguration: { kmsKeyName: "key" },
            destinationTable: tableReference,
            sourceTable: tableReference,
            sourceTables: [tableReference],
            writeDisposition: "WRITE_TRUNCATE",
        },
        dryRun: false,
        extract: {
            compression: "GZIP",
            destinationFormat: "CSV",
            destinationUri: "gs://bucket/file.csv",
            destinationUris: ["gs://bucket/file-*.csv"],
            fieldDelimiter: ",",
            printHeader: true,
            sourceTable: tableReference,
        },
        jobTimeoutMs: "1000",
        jobType: "QUERY",
        labels: { environment: "test" },
        load: loadConfiguration,
        maxSlots: 10,
        query: queryConfiguration,
        reservation: "projects/project/locations/US/reservations/reservation",
    };
    const error: GoogleAppsScript.BigQuery.Schema.ErrorProto = {
        debugInfo: "debug",
        location: "query",
        message: "message",
        reason: "invalid",
    };
    const statistics: GoogleAppsScript.BigQuery.Schema.JobStatistics = {
        completionRatio: 1,
        creationTime: "1",
        endTime: "2",
        extract: { destinationUriFileCounts: ["1"], inputBytes: "2" },
        load: { badRecords: "0", inputFileBytes: "1", inputFiles: "1", outputBytes: "2", outputRows: "3" },
        numChildJobs: "0",
        parentJobId: "parent",
        query: {
            billingTier: 1,
            cacheHit: true,
            ddlOperationPerformed: "CREATE_TABLE",
            ddlTargetRoutine: { datasetId: "dataset", projectId: "project", routineId: "routine" },
            ddlTargetTable: tableReference,
            estimatedBytesProcessed: "10",
            modelTraining: { currentIteration: 1, expectedTotalIterations: "2" },
            modelTrainingCurrentIteration: 1,
            modelTrainingExpectedTotalIteration: "2",
            numDmlAffectedRows: "1",
            queryPlan: [{
                completedParallelInputs: "1",
                computeMsAvg: "1",
                computeMsMax: "2",
                computeRatioAvg: 0.5,
                computeRatioMax: 1,
                endMs: "2",
                id: "stage",
                inputStages: ["input"],
                name: "stage",
                parallelInputs: "1",
                readMsAvg: "1",
                readMsMax: "2",
                readRatioAvg: 0.5,
                readRatioMax: 1,
                recordsRead: "1",
                recordsWritten: "1",
                shuffleOutputBytes: "1",
                shuffleOutputBytesSpilled: "0",
                startMs: "0",
                status: "COMPLETE",
                steps: [{ kind: "READ", substeps: ["step"] }],
                waitMsAvg: "1",
                waitMsMax: "2",
                waitRatioAvg: 0.5,
                waitRatioMax: 1,
                writeMsAvg: "1",
                writeMsMax: "2",
                writeRatioAvg: 0.5,
                writeRatioMax: 1,
            }],
            referencedTables: [tableReference],
            reservationUsage: [{ name: "reservation", slotMs: "1" }],
            schema: { fields: [fieldSchema] },
            statementType: "SELECT",
            timeline: [{ activeUnits: "1", completedUnits: "1", elapsedMs: "1", pendingUnits: "0", totalSlotMs: "1" }],
            totalBytesBilled: "1",
            totalBytesProcessed: "1",
            totalBytesProcessedAccuracy: "PRECISE",
            totalPartitionsProcessed: "1",
            totalSlotMs: "1",
            undeclaredQueryParameters: [queryParameter],
        },
        quotaDeferments: ["quota"],
        reservationUsage: [{ name: "reservation", slotMs: "1" }],
        startTime: "0",
        totalBytesProcessed: "10",
        totalSlotMs: "1",
    };
    const job: GoogleAppsScript.BigQuery.Schema.Job = {
        configuration: jobConfiguration,
        etag: "etag",
        id: "job",
        jobCreationReason: { code: "REQUESTED" },
        jobReference: { jobId: "job", location: "US", projectId: "project" },
        kind: "bigquery#job",
        principal_subject: "user@example.com",
        selfLink: "https://example.com/job",
        statistics,
        status: { errorResult: error, errors: [error], state: "DONE" },
        user_email: "user@example.com",
    };
    const response: GoogleAppsScript.BigQuery.Schema.QueryResponse = {
        cacheHit: true,
        creationTime: "1",
        dmlStats: { deletedRowCount: "0", insertedRowCount: "1", updatedRowCount: "0" },
        endTime: "2",
        errors: [error],
        jobComplete: true,
        jobCreationReason: { code: "REQUESTED" },
        jobReference: job.jobReference,
        kind: "bigquery#queryResponse",
        numDmlAffectedRows: "1",
        pageToken: "token",
        queryId: "query-id",
        rows: [{ f: [{ v: { value: "one" } }] }],
        schema: { fields: [fieldSchema] },
        startTime: "0",
        totalBytesBilled: "1",
        totalBytesProcessed: "1",
        totalRows: "1",
    };
    const table: GoogleAppsScript.BigQuery.Schema.Table = {
        clustering: { fields: ["field"] },
        creationTime: "1",
        description: "table",
        encryptionConfiguration: { kmsKeyName: "key" },
        etag: "etag",
        expirationTime: "2",
        externalDataConfiguration: {
            autodetect: true,
            bigtableOptions: {
                columnFamilies: [{
                    columns: [{
                        encoding: "UTF-8",
                        fieldName: "field",
                        onlyReadLatest: true,
                        qualifierEncoded: "encoded",
                        qualifierString: "qualifier",
                        type: "STRING",
                    }],
                    encoding: "UTF-8",
                    familyId: "family",
                    onlyReadLatest: true,
                    type: "STRING",
                }],
                ignoreUnspecifiedColumnFamilies: true,
                readRowkeyAsString: true,
            },
            compression: "GZIP",
            csvOptions: {
                allowJaggedRows: true,
                allowQuotedNewlines: true,
                encoding: "UTF-8",
                fieldDelimiter: ",",
                quote: "\"",
                skipLeadingRows: "1",
            },
            googleSheetsOptions: { range: "Sheet1!A:B", skipLeadingRows: "1" },
            ignoreUnknownValues: true,
            maxBadRecords: 1,
            schema: { fields: [fieldSchema] },
            sourceFormat: "CSV",
            sourceUris: ["gs://bucket/file.csv"],
        },
        friendlyName: "table",
        id: "project:dataset.table",
        kind: "bigquery#table",
        labels: { environment: "test" },
        lastModifiedTime: "3",
        location: "US",
        materializedView: { lastRefreshTime: "4", query: "select 1" },
        model: {
            modelOptions: { labels: ["label"], lossType: "MEAN_SQUARED_LOSS", modelType: "LINEAR_REG" },
            trainingRuns: [{
                iterationResults: [{ durationMs: "1", evalLoss: 0.1, index: 1, learnRate: 0.1, trainingLoss: 0.1 }],
                startTime: "0",
                state: "SUCCEEDED",
                trainingOptions: {
                    earlyStop: true,
                    l1Reg: 0.1,
                    l2Reg: 0.1,
                    learnRate: 0.1,
                    learnRateStrategy: "LINE_SEARCH",
                    lineSearchInitLearnRate: 0.1,
                    maxIteration: "10",
                    minRelProgress: 0.1,
                    warmStart: true,
                },
            }],
        },
        numBytes: "1",
        numLongTermBytes: "1",
        numPhysicalBytes: "1",
        numRows: "1",
        rangePartitioning: { field: "id", range: { end: "10", interval: "1", start: "0" } },
        requirePartitionFilter: true,
        schema: { fields: [fieldSchema] },
        selfLink: "https://example.com/table",
        streamingBuffer: { estimatedBytes: "1", estimatedRows: "1", oldestEntryTime: "1" },
        tableReference,
        timePartitioning: { expirationMs: "1", field: "created", requirePartitionFilter: true, type: "DAY" },
        type: "TABLE",
        view: {
            query: "select 1",
            useLegacySql: false,
            userDefinedFunctionResources: [{ inlineCode: "return 1;", resourceUri: "gs://bucket/function.js" }],
        },
    };
    const datasetListDataset: GoogleAppsScript.BigQuery.Schema.DatasetListDatasets = {
        datasetReference: tableReference,
        friendlyName: "dataset",
        id: "dataset",
        kind: "bigquery#dataset",
        labels: { environment: "test" },
        location: "US",
    };
    const datasetList: GoogleAppsScript.BigQuery.Schema.DatasetList = {
        datasets: [datasetListDataset],
        etag: "etag",
        kind: "bigquery#datasetList",
        nextPageToken: "token",
    };
    const getQueryResults: GoogleAppsScript.BigQuery.Schema.GetQueryResultsResponse = {
        cacheHit: true,
        errors: [error],
        etag: "etag",
        jobComplete: true,
        jobReference: job.jobReference,
        kind: "bigquery#getQueryResultsResponse",
        numDmlAffectedRows: "1",
        pageToken: "token",
        rows: [{ f: [{ v: { value: "one" } }] }],
        schema: { fields: [fieldSchema] },
        totalBytesProcessed: "1",
        totalRows: "1",
    };
    const serviceAccount: GoogleAppsScript.BigQuery.Schema.GetServiceAccountResponse = {
        email: "service-account@example.com",
        kind: "bigquery#getServiceAccountResponse",
    };
    const jobCancel: GoogleAppsScript.BigQuery.Schema.JobCancelResponse = { job, kind: "bigquery#jobCancelResponse" };
    const jobListJob: GoogleAppsScript.BigQuery.Schema.JobListJobs = {
        configuration: jobConfiguration,
        errorResult: error,
        id: "job",
        jobReference: job.jobReference,
        kind: "bigquery#job",
        state: "DONE",
        statistics,
        status: { errorResult: error, errors: [error], state: "DONE" },
        user_email: "user@example.com",
    };
    const jobList: GoogleAppsScript.BigQuery.Schema.JobList = {
        etag: "etag",
        jobs: [jobListJob],
        kind: "bigquery#jobList",
        nextPageToken: "token",
    };
    const project: GoogleAppsScript.BigQuery.Schema.ProjectListProjects = {
        friendlyName: "project",
        id: "project",
        kind: "bigquery#project",
        numericId: "1",
        projectReference: { projectId: "project" },
    };
    const projectList: GoogleAppsScript.BigQuery.Schema.ProjectList = {
        etag: "etag",
        kind: "bigquery#projectList",
        nextPageToken: "token",
        projects: [project],
        totalItems: 1,
    };
    const tableDataList: GoogleAppsScript.BigQuery.Schema.TableDataList = {
        etag: "etag",
        kind: "bigquery#tableDataList",
        pageToken: "token",
        rows: [{ f: [{ v: { value: "one" } }] }],
        totalRows: "1",
    };
    const insertAllResponse: GoogleAppsScript.BigQuery.Schema.TableDataInsertAllResponse = {
        insertErrors: [{ errors: [error], index: 0 }],
        kind: "bigquery#tableDataInsertAllResponse",
    };
    const tableListTable: GoogleAppsScript.BigQuery.Schema.TableListTables = {
        clustering: { fields: ["field"] },
        creationTime: "1",
        expirationTime: "2",
        friendlyName: "table",
        id: "table",
        kind: "bigquery#table",
        labels: { environment: "test" },
        tableReference,
        timePartitioning: { expirationMs: "1", field: "created", requirePartitionFilter: true, type: "DAY" },
        type: "TABLE",
        view: { useLegacySql: false },
    };
    const tableList: GoogleAppsScript.BigQuery.Schema.TableList = {
        etag: "etag",
        kind: "bigquery#tableList",
        nextPageToken: "token",
        tables: [tableListTable],
        totalItems: 1,
    };

    console.log(
        dataset,
        datasetList,
        getQueryResults,
        serviceAccount,
        jobCancel,
        jobList,
        projectList,
        response,
        tableDataList,
        insertAllResponse,
        tableList,
        table,
    );

    const factories = [
        bigquery.newBigQueryModelTraining(),
        bigquery.newBigtableColumn(),
        bigquery.newBigtableColumnFamily(),
        bigquery.newBigtableOptions(),
        bigquery.newBqmlIterationResult(),
        bigquery.newBqmlTrainingRun(),
        bigquery.newBqmlTrainingRunTrainingOptions(),
        bigquery.newClustering(),
        bigquery.newCsvOptions(),
        bigquery.newDataset(),
        bigquery.newDatasetAccess(),
        bigquery.newDatasetReference(),
        bigquery.newDestinationTableProperties(),
        bigquery.newEncryptionConfiguration(),
        bigquery.newErrorProto(),
        bigquery.newExplainQueryStage(),
        bigquery.newExplainQueryStep(),
        bigquery.newExternalDataConfiguration(),
        bigquery.newGoogleSheetsOptions(),
        bigquery.newJob(),
        bigquery.newJobConfiguration(),
        bigquery.newJobConfigurationExtract(),
        bigquery.newJobConfigurationLoad(),
        bigquery.newJobConfigurationQuery(),
        bigquery.newJobConfigurationTableCopy(),
        bigquery.newJobReference(),
        bigquery.newJobStatistics(),
        bigquery.newJobStatistics2(),
        bigquery.newJobStatistics2ReservationUsage(),
        bigquery.newJobStatistics3(),
        bigquery.newJobStatistics4(),
        bigquery.newJobStatisticsReservationUsage(),
        bigquery.newJobStatus(),
        bigquery.newMaterializedViewDefinition(),
        bigquery.newModelDefinition(),
        bigquery.newModelDefinitionModelOptions(),
        bigquery.newQueryParameter(),
        bigquery.newQueryParameterType(),
        bigquery.newQueryParameterTypeStructTypes(),
        bigquery.newQueryParameterValue(),
        bigquery.newQueryRequest(),
        bigquery.newQueryTimelineSample(),
        bigquery.newRangePartitioning(),
        bigquery.newRangePartitioningRange(),
        bigquery.newRoutineReference(),
        bigquery.newStreamingbuffer(),
        bigquery.newTable(),
        bigquery.newTableDataInsertAllRequest(),
        bigquery.newTableDataInsertAllRequestRows(),
        bigquery.newTableFieldSchema(),
        bigquery.newTableFieldSchemaCategories(),
        bigquery.newTableReference(),
        bigquery.newTableSchema(),
        bigquery.newTimePartitioning(),
        bigquery.newUserDefinedFunctionResource(),
        bigquery.newViewDefinition(),
    ];
    console.log(factories);

    const datasets = bigquery.Datasets;
    datasets.get("project-id", "dataset-id");
    datasets.get("project-id", "dataset-id", {});
    datasets.get("project-id", "dataset-id", { accessPolicyVersion: 3, datasetView: "FULL" });
    datasets.insert(dataset, "project-id");
    datasets.insert(dataset, "project-id", {});
    datasets.insert(dataset, "project-id", { accessPolicyVersion: 3 });
    datasets.list("project-id");
    datasets.list("project-id", {});
    datasets.list("project-id", { all: true, filter: "labels.env:test", maxResults: 10, pageToken: "token" });
    datasets.patch(dataset, "project-id", "dataset-id");
    datasets.patch(dataset, "project-id", "dataset-id", {});
    datasets.patch(dataset, "project-id", "dataset-id", {
        accessPolicyVersion: 3,
        updateMode: "UPDATE_MODE_UNSPECIFIED",
    });
    datasets.remove("project-id", "dataset-id");
    datasets.remove("project-id", "dataset-id", {});
    datasets.remove("project-id", "dataset-id", { deleteContents: true });
    datasets.undelete({}, "project-id", "dataset-id");
    datasets.undelete({ deletionTime: "deletionTime" }, "project-id", "dataset-id");
    datasets.update(dataset, "project-id", "dataset-id");
    datasets.update(dataset, "project-id", "dataset-id", {});
    datasets.update(dataset, "project-id", "dataset-id", {
        accessPolicyVersion: 3,
        updateMode: "UPDATE_MODE_UNSPECIFIED",
    });

    jobs.cancel("project-id", "job-id");
    jobs.cancel("project-id", "job-id", {});
    jobs.cancel("project-id", "job-id", { location: "US" });
    jobs.remove("project-id", "job-id");
    jobs.remove("project-id", "job-id", {});
    jobs.remove("project-id", "job-id", { location: "US" });
    jobs.get("project-id", "job-id");
    jobs.get("project-id", "job-id", {});
    jobs.get("project-id", "job-id", { location: "US" });
    jobs.getQueryResults("project-id", "job-id");
    jobs.getQueryResults("project-id", "job-id", {});
    jobs.getQueryResults("project-id", "job-id", {
        location: "US",
        maxResults: 10,
        pageToken: "token",
        startIndex: "0",
        timeoutMs: 1000,
        "formatOptions.timestampOutputFormat": "TIMESTAMP_OUTPUT_FORMAT_UNSPECIFIED",
        "formatOptions.useInt64Timestamp": true,
    });
    jobs.insert({}, "project-id");
    jobs.insert(job, "project-id");
    jobs.list("project-id");
    jobs.list("project-id", {});
    jobs.list("project-id", {
        allUsers: true,
        maxCreationTime: "2",
        maxResults: 10,
        minCreationTime: "1",
        pageToken: "token",
        parentJobId: "parent",
        projection: "minimal",
        stateFilter: "running",
    });
    jobs.query(queryRequest, "project-id");

    const projects = bigquery.Projects;
    projects.getServiceAccount("project-id");
    projects.list();
    projects.list({});
    projects.list({ maxResults: 10, pageToken: "token" });

    const tabledata = bigquery.Tabledata;
    tabledata.insertAll({}, "project-id", "dataset-id", "table-id");
    const insertAll: GoogleAppsScript.BigQuery.Schema.TableDataInsertAllRequest = {
        ignoreUnknownValues: true,
        kind: "bigquery#tableDataInsertAllRequest",
        rows: [{ insertId: "1", json: { field: "value" } }],
        skipInvalidRows: true,
        templateSuffix: "_suffix",
    };
    tabledata.insertAll(insertAll, "project-id", "dataset-id", "table-id");
    tabledata.list("project-id", "dataset-id", "table-id");
    tabledata.list("project-id", "dataset-id", "table-id", {});
    tabledata.list("project-id", "dataset-id", "table-id", {
        "formatOptions.timestampOutputFormat": "TIMESTAMP_OUTPUT_FORMAT_UNSPECIFIED",
        "formatOptions.useInt64Timestamp": true,
        maxResults: 10,
        pageToken: "token",
        selectedFields: "field",
        startIndex: "0",
    });

    const tables = bigquery.Tables;
    tables.get("project-id", "dataset-id", "table-id");
    tables.get("project-id", "dataset-id", "table-id", {});
    tables.get("project-id", "dataset-id", "table-id", { selectedFields: "schema", view: "FULL" });
    tables.getIamPolicy({}, "projects/project/datasets/dataset/tables/table");
    tables.insert(table, "project-id", "dataset-id");
    tables.list("project-id", "dataset-id");
    tables.list("project-id", "dataset-id", {});
    tables.list("project-id", "dataset-id", { maxResults: 10, pageToken: "token" });
    tables.patch(table, "project-id", "dataset-id", "table-id");
    tables.patch(table, "project-id", "dataset-id", "table-id", {});
    tables.patch(table, "project-id", "dataset-id", "table-id", { autodetect_schema: true });
    tables.remove("project-id", "dataset-id", "table-id");
    tables.setIamPolicy({}, "projects/project/datasets/dataset/tables/table");
    tables.setIamPolicy({ policy: {}, updateMask: "" }, "projects/project/datasets/dataset/tables/table");
    tables.setIamPolicy({
        policy: {
            auditConfigs: [{
                auditLogConfigs: [
                    {
                        exemptedMembers: ["exemptedMembers"],
                        logType: "LOG_TYPE_UNSPECIFIED",
                    },
                ],
            }],
            bindings: [{
                condition: {
                    description: "description",
                    expression: "expression",
                    location: "location",
                    title: "title",
                },
                members: ["members"],
                role: "role",
            }],
            etag: "etag",
            version: -1,
        },
    }, "projects/project/datasets/dataset/tables/table");
    tables.testIamPermissions({}, "projects/project/datasets/dataset/tables/table");
    tables.testIamPermissions({ permissions: ["permissions"] }, "projects/project/datasets/dataset/tables/table");
    tables.update(table, "project-id", "dataset-id", "table-id");
    tables.update(table, "project-id", "dataset-id", "table-id", {});
    tables.update(table, "project-id", "dataset-id", "table-id", { autodetect_schema: false });
}

function testClassroom() {
    if (!Classroom) return;
    // $ExpectType Classroom
    const classroom = Classroom;
    // $ExpectType CoursesCollection
    const courses = classroom.Courses;
    // $ExpectType ListCoursesResponse
    const list = courses.list();
}

function testDfareporting() {
    if (!Dfareporting) return;
    // $ExpectType Dfareporting
    const dfareporting = Dfareporting;
    // $ExpectType AccountUserProfilesCollection
    const accountUserProfiles = dfareporting.AccountUserProfiles;
    // $ExpectType AccountUserProfilesListResponse
    const list = accountUserProfiles.list("profile-id");
}

function testDocs() {
    if (!Docs) return;
    // $ExpectType Docs
    const docs = Docs;
    // $ExpectType DocumentsCollection
    const documents = docs.Documents;

    const rgbColor: GoogleAppsScript.Docs.Schema.RgbColor = { red: 0.2, green: 0.4, blue: 0.8 };
    const optionalColor: GoogleAppsScript.Docs.Schema.OptionalColor = { color: { rgbColor } };
    const dimension: GoogleAppsScript.Docs.Schema.Dimension = { magnitude: 72, unit: "PT" };
    const range: GoogleAppsScript.Docs.Schema.Range = {
        startIndex: 1,
        endIndex: 5,
        segmentId: "body",
        tabId: "tab-id",
    };
    const location: GoogleAppsScript.Docs.Schema.Location = { index: 1, segmentId: "body", tabId: "tab-id" };
    const endOfSegmentLocation: GoogleAppsScript.Docs.Schema.EndOfSegmentLocation = {
        segmentId: "body",
        tabId: "tab-id",
    };
    const tabsCriteria: GoogleAppsScript.Docs.Schema.TabsCriteria = { tabIds: ["tab-id"] };
    const tabProperties: GoogleAppsScript.Docs.Schema.TabProperties = {
        iconEmoji: "📄",
        index: 0,
        nestingLevel: 0,
        parentTabId: "parent-tab-id",
        tabId: "tab-id",
        title: "Main",
    };
    const tableCellLocation: GoogleAppsScript.Docs.Schema.TableCellLocation = {
        tableStartLocation: location,
        rowIndex: 0,
        columnIndex: 0,
    };
    const textStyle: GoogleAppsScript.Docs.Schema.TextStyle = {
        backgroundColor: optionalColor,
        baselineOffset: "SUPERSCRIPT",
        bold: true,
        fontSize: dimension,
        foregroundColor: optionalColor,
        italic: true,
        link: {
            url: "https://example.com",
            bookmarkId: "bookmark",
            headingId: "heading",
            bookmark: { id: "bookmark", tabId: "tab-id" },
            heading: { id: "heading", tabId: "tab-id" },
            tabId: "tab-id",
        },
        smallCaps: true,
        strikethrough: true,
        underline: true,
        weightedFontFamily: { fontFamily: "Arial", weight: 400 },
    };
    const paragraphStyle: GoogleAppsScript.Docs.Schema.ParagraphStyle = {
        alignment: "START",
        avoidWidowAndOrphan: true,
        borderBottom: { color: optionalColor, dashStyle: "SOLID", padding: dimension, width: dimension },
        direction: "LEFT_TO_RIGHT",
        headingId: "heading",
        indentEnd: dimension,
        indentFirstLine: dimension,
        indentStart: dimension,
        keepLinesTogether: true,
        keepWithNext: true,
        lineSpacing: 115,
        namedStyleType: "HEADING_1",
        pageBreakBefore: true,
        shading: { backgroundColor: optionalColor },
        spaceAbove: dimension,
        spaceBelow: dimension,
        spacingMode: "COLLAPSE_LISTS",
        tabStops: [{ alignment: "START", offset: dimension }],
    };
    const textRun: GoogleAppsScript.Docs.Schema.TextRun = { content: "Hello, Docs!", textStyle };
    const paragraphElement: GoogleAppsScript.Docs.Schema.ParagraphElement = {
        startIndex: 1,
        endIndex: 12,
        textRun,
        inlineObjectElement: { inlineObjectId: "object-id" },
        pageBreak: { suggestedDeletionIds: ["deletion"], textStyle },
        horizontalRule: { suggestedDeletionIds: ["deletion"], textStyle },
        autoText: { type: "PAGE_NUMBER", suggestedTextStyleChanges: {}, textStyle },
        columnBreak: { suggestedDeletionIds: ["deletion"], textStyle },
        equation: { suggestedDeletionIds: ["deletion"] },
        footnoteReference: { footnoteId: "footnote", textStyle },
        dateElement: {
            dateId: "date-id",
            dateElementProperties: {
                dateFormat: "DATE_FORMAT_ISO8601",
                displayText: "2026-11-07",
                locale: "en",
                timeFormat: "TIME_FORMAT_DISABLED",
                timestamp: "1762473600",
                timeZoneId: "UTC",
            },
        },
        dropdown: {
            dropdownId: "dropdown-id",
            dropdownProperties: {
                displayValue: "Open",
                dropdownDefinitionId: "definition-id",
                selectedOptionId: "option-id",
            },
        },
        person: { personId: "person-id", personProperties: { email: "person@example.com", name: "Person" } },
        richLink: {
            richLinkId: "rich-link-id",
            richLinkProperties: { mimeType: "text/plain", title: "Example", uri: "https://example.com" },
        },
    };
    const paragraph: GoogleAppsScript.Docs.Schema.Paragraph = {
        elements: [paragraphElement],
        paragraphStyle,
        bullet: { listId: "list-id", nestingLevel: 0, textStyle },
        positionedObjectIds: ["positioned-object"],
    };
    const tableCell: GoogleAppsScript.Docs.Schema.TableCell = {
        startIndex: 13,
        endIndex: 18,
        content: [{ startIndex: 13, endIndex: 18, paragraph }],
        tableCellStyle: {
            backgroundColor: optionalColor,
            borderBottom: { color: optionalColor, dashStyle: "SOLID", width: dimension },
            borderLeft: { color: optionalColor, dashStyle: "SOLID", width: dimension },
            borderRight: { color: optionalColor, dashStyle: "SOLID", width: dimension },
            borderTop: { color: optionalColor, dashStyle: "SOLID", width: dimension },
            columnSpan: 1,
            contentAlignment: "MIDDLE",
            paddingBottom: dimension,
            paddingLeft: dimension,
            paddingRight: dimension,
            paddingTop: dimension,
            rowSpan: 1,
        },
    };
    const table: GoogleAppsScript.Docs.Schema.Table = {
        rows: 1,
        columns: 1,
        tableStyle: { tableColumnProperties: [{ widthType: "FIXED_WIDTH", width: dimension }] },
        tableRows: [{
            startIndex: 13,
            endIndex: 18,
            tableCells: [tableCell],
            tableRowStyle: { minRowHeight: dimension, preventOverflow: true, tableHeader: true },
        }],
    };
    const sectionStyle: GoogleAppsScript.Docs.Schema.SectionStyle = {
        contentDirection: "LEFT_TO_RIGHT",
        columnSeparatorStyle: "NONE",
        columnProperties: [{ paddingEnd: dimension, width: dimension }],
        sectionType: "CONTINUOUS",
        defaultFooterId: "footer",
        defaultHeaderId: "header",
        evenPageFooterId: "even-footer",
        evenPageHeaderId: "even-header",
        firstPageFooterId: "first-footer",
        firstPageHeaderId: "first-header",
        flipPageOrientation: true,
        marginBottom: dimension,
        marginFooter: dimension,
        marginHeader: dimension,
        marginLeft: dimension,
        marginRight: dimension,
        marginTop: dimension,
        pageNumberStart: 1,
        useFirstPageHeaderFooter: true,
    };
    const sectionBreak: GoogleAppsScript.Docs.Schema.SectionBreak = { sectionStyle };
    const body: GoogleAppsScript.Docs.Schema.Body = {
        content: [
            { startIndex: 0, endIndex: 12, paragraph },
            { startIndex: 12, endIndex: 18, table },
            { startIndex: 18, endIndex: 18, sectionBreak },
            {
                startIndex: 18,
                endIndex: 18,
                tableOfContents: { content: [{ startIndex: 18, endIndex: 18, paragraph }] },
            },
        ],
    };
    const documentStyle: GoogleAppsScript.Docs.Schema.DocumentStyle = {
        background: { color: optionalColor },
        defaultFooterId: "footer",
        defaultHeaderId: "header",
        firstPageFooterId: "first-footer",
        firstPageHeaderId: "first-header",
        marginBottom: dimension,
        marginLeft: dimension,
        marginRight: dimension,
        marginTop: dimension,
        pageNumberStart: 1,
        pageSize: { width: dimension, height: dimension },
        useEvenPageHeaderFooter: true,
        useFirstPageHeaderFooter: true,
        documentFormat: { documentMode: "PAGES" },
        flipPageOrientation: true,
        marginFooter: dimension,
        marginHeader: dimension,
        useCustomHeaderFooterMargins: true,
    };
    const namedStyle: GoogleAppsScript.Docs.Schema.NamedStyle = {
        namedStyleType: "NORMAL_TEXT",
        paragraphStyle,
        textStyle,
    };
    const namedStyles: GoogleAppsScript.Docs.Schema.NamedStyles = { styles: [namedStyle] };
    const documentTab: GoogleAppsScript.Docs.Schema.DocumentTab = {
        body,
        documentStyle,
        namedStyles,
    };
    const tab: GoogleAppsScript.Docs.Schema.Tab = { tabProperties, documentTab, childTabs: [] };
    const suggestionThread: GoogleAppsScript.Docs.Schema.SuggestionThread = {
        suggestionId: "suggestion-id",
        status: "OPEN",
        summaryText: "Suggested change",
        summaryHtml: "<b>Suggested change</b>",
        headPost: {
            postId: "post-id",
            author: { displayName: "Person", user: "person@example.com", me: false, anonymous: false },
            content: "Change this text",
            contentHtml: "<b>Change this text</b>",
            createTime: "2026-11-07T00:00:00Z",
            updateTime: "2026-11-07T00:00:00Z",
            deleted: false,
            commentAction: "RESOLVE",
            suggestionAction: "ACCEPT",
        },
        replies: [],
    };
    const document: GoogleAppsScript.Docs.Schema.Document = {
        title: "title",
        body,
        documentId: "document-id",
        documentStyle,
        revisionId: "revision-id",
        namedStyles,
        suggestionsViewMode: "PREVIEW_SUGGESTIONS_ACCEPTED",
        footers: {},
        footnotes: {},
        headers: {},
        inlineObjects: {},
        lists: {},
        namedRanges: {},
        positionedObjects: {},
        comments: [{
            commentId: "comment-id",
            status: "OPEN",
            anchorId: "anchor-id",
            plainTextQuote: "Quoted text",
            headPost: {
                postId: "post-id",
                content: "Comment",
                author: { displayName: "Person", user: "person@example.com" },
            },
            replies: [],
        }],
        commentsViewMode: "COMMENTS_VIEW_MODE_INCLUDED",
        suggestions: [suggestionThread],
        tabs: [tab],
        suggestedDocumentStyleChanges: {},
        suggestedNamedStylesChanges: {},
    };

    const tableRange: GoogleAppsScript.Docs.Schema.TableRange = { tableCellLocation, rowSpan: 1, columnSpan: 2 };
    const dropdownDefinition: GoogleAppsScript.Docs.Schema.DropdownDefinition = {
        dropdownDefinitionId: "definition-id",
        dropdownDefinitionProperties: {
            title: "Status",
            options: [{ optionId: "option-id", displayValue: "Open", textStyle }],
        },
    };
    const requests: GoogleAppsScript.Docs.Schema.Request[] = [
        { acceptSuggestion: { suggestionId: "suggestion-id" } },
        { rejectSuggestion: { suggestionId: "suggestion-id" } },
        { deleteSuggestion: { suggestionId: "suggestion-id" } },
        { addCommentReply: { commentId: "comment-id", suggestionId: "suggestion-id", post: { content: "Reply" } } },
        {
            updateCommentPost: {
                commentId: "comment-id",
                postId: "post-id",
                suggestionId: "suggestion-id",
                content: "Updated",
            },
        },
        { deleteCommentReply: { commentId: "comment-id", postId: "post-id", suggestionId: "suggestion-id" } },
        { deleteComment: { commentId: "comment-id" } },
        { insertComment: { content: "Review this", assigneeEmailAddress: "person@example.com", range } },
        { addDocumentTab: { tabProperties } },
        { deleteTab: { tabId: "tab-id" } },
        { updateDocumentTabProperties: { fields: "title,index", tabProperties } },
        { createDropdownDefinition: { dropdownDefinition, tabId: "tab-id" } },
        { deleteDropdownDefinition: { dropdownDefinitionId: "definition-id", tabId: "tab-id" } },
        {
            updateDropdownDefinitionProperties: {
                dropdownDefinitionId: "definition-id",
                dropdownDefinitionProperties: dropdownDefinition.dropdownDefinitionProperties,
                fields: "title,options",
                selectedOptionIdReplacements: { old: "option-id" },
                tabId: "tab-id",
            },
        },
        {
            insertDropdown: {
                dropdownDefinitionId: "definition-id",
                selectedOptionId: "option-id",
                location,
                endOfSegmentLocation,
            },
        },
        {
            updateDropdownProperties: {
                dropdownId: "dropdown-id",
                dropdownProperties: {
                    displayValue: "Open",
                    dropdownDefinitionId: "definition-id",
                    selectedOptionId: "option-id",
                },
                fields: "selectedOptionId",
                tabId: "tab-id",
            },
        },
        { createFooter: { sectionBreakLocation: location, type: "DEFAULT" } },
        { createHeader: { sectionBreakLocation: location, type: "DEFAULT" } },
        { createFootnote: { location, endOfSegmentLocation } },
        { deleteFooter: { footerId: "footer-id", tabId: "tab-id" } },
        { deleteHeader: { headerId: "header-id", tabId: "tab-id" } },
        {
            insertDate: {
                location,
                endOfSegmentLocation,
                dateElementProperties: {
                    dateFormat: "DATE_FORMAT_ISO8601",
                    displayText: "2026-11-07",
                    locale: "en",
                    timeFormat: "TIME_FORMAT_DISABLED",
                    timestamp: "1762473600",
                    timeZoneId: "UTC",
                },
            },
        },
        {
            insertPerson: {
                location,
                endOfSegmentLocation,
                personProperties: { email: "person@example.com", name: "Person" },
            },
        },
        {
            insertRichLink: {
                location,
                endOfSegmentLocation,
                richLinkProperties: { mimeType: "text/plain", title: "Example", uri: "https://example.com" },
            },
        },
        { insertSectionBreak: { location, endOfSegmentLocation, sectionType: "NEXT_PAGE" } },
        { insertTableColumn: { tableCellLocation, insertRight: true } },
        { mergeTableCells: { tableRange } },
        { unmergeTableCells: { tableRange } },
        { pinTableHeaderRows: { tableStartLocation: location, pinnedHeaderRowsCount: 1 } },
        {
            replaceImage: {
                imageObjectId: "image-id",
                imageReplaceMethod: "CENTER_CROP",
                uri: "https://example.com/image.png",
                tabId: "tab-id",
            },
        },
        {
            replaceNamedRangeContent: {
                namedRangeId: "named-range-id",
                namedRangeName: "named-range",
                tabsCriteria,
                text: "replacement",
            },
        },
        { updateDocumentStyle: { documentStyle, fields: "marginTop,documentFormat", tabId: "tab-id" } },
        { updateNamedStyle: { fields: "paragraphStyle,textStyle", namedStyle, tabId: "tab-id" } },
        { updateSectionStyle: { fields: "sectionType,marginTop", range, sectionStyle } },
        {
            updateTableCellStyle: {
                fields: "backgroundColor",
                tableCellStyle: tableCell.tableCellStyle,
                tableRange,
                tableStartLocation: location,
            },
        },
        {
            updateTableColumnProperties: {
                columnIndices: [0, 1],
                fields: "width,widthType",
                tableColumnProperties: { width: dimension, widthType: "FIXED_WIDTH" },
                tableStartLocation: location,
            },
        },
        {
            updateTableRowStyle: {
                rowIndices: [0],
                fields: "minRowHeight,tableHeader,preventOverflow",
                tableRowStyle: { minRowHeight: dimension, preventOverflow: true, tableHeader: true },
                tableStartLocation: location,
            },
        },
        { createNamedRange: { name: "named-range", range } },
        { createParagraphBullets: { range, bulletPreset: "BULLET_DISC_CIRCLE_SQUARE" } },
        { deleteContentRange: { range } },
        { deleteNamedRange: { name: "named-range", namedRangeId: "named-range-id", tabsCriteria } },
        { deleteParagraphBullets: { range } },
        { deletePositionedObject: { objectId: "positioned-object", tabId: "tab-id" } },
        { deleteTableColumn: { tableCellLocation } },
        { deleteTableRow: { tableCellLocation } },
        {
            insertInlineImage: {
                uri: "https://example.com/image.png",
                location,
                endOfSegmentLocation,
                objectSize: { width: dimension, height: dimension },
            },
        },
        { insertPageBreak: { location, endOfSegmentLocation } },
        { insertTable: { rows: 2, columns: 3, location, endOfSegmentLocation } },
        { insertTableRow: { tableCellLocation, insertBelow: true } },
        { insertText: { text: "inserted text", location, endOfSegmentLocation } },
        {
            replaceAllText: {
                containsText: { text: "old", matchCase: true, searchByRegex: true },
                replaceText: "new",
                tabsCriteria,
            },
        },
        { updateParagraphStyle: { range, fields: "alignment,namedStyleType", paragraphStyle } },
        { updateTextStyle: { range, fields: "bold,foregroundColor", textStyle } },
    ];
    const batchRequest: GoogleAppsScript.Docs.Schema.BatchUpdateDocumentRequest = {
        requests,
        writeControl: { requiredRevisionId: "revision-id", targetRevisionId: "target-revision-id" },
    };
    const batchResponse: GoogleAppsScript.Docs.Schema.BatchUpdateDocumentResponse = {
        documentId: "document-id",
        commentUpdateState: "ALL_SAVED",
        suggestionResponses: [{
            acceptedSuggestionIds: ["suggestion-id"],
            createdSuggestionIds: ["new-suggestion-id"],
            deletedSuggestionIds: ["deleted-suggestion-id"],
            rejectedSuggestionIds: ["rejected-suggestion-id"],
            updatedSummarySuggestionIds: ["updated-suggestion-id"],
        }],
        writeControl: { requiredRevisionId: "revision-id", targetRevisionId: "target-revision-id" },
        replies: [{
            createNamedRange: { namedRangeId: "named-range-id" },
            insertInlineImage: { objectId: "inline-object-id" },
            insertInlineSheetsChart: { objectId: "chart-object-id" },
            replaceAllText: { occurrencesChanged: 3 },
            addCommentReply: { post: { postId: "post-id", content: "Reply" } },
            addDocumentTab: { tabProperties },
            createDropdownDefinition: { dropdownDefinition },
            createFooter: { footerId: "footer-id" },
            createFootnote: { footnoteId: "footnote-id" },
            createHeader: { headerId: "header-id" },
            insertComment: { commentThread: { commentId: "comment-id", status: "OPEN", plainTextQuote: "text" } },
            insertDropdown: {
                dropdown: {
                    dropdownId: "dropdown-id",
                    dropdownProperties: {
                        dropdownDefinitionId: "definition-id",
                        selectedOptionId: "option-id",
                        displayValue: "Open",
                    },
                },
            },
        }],
    };

    // $ExpectType Document
    const create = documents.create(document);
    // $ExpectType Document
    const get = documents.get("document-id");
    // $ExpectType Document
    const getWithOptions = documents.get("document-id", {
        commentsViewMode: "COMMENTS_VIEW_MODE_INCLUDED",
        includeTabsContent: true,
        suggestionsViewMode: "PREVIEW_SUGGESTIONS_ACCEPTED",
    });
    // $ExpectType BatchUpdateDocumentResponse
    const batchUpdate = documents.batchUpdate(batchRequest, "document-id");

    // $ExpectType Document
    const newDocument = docs.newDocument();
    // $ExpectType BatchUpdateDocumentRequest
    const newBatchUpdateRequest = docs.newBatchUpdateDocumentRequest();
    // $ExpectType Request
    const newRequest = docs.newRequest();
    // $ExpectType Paragraph
    const newParagraph = docs.newParagraph();
    // $ExpectType Table
    const newTable = docs.newTable();
    // $ExpectType TextStyle
    const newTextStyle = docs.newTextStyle();
}

function testDriveActivity() {
    if (!DriveActivity) return;
    // $ExpectType DriveActivity
    const driveactivity = DriveActivity;
    // $ExpectType ActivityCollection
    const activity = driveactivity.Activity;

    // $ExpectType ConsolidationStrategy
    const consolidationStrategy = driveactivity.newConsolidationStrategy();
    // $ExpectType Legacy
    const legacy = driveactivity.newLegacy();
    // $ExpectType NoConsolidation
    const noConsolidation = driveactivity.newNoConsolidation();
    // $ExpectType QueryDriveActivityRequest
    const request = driveactivity.newQueryDriveActivityRequest();

    const administrator: GoogleAppsScript.DriveActivity.Schema.Administrator = {};
    const anonymousUser: GoogleAppsScript.DriveActivity.Schema.AnonymousUser = {};
    const anyone: GoogleAppsScript.DriveActivity.Schema.Anyone = {};
    const deletedUser: GoogleAppsScript.DriveActivity.Schema.DeletedUser = {};
    const unknownUser: GoogleAppsScript.DriveActivity.Schema.UnknownUser = {};
    const driveFile: GoogleAppsScript.DriveActivity.Schema.DriveFile = {};
    const driveFolder: GoogleAppsScript.DriveActivity.Schema.DriveFolder = { type: "SHARED_DRIVE_ROOT" };
    const file: GoogleAppsScript.DriveActivity.Schema.File = {};
    const folder: GoogleAppsScript.DriveActivity.Schema.Folder = { type: "STANDARD_FOLDER" };
    const edit: GoogleAppsScript.DriveActivity.Schema.Edit = {};
    const newAction: GoogleAppsScript.DriveActivity.Schema.New = {};
    const upload: GoogleAppsScript.DriveActivity.Schema.Upload = {};

    const targetReference: GoogleAppsScript.DriveActivity.Schema.TargetReference = {
        drive: { name: "drives/123", title: "Shared Drive" },
        driveItem: {
            driveFile,
            driveFolder,
            file,
            folder,
            name: "items/123",
            title: "Document",
        },
        teamDrive: { name: "teamDrives/123", title: "Team Drive" },
    };

    const fieldValue: GoogleAppsScript.DriveActivity.Schema.FieldValue = {
        date: { value: "2024-01-01" },
        integer: { value: "42" },
        selection: { displayName: "Approved", value: "approved" },
        selectionList: { values: [{ displayName: "Approved", value: "approved" }] },
        text: { value: "Text" },
        textList: { values: [{ value: "One" }, { value: "Two" }] },
        user: { value: "people/123" },
        userList: { values: [{ value: "people/123" }, { value: "people/456" }] },
    };

    const labelChange: GoogleAppsScript.DriveActivity.Schema.AppliedLabelChange = {
        changes: [{
            fieldChanges: [{
                displayName: "Status",
                fieldId: "status",
                newValue: fieldValue,
                oldValue: { text: { value: "Draft" } },
            }],
            label: "labels/123",
            title: "Approval status",
            types: ["LABEL_ADDED", "LABEL_FIELD_VALUE_CHANGED"],
        }],
    };

    const activityDetail: GoogleAppsScript.DriveActivity.Schema.ActionDetail = {
        appliedLabelChange: labelChange,
        comment: {
            assignment: {
                assignedUser: { knownUser: { personName: "people/456" } },
                subtype: "REASSIGNED",
            },
            mentionedUsers: [{ knownUser: { isCurrentUser: true, personName: "people/123" } }],
            post: { subtype: "REPLY_ADDED" },
            suggestion: { subtype: "ACCEPTED" },
        },
        create: { copy: { originalObject: targetReference }, new: newAction, upload },
        delete: { type: "PERMANENT_DELETE" },
        dlpChange: { type: "FLAGGED" },
        edit,
        move: { addedParents: [targetReference], removedParents: [targetReference] },
        permissionChange: {
            addedPermissions: [{
                allowDiscovery: true,
                anyone,
                domain: { name: "example.com" },
                group: { email: "group@example.com", title: "Editors" },
                role: "EDITOR",
                user: { knownUser: { personName: "people/456" } },
            }],
            removedPermissions: [{ role: "VIEWER", user: { unknownUser } }],
        },
        reference: { type: "LINK" },
        rename: { newTitle: "New title", oldTitle: "Old title" },
        restore: { type: "UNTRASH" },
        settingsChange: {
            restrictionChanges: [{
                feature: "SHARING_OUTSIDE_DOMAIN",
                newRestriction: "FULLY_RESTRICTED",
            }],
        },
    };

    const driveItem: GoogleAppsScript.DriveActivity.Schema.DriveItem = {
        driveFile,
        driveFolder,
        file,
        folder,
        mimeType: "application/vnd.google-apps.document",
        name: "items/123",
        owner: {
            domain: { legacyId: "123456789", name: "example.com" },
            drive: { name: "drives/123", title: "Shared Drive" },
            teamDrive: { name: "teamDrives/123", title: "Team Drive" },
            user: { knownUser: { isCurrentUser: true, personName: "people/123" } },
        },
        title: "Document",
    };

    const activityItem: GoogleAppsScript.DriveActivity.Schema.DriveActivity = {
        actions: [{
            actor: {
                administrator,
                anonymous: anonymousUser,
                impersonation: { impersonatedUser: { knownUser: { personName: "people/789" } } },
                system: { type: "USER_DELETION" },
                user: { deletedUser, knownUser: { isCurrentUser: false, personName: "people/123" }, unknownUser },
            },
            detail: activityDetail,
            target: {
                drive: { name: "drives/123", root: driveItem, title: "Shared Drive" },
                driveItem,
                fileComment: {
                    legacyCommentId: "comment-1",
                    legacyDiscussionId: "discussion-1",
                    linkToDiscussion: "https://example.com/discussion/comment-1",
                    parent: driveItem,
                },
                teamDrive: { name: "teamDrives/123", root: driveItem, title: "Team Drive" },
            },
            timeRange: { endTime: "2024-01-02T00:00:00Z", startTime: "2024-01-01T00:00:00Z" },
            timestamp: "2024-01-01T12:00:00Z",
        }],
        actors: [{ user: { knownUser: { isCurrentUser: true, personName: "people/123" } } }],
        primaryActionDetail: activityDetail,
        targets: [{ driveItem, drive: { name: "drives/123", title: "Shared Drive" } }],
        timeRange: { endTime: "2024-01-02T00:00:00Z", startTime: "2024-01-01T00:00:00Z" },
        timestamp: "2024-01-01T12:00:00Z",
    };

    const response: GoogleAppsScript.DriveActivity.Schema.QueryDriveActivityResponse = {
        activities: [activityItem],
        nextPageToken: "next-page",
    };

    const legacyRequest: GoogleAppsScript.DriveActivity.Schema.QueryDriveActivityRequest = {
        ancestorName: "items/root",
        consolidationStrategy: { legacy },
        filter: "time > 1704067200000",
        itemName: "items/123",
        pageSize: 100,
        pageToken: "page-token",
    };
    // $ExpectType QueryDriveActivityResponse
    const legacyQuery = activity.query(legacyRequest);

    const noneRequest: GoogleAppsScript.DriveActivity.Schema.QueryDriveActivityRequest = {
        consolidationStrategy: { none: noConsolidation },
        filter: "detail.action_detail_case:EDIT",
        itemName: "items/456",
        pageSize: 25,
    };
    // $ExpectType QueryDriveActivityResponse
    const noneQuery = activity.query(noneRequest);

    // $ExpectType QueryDriveActivityResponse
    const emptyRequestQuery = activity.query({ consolidationStrategy: { legacy: {} } });
}

function testAdminGroupsMigration() {
    if (!AdminGroupsMigration) return;
    // $ExpectType AdminGroupsMigration
    const adminGroupsMigration = AdminGroupsMigration;
    // $ExpectType ArchiveCollection
    const archive = adminGroupsMigration.Archive;
    // $ExpectType Groups
    const insert = archive.insert("groupId");
}

function testAdminGroupsSettings() {
    if (!AdminGroupsSettings) return;
    // $ExpectType AdminGroupsSettings
    const adminGroupsSettings = AdminGroupsSettings;
    // $ExpectType GroupsCollection
    const groups = adminGroupsSettings.Groups;
    // $ExpectType Groups
    const get = groups.get("groupUniqueId");
}

function testAdminLicenseManager() {
    if (!AdminLicenseManager) return;
    // $ExpectType AdminLicenseManager
    const adminLicenseManager = AdminLicenseManager;
    // $ExpectType LicenseAssignmentsCollection
    const licenseAssignments = adminLicenseManager.LicenseAssignments;
    // $ExpectType LicenseAssignment
    const newLicenseAssignment = adminLicenseManager.newLicenseAssignment();
    // $ExpectType LicenseAssignmentInsert
    const newLicenseAssignmentInsert = adminLicenseManager.newLicenseAssignmentInsert();

    const assignment: GoogleAppsScript.AdminLicenseManager.Schema.LicenseAssignment = {
        etags: "etag",
        kind: "licensing#licenseAssignment",
        productId: "Google-Apps",
        productName: "Google Workspace",
        selfLink: "https://example.com/licenseAssignments/Google-Apps/sku/user",
        skuId: "Google-Apps-For-Business",
        skuName: "Business",
        userId: "user@example.com",
    };
    const insertResource: GoogleAppsScript.AdminLicenseManager.Schema.LicenseAssignmentInsert = {
        userId: "user@example.com",
    };
    const assignmentList: GoogleAppsScript.AdminLicenseManager.Schema.LicenseAssignmentList = {
        etag: "etag",
        items: [assignment],
        kind: "licensing#licenseAssignments",
        nextPageToken: "next-page-token",
    };

    // $ExpectType LicenseAssignment
    const get = licenseAssignments.get("Google-Apps", "Google-Apps-For-Business", "user@example.com");
    // $ExpectType LicenseAssignment
    const insert = licenseAssignments.insert(insertResource, "Google-Apps", "Google-Apps-For-Business");
    // $ExpectType LicenseAssignmentList
    const list = licenseAssignments.listForProduct("productId", "customerId");
    // $ExpectType LicenseAssignmentList
    const listWithPagination = licenseAssignments.listForProduct("Google-Apps", "my_customer", {
        maxResults: 100,
        pageToken: "page-token",
    });
    // $ExpectType LicenseAssignmentList
    const listForProductAndSku = licenseAssignments.listForProductAndSku(
        "Google-Apps",
        "Google-Apps-For-Business",
        "my_customer",
    );
    // $ExpectType LicenseAssignmentList
    const listForProductAndSkuWithPagination = licenseAssignments.listForProductAndSku(
        "Google-Apps",
        "Google-Apps-For-Business",
        "my_customer",
        { maxResults: 50, pageToken: "next-page-token" },
    );
    // $ExpectType LicenseAssignment
    const patch = licenseAssignments.patch(assignment, "Google-Apps", "Google-Apps-For-Business", "user@example.com");
    // $ExpectType Empty
    const remove = licenseAssignments.remove("Google-Apps", "Google-Apps-For-Business", "user@example.com");
    // $ExpectType LicenseAssignment
    const update = licenseAssignments.update(assignment, "Google-Apps", "Google-Apps-For-Business", "user@example.com");
}

function testPeopleApi() {
    if (!People) return;
    // $ExpectType People
    const people = People;
    // $ExpectType PeopleCollection
    const peopleCollection = people.People;
    // $ExpectType ListConnectionsResponse
    const list = peopleCollection.Connections.list("people/me");
}

function testAdminReports() {
    if (!AdminReports) return;
    // $ExpectType AdminReports
    const adminReports = AdminReports;
    // $ExpectType ActivitiesCollection
    const activities = adminReports.Activities;
    // $ExpectType Activities
    const list = activities.list("userKey", "applicationName");
}

function testAdminReseller() {
    if (!AdminReseller) return;
    // $ExpectType AdminReseller
    const adminReseller = AdminReseller;
    // $ExpectType CustomersCollection
    const customers = adminReseller.Customers;
    // $ExpectType Customer
    const get = customers.get("customerId");
}

function testTagManager() {
    if (!TagManager) return;

    // $ExpectType TagManager
    const tagManager = TagManager;
    // $ExpectType AccountsCollection
    const accounts = tagManager.Accounts;

    const schemaAccount: GoogleAppsScript.TagManager.Schema.Account = {
        accountId: "value",
        features: {},
        fingerprint: "value",
        name: "value",
        path: "value",
        shareData: true,
        tagManagerUrl: "value",
    };
    const schemaAccountAccess: GoogleAppsScript.TagManager.Schema.AccountAccess = { permission: "admin" };
    const schemaAccountFeatures: GoogleAppsScript.TagManager.Schema.AccountFeatures = {
        supportMultipleContainers: true,
        supportUserPermissions: true,
    };
    const schemaBuiltInVariable: GoogleAppsScript.TagManager.Schema.BuiltInVariable = {
        accountId: "value",
        containerId: "value",
        name: "value",
        path: "value",
        type: "pageUrl",
        workspaceId: "value",
    };
    const schemaCondition: GoogleAppsScript.TagManager.Schema.Condition = { parameter: [{}], type: "equals" };
    const schemaContainer: GoogleAppsScript.TagManager.Schema.Container = {
        accountId: "value",
        containerId: "value",
        domainName: ["value"],
        features: {},
        fingerprint: "value",
        name: "value",
        notes: "value",
        path: "value",
        publicId: "value",
        tagIds: ["value"],
        tagManagerUrl: "value",
        taggingServerUrls: ["value"],
        usageContext: ["web"],
    };
    const schemaContainerAccess: GoogleAppsScript.TagManager.Schema.ContainerAccess = {
        containerId: "value",
        permission: "read",
    };
    const schemaContainerVersion: GoogleAppsScript.TagManager.Schema.ContainerVersion = {
        accountId: "value",
        builtInVariable: [{}],
        client: [{}],
        container: {},
        containerId: "value",
        containerVersionId: "value",
        customTemplate: [{}],
        deleted: true,
        description: "value",
        fingerprint: "value",
        folder: [{}],
        gtagConfig: [{}],
        name: "value",
        path: "value",
        tag: [{}],
        tagManagerUrl: "value",
        transformation: [{}],
        trigger: [{}],
        variable: [{}],
        zone: [{}],
    };
    const schemaContainerVersionHeader: GoogleAppsScript.TagManager.Schema.ContainerVersionHeader = {
        accountId: "value",
        containerId: "value",
        containerVersionId: "value",
        deleted: true,
        name: "value",
        numClients: "value",
        numCustomTemplates: "value",
        numGtagConfigs: "value",
        numTags: "value",
        numTransformations: "value",
        numTriggers: "value",
        numVariables: "value",
        numZones: "value",
        path: "value",
    };
    const schemaCreateBuiltInVariableResponse: GoogleAppsScript.TagManager.Schema.CreateBuiltInVariableResponse = {
        builtInVariable: [{}],
    };
    const schemaCreateContainerVersionRequestVersionOptions:
        GoogleAppsScript.TagManager.Schema.CreateContainerVersionRequestVersionOptions = {
            name: "value",
            notes: "value",
        };
    const schemaCreateContainerVersionResponse: GoogleAppsScript.TagManager.Schema.CreateContainerVersionResponse = {
        compilerError: true,
        containerVersion: {},
        newWorkspacePath: "value",
        syncStatus: {},
    };
    const schemaCustomTemplate: GoogleAppsScript.TagManager.Schema.CustomTemplate = {
        accountId: "value",
        containerId: "value",
        fingerprint: "value",
        galleryReference: {},
        name: "value",
        path: "value",
        tagManagerUrl: "value",
        templateData: "value",
        templateId: "value",
        workspaceId: "value",
    };
    const schemaEntity: GoogleAppsScript.TagManager.Schema.Entity = {
        builtInVariable: {},
        changeStatus: "added",
        client: {},
        customTemplate: {},
        folder: {},
        gtagConfig: {},
        tag: {},
        transformation: {},
        trigger: {},
        variable: {},
        zone: {},
    };
    const schemaEnvironment: GoogleAppsScript.TagManager.Schema.Environment = {
        accountId: "value",
        authorizationCode: "value",
        authorizationTimestamp: "value",
        containerId: "value",
        containerVersionId: "value",
        description: "value",
        enableDebug: true,
        environmentId: "value",
        fingerprint: "value",
        name: "value",
        path: "value",
        tagManagerUrl: "value",
        type: "user",
        url: "value",
        workspaceId: "value",
    };
    const schemaFolder: GoogleAppsScript.TagManager.Schema.Folder = {
        accountId: "value",
        containerId: "value",
        fingerprint: "value",
        folderId: "value",
        name: "value",
        notes: "value",
        path: "value",
        tagManagerUrl: "value",
        workspaceId: "value",
    };
    const schemaFolderEntities: GoogleAppsScript.TagManager.Schema.FolderEntities = {
        nextPageToken: "value",
        tag: [{}],
        trigger: [{}],
        variable: [{}],
    };
    const schemaGetWorkspaceStatusResponse: GoogleAppsScript.TagManager.Schema.GetWorkspaceStatusResponse = {
        mergeConflict: [{}],
        workspaceChange: [{}],
    };
    const schemaListAccountsResponse: GoogleAppsScript.TagManager.Schema.ListAccountsResponse = {
        account: [{}],
        nextPageToken: "value",
    };
    const schemaListContainerVersionsResponse: GoogleAppsScript.TagManager.Schema.ListContainerVersionsResponse = {
        containerVersionHeader: [{}],
        nextPageToken: "value",
    };
    const schemaListContainersResponse: GoogleAppsScript.TagManager.Schema.ListContainersResponse = {
        container: [{}],
        nextPageToken: "value",
    };
    const schemaListEnabledBuiltInVariablesResponse:
        GoogleAppsScript.TagManager.Schema.ListEnabledBuiltInVariablesResponse = {
            builtInVariable: [{}],
            nextPageToken: "value",
        };
    const schemaListEnvironmentsResponse: GoogleAppsScript.TagManager.Schema.ListEnvironmentsResponse = {
        environment: [{}],
        nextPageToken: "value",
    };
    const schemaListFoldersResponse: GoogleAppsScript.TagManager.Schema.ListFoldersResponse = {
        folder: [{}],
        nextPageToken: "value",
    };
    const schemaListTagsResponse: GoogleAppsScript.TagManager.Schema.ListTagsResponse = {
        nextPageToken: "value",
        tag: [{}],
    };
    const schemaListTriggersResponse: GoogleAppsScript.TagManager.Schema.ListTriggersResponse = {
        nextPageToken: "value",
        trigger: [{}],
    };
    const schemaListUserPermissionsResponse: GoogleAppsScript.TagManager.Schema.ListUserPermissionsResponse = {
        nextPageToken: "value",
        userPermission: [{}],
    };
    const schemaListVariablesResponse: GoogleAppsScript.TagManager.Schema.ListVariablesResponse = {
        nextPageToken: "value",
        variable: [{}],
    };
    const schemaListWorkspacesResponse: GoogleAppsScript.TagManager.Schema.ListWorkspacesResponse = {
        nextPageToken: "value",
        workspace: [{}],
    };
    const schemaListZonesResponse: GoogleAppsScript.TagManager.Schema.ListZonesResponse = {
        nextPageToken: "value",
        zone: [{}],
    };
    const schemaMergeConflict: GoogleAppsScript.TagManager.Schema.MergeConflict = {
        entityInBaseVersion: {},
        entityInWorkspace: {},
    };
    const schemaParameter: GoogleAppsScript.TagManager.Schema.Parameter = {
        isWeakReference: true,
        key: "value",
        list: [{}],
        map: [{}],
        type: "template",
        value: "value",
    };
    const schemaPublishContainerVersionResponse: GoogleAppsScript.TagManager.Schema.PublishContainerVersionResponse = {
        compilerError: true,
        containerVersion: {},
    };
    const schemaQuickPreviewResponse: GoogleAppsScript.TagManager.Schema.QuickPreviewResponse = {
        compilerError: true,
        containerVersion: {},
        syncStatus: {},
    };
    const schemaRevertBuiltInVariableResponse: GoogleAppsScript.TagManager.Schema.RevertBuiltInVariableResponse = {
        enabled: true,
    };
    const schemaRevertFolderResponse: GoogleAppsScript.TagManager.Schema.RevertFolderResponse = { folder: {} };
    const schemaRevertTagResponse: GoogleAppsScript.TagManager.Schema.RevertTagResponse = { tag: {} };
    const schemaRevertTriggerResponse: GoogleAppsScript.TagManager.Schema.RevertTriggerResponse = { trigger: {} };
    const schemaRevertVariableResponse: GoogleAppsScript.TagManager.Schema.RevertVariableResponse = { variable: {} };
    const schemaRevertZoneResponse: GoogleAppsScript.TagManager.Schema.RevertZoneResponse = { zone: {} };
    const schemaSetupTag: GoogleAppsScript.TagManager.Schema.SetupTag = { stopOnSetupFailure: true, tagName: "value" };
    const schemaSyncStatus: GoogleAppsScript.TagManager.Schema.SyncStatus = { mergeConflict: true, syncError: true };
    const schemaSyncWorkspaceResponse: GoogleAppsScript.TagManager.Schema.SyncWorkspaceResponse = {
        mergeConflict: [{}],
        syncStatus: {},
    };
    const schemaTag: GoogleAppsScript.TagManager.Schema.Tag = {
        accountId: "value",
        blockingTriggerId: ["value"],
        containerId: "value",
        consentSettings: {},
        fingerprint: "value",
        firingTriggerId: ["value"],
        liveOnly: true,
        name: "value",
        monitoringMetadata: {},
        monitoringMetadataTagNameKey: "value",
        notes: "value",
        parameter: [{}],
        parentFolderId: "value",
        path: "value",
        paused: true,
        priority: {},
        scheduleEndMs: "value",
        scheduleStartMs: "value",
        setupTag: [{}],
        tagFiringOption: "oncePerEvent",
        tagId: "value",
        tagManagerUrl: "value",
        teardownTag: [{}],
        type: "value",
        workspaceId: "value",
    };
    const schemaTeardownTag: GoogleAppsScript.TagManager.Schema.TeardownTag = {
        stopTeardownOnFailure: true,
        tagName: "value",
    };
    const schemaTrigger: GoogleAppsScript.TagManager.Schema.Trigger = {
        accountId: "value",
        autoEventFilter: [{}],
        checkValidation: {},
        containerId: "value",
        continuousTimeMinMilliseconds: {},
        customEventFilter: [{}],
        eventName: {},
        filter: [{}],
        fingerprint: "value",
        horizontalScrollPercentageList: {},
        interval: {},
        intervalSeconds: {},
        limit: {},
        maxTimerLengthSeconds: {},
        name: "value",
        notes: "value",
        parameter: [{}],
        parentFolderId: "value",
        path: "value",
        selector: {},
        tagManagerUrl: "value",
        totalTimeMinMilliseconds: {},
        triggerId: "value",
        type: "always",
        uniqueTriggerId: {},
        verticalScrollPercentageList: {},
        visibilitySelector: {},
        visiblePercentageMax: {},
        visiblePercentageMin: {},
        waitForTags: {},
        waitForTagsTimeout: {},
        workspaceId: "value",
    };
    const schemaUserPermission: GoogleAppsScript.TagManager.Schema.UserPermission = {
        accountAccess: {},
        accountId: "value",
        containerAccess: [{}],
        emailAddress: "value",
        path: "value",
    };
    const schemaVariable: GoogleAppsScript.TagManager.Schema.Variable = {
        accountId: "value",
        containerId: "value",
        disablingTriggerId: ["value"],
        enablingTriggerId: ["value"],
        fingerprint: "value",
        formatValue: {},
        name: "value",
        notes: "value",
        parameter: [{}],
        parentFolderId: "value",
        path: "value",
        scheduleEndMs: "value",
        scheduleStartMs: "value",
        tagManagerUrl: "value",
        type: "value",
        variableId: "value",
        workspaceId: "value",
    };
    const schemaVariableFormatValue: GoogleAppsScript.TagManager.Schema.VariableFormatValue = {
        caseConversionType: "lowercase",
        convertToBoolean: true,
        convertFalseToValue: {},
        convertNullToValue: {},
        convertToNumber: "decimalSeparatorTypeUnspecified",
        convertTrueToValue: {},
        convertUndefinedToValue: {},
    };
    const schemaWorkspace: GoogleAppsScript.TagManager.Schema.Workspace = {
        accountId: "value",
        containerId: "value",
        description: "value",
        fingerprint: "value",
        name: "value",
        path: "value",
        tagManagerUrl: "value",
        workspaceId: "value",
    };
    const schemaZone: GoogleAppsScript.TagManager.Schema.Zone = {
        accountId: "value",
        boundary: {},
        childContainer: [{}],
        containerId: "value",
        fingerprint: "value",
        name: "value",
        notes: "value",
        path: "value",
        tagManagerUrl: "value",
        typeRestriction: {},
        workspaceId: "value",
        zoneId: "value",
    };
    const schemaZoneBoundary: GoogleAppsScript.TagManager.Schema.ZoneBoundary = {
        condition: [{}],
        customEvaluationTriggerId: ["value"],
    };
    const schemaZoneChildContainer: GoogleAppsScript.TagManager.Schema.ZoneChildContainer = {
        nickname: "value",
        publicId: "value",
    };
    const schemaZoneTypeRestriction: GoogleAppsScript.TagManager.Schema.ZoneTypeRestriction = {
        enable: true,
        whitelistedTypeId: ["value"],
    };
    const schemaBulkUpdateWorkspaceResponse: GoogleAppsScript.TagManager.Schema.BulkUpdateWorkspaceResponse = {
        changes: [{}],
    };
    const schemaClient: GoogleAppsScript.TagManager.Schema.Client = {
        accountId: "value",
        clientId: "value",
        containerId: "value",
        fingerprint: "value",
        name: "value",
        notes: "value",
        parameter: [{}],
        parentFolderId: "value",
        path: "value",
        priority: 1,
        tagManagerUrl: "value",
        type: "value",
        workspaceId: "value",
    };
    const schemaContainerFeatures: GoogleAppsScript.TagManager.Schema.ContainerFeatures = {
        supportBuiltInVariables: true,
        supportClients: true,
        supportEnvironments: true,
        supportFolders: true,
        supportGtagConfigs: true,
        supportTags: true,
        supportTemplates: true,
        supportTransformations: true,
        supportTriggers: true,
        supportUserPermissions: true,
        supportVariables: true,
        supportVersions: true,
        supportWorkspaces: true,
        supportZones: true,
    };
    const schemaDestination: GoogleAppsScript.TagManager.Schema.Destination = {
        accountId: "value",
        containerId: "value",
        destinationId: "value",
        destinationLinkId: "value",
        fingerprint: "value",
        name: "value",
        path: "value",
        tagManagerUrl: "value",
    };
    const schemaGalleryReference: GoogleAppsScript.TagManager.Schema.GalleryReference = {
        galleryTemplateId: "value",
        host: "value",
        isModified: true,
        owner: "value",
        repository: "value",
        signature: "value",
        templateDeveloperId: "value",
        version: "value",
    };
    const schemaGetContainerSnippetResponse: GoogleAppsScript.TagManager.Schema.GetContainerSnippetResponse = {
        containerConfig: "value",
        snippet: "value",
    };
    const schemaGtagConfig: GoogleAppsScript.TagManager.Schema.GtagConfig = {
        accountId: "value",
        containerId: "value",
        fingerprint: "value",
        gtagConfigId: "value",
        parameter: [{}],
        path: "value",
        tagManagerUrl: "value",
        type: "value",
        workspaceId: "value",
    };
    const schemaListClientsResponse: GoogleAppsScript.TagManager.Schema.ListClientsResponse = {
        client: [{}],
        nextPageToken: "value",
    };
    const schemaListDestinationsResponse: GoogleAppsScript.TagManager.Schema.ListDestinationsResponse = {
        destination: [{}],
        nextPageToken: "value",
    };
    const schemaListGtagConfigResponse: GoogleAppsScript.TagManager.Schema.ListGtagConfigResponse = {
        gtagConfig: [{}],
        nextPageToken: "value",
    };
    const schemaListTemplatesResponse: GoogleAppsScript.TagManager.Schema.ListTemplatesResponse = {
        nextPageToken: "value",
        template: [{}],
    };
    const schemaListTransformationsResponse: GoogleAppsScript.TagManager.Schema.ListTransformationsResponse = {
        nextPageToken: "value",
        transformation: [{}],
    };
    const schemaProposedChange: GoogleAppsScript.TagManager.Schema.ProposedChange = { changes: [{}] };
    const schemaRevertClientResponse: GoogleAppsScript.TagManager.Schema.RevertClientResponse = { client: {} };
    const schemaRevertTemplateResponse: GoogleAppsScript.TagManager.Schema.RevertTemplateResponse = { template: {} };
    const schemaRevertTransformationResponse: GoogleAppsScript.TagManager.Schema.RevertTransformationResponse = {
        transformation: {},
    };
    const schemaTagConsentSetting: GoogleAppsScript.TagManager.Schema.TagConsentSetting = {
        consentStatus: "needed",
        consentType: {},
    };
    const schemaTransformation: GoogleAppsScript.TagManager.Schema.Transformation = {
        accountId: "value",
        containerId: "value",
        fingerprint: "value",
        name: "value",
        notes: "value",
        parameter: [{}],
        parentFolderId: "value",
        path: "value",
        tagManagerUrl: "value",
        transformationId: "value",
        type: "value",
        workspaceId: "value",
    };

    // $ExpectType ContainersCollection
    const containers = accounts.Containers;
    // $ExpectType User_permissionsCollection
    const userPermissions = accounts.User_permissions;
    // $ExpectType EnvironmentsCollection
    const environments = containers.Environments;
    // $ExpectType Version_headersCollection
    const versionHeaders = containers.Version_headers;
    // $ExpectType VersionsCollection
    const versions = containers.Versions;
    // $ExpectType WorkspacesCollection
    const workspaces = containers.Workspaces;
    // $ExpectType DestinationsCollection
    const destinations = containers.Destinations;
    // $ExpectType Built_in_variablesCollection
    const builtInVariables = workspaces.Built_in_variables!;
    // $ExpectType ClientsCollection
    const clients = workspaces.Clients;
    // $ExpectType FoldersCollection
    const folders = workspaces.Folders;
    // $ExpectType Gtag_configCollection
    const gtagConfig = workspaces.Gtag_config;
    // $ExpectType TagsCollection
    const tags = workspaces.Tags;
    // $ExpectType TemplatesCollection
    const templates = workspaces.Templates;
    // $ExpectType TransformationsCollection
    const transformations = workspaces.Transformations;
    // $ExpectType TriggersCollection
    const triggers = workspaces.Triggers;
    // $ExpectType VariablesCollection
    const variables = workspaces.Variables!;
    // $ExpectType ZonesCollection
    const zones = workspaces.Zones;

    // $ExpectType Container
    const containerscombine1 = containers.combine("path");
    // $ExpectType Container
    const containerscombine2 = containers.combine("path", {});
    // $ExpectType Container
    const containerslookup1 = containers.lookup();
    // $ExpectType Container
    const containerslookup2 = containers.lookup({});
    // $ExpectType Container
    const containersmove_tag_id1 = containers.move_tag_id("path");
    // $ExpectType Container
    const containersmove_tag_id2 = containers.move_tag_id("path", {});
    // $ExpectType GetContainerSnippetResponse
    const containerssnippet1 = containers.snippet("path");

    // $ExpectType Destination
    const destinationsget1 = destinations.get("path");
    // $ExpectType Destination
    const destinationslink1 = destinations.link("path");
    // $ExpectType Destination
    const destinationslink2 = destinations.link("path", {});
    // $ExpectType ListDestinationsResponse
    const destinationslist1 = destinations.list("path");

    // $ExpectType BulkUpdateWorkspaceResponse
    const workspacesbulk_update1 = workspaces.bulk_update(schemaProposedChange, "path");

    // $ExpectType Client
    const clientscreate1 = clients.create(schemaClient, "path");
    // $ExpectType Client
    const clientsget1 = clients.get("path");
    // $ExpectType ListClientsResponse
    const clientslist1 = clients.list("path");
    // $ExpectType ListClientsResponse
    const clientslist2 = clients.list("path", {});
    // $ExpectType void
    const clientsremove1 = clients.remove("path");
    // $ExpectType RevertClientResponse
    const clientsrevert1 = clients.revert("path");
    // $ExpectType RevertClientResponse
    const clientsrevert2 = clients.revert("path", {});
    // $ExpectType Client
    const clientsupdate1 = clients.update(schemaClient, "path");
    // $ExpectType Client
    const clientsupdate2 = clients.update(schemaClient, "path", {});

    // $ExpectType GtagConfig
    const gtagConfigcreate1 = gtagConfig.create(schemaGtagConfig, "path");
    // $ExpectType GtagConfig
    const gtagConfigget1 = gtagConfig.get("path");
    // $ExpectType ListGtagConfigResponse
    const gtagConfiglist1 = gtagConfig.list("path");
    // $ExpectType ListGtagConfigResponse
    const gtagConfiglist2 = gtagConfig.list("path", {});
    // $ExpectType void
    const gtagConfigremove1 = gtagConfig.remove("path");
    // $ExpectType GtagConfig
    const gtagConfigupdate1 = gtagConfig.update(schemaGtagConfig, "path");
    // $ExpectType GtagConfig
    const gtagConfigupdate2 = gtagConfig.update(schemaGtagConfig, "path", {});

    // $ExpectType CustomTemplate
    const templatescreate1 = templates.create(schemaCustomTemplate, "path");
    // $ExpectType CustomTemplate
    const templatesget1 = templates.get("path");
    // $ExpectType CustomTemplate
    const templatesimport_from_gallery1 = templates.import_from_gallery("path");
    // $ExpectType CustomTemplate
    const templatesimport_from_gallery2 = templates.import_from_gallery("path", {});
    // $ExpectType ListTemplatesResponse
    const templateslist1 = templates.list("path");
    // $ExpectType ListTemplatesResponse
    const templateslist2 = templates.list("path", {});
    // $ExpectType void
    const templatesremove1 = templates.remove("path");
    // $ExpectType RevertTemplateResponse
    const templatesrevert1 = templates.revert("path");
    // $ExpectType RevertTemplateResponse
    const templatesrevert2 = templates.revert("path", {});
    // $ExpectType CustomTemplate
    const templatesupdate1 = templates.update(schemaCustomTemplate, "path");
    // $ExpectType CustomTemplate
    const templatesupdate2 = templates.update(schemaCustomTemplate, "path", {});

    // $ExpectType Transformation
    const transformationscreate1 = transformations.create(schemaTransformation, "path");
    // $ExpectType Transformation
    const transformationsget1 = transformations.get("path");
    // $ExpectType ListTransformationsResponse
    const transformationslist1 = transformations.list("path");
    // $ExpectType ListTransformationsResponse
    const transformationslist2 = transformations.list("path", {});
    // $ExpectType void
    const transformationsremove1 = transformations.remove("path");
    // $ExpectType RevertTransformationResponse
    const transformationsrevert1 = transformations.revert("path");
    // $ExpectType RevertTransformationResponse
    const transformationsrevert2 = transformations.revert("path", {});
    // $ExpectType Transformation
    const transformationsupdate1 = transformations.update(schemaTransformation, "path");
    // $ExpectType Transformation
    const transformationsupdate2 = transformations.update(schemaTransformation, "path", {});

    // $ExpectType CreateBuiltInVariableResponse
    const builtInVariablescreate1 = builtInVariables.create("path");
    // $ExpectType CreateBuiltInVariableResponse
    const builtInVariablescreate2 = builtInVariables.create("path", {});
    // $ExpectType ListEnabledBuiltInVariablesResponse
    const builtInVariableslist1 = builtInVariables.list("path");
    // $ExpectType ListEnabledBuiltInVariablesResponse
    const builtInVariableslist2 = builtInVariables.list("path", {});
    // $ExpectType void
    const builtInVariablesremove1 = builtInVariables.remove("path");
    // $ExpectType void
    const builtInVariablesremove2 = builtInVariables.remove("path", {});
    // $ExpectType RevertBuiltInVariableResponse
    const builtInVariablesrevert1 = builtInVariables.revert("path");
    // $ExpectType RevertBuiltInVariableResponse
    const builtInVariablesrevert2 = builtInVariables.revert("path", {});

    // $ExpectType Folder
    const folderscreate1 = folders.create(schemaFolder, "path");
    // $ExpectType FolderEntities
    const foldersentities1 = folders.entities("path");
    // $ExpectType FolderEntities
    const foldersentities2 = folders.entities("path", {});
    // $ExpectType Folder
    const foldersget1 = folders.get("path");
    // $ExpectType ListFoldersResponse
    const folderslist1 = folders.list("path");
    // $ExpectType ListFoldersResponse
    const folderslist2 = folders.list("path", {});
    // $ExpectType void
    const foldersmove_entities_to_folder1 = folders.move_entities_to_folder(schemaFolder, "path");
    // $ExpectType void
    const foldersmove_entities_to_folder2 = folders.move_entities_to_folder(schemaFolder, "path", {});
    // $ExpectType void
    const foldersremove1 = folders.remove("path");
    // $ExpectType RevertFolderResponse
    const foldersrevert1 = folders.revert("path");
    // $ExpectType RevertFolderResponse
    const foldersrevert2 = folders.revert("path", {});
    // $ExpectType Folder
    const foldersupdate1 = folders.update(schemaFolder, "path");
    // $ExpectType Folder
    const foldersupdate2 = folders.update(schemaFolder, "path", {});

    // $ExpectType Tag
    const tagscreate1 = tags.create(schemaTag, "path");
    // $ExpectType Tag
    const tagsget1 = tags.get("path");
    // $ExpectType ListTagsResponse
    const tagslist1 = tags.list("path");
    // $ExpectType ListTagsResponse
    const tagslist2 = tags.list("path", {});
    // $ExpectType void
    const tagsremove1 = tags.remove("path");
    // $ExpectType RevertTagResponse
    const tagsrevert1 = tags.revert("path");
    // $ExpectType RevertTagResponse
    const tagsrevert2 = tags.revert("path", {});
    // $ExpectType Tag
    const tagsupdate1 = tags.update(schemaTag, "path");
    // $ExpectType Tag
    const tagsupdate2 = tags.update(schemaTag, "path", {});

    // $ExpectType Trigger
    const triggerscreate1 = triggers.create(schemaTrigger, "path");
    // $ExpectType Trigger
    const triggersget1 = triggers.get("path");
    // $ExpectType ListTriggersResponse
    const triggerslist1 = triggers.list("path");
    // $ExpectType ListTriggersResponse
    const triggerslist2 = triggers.list("path", {});
    // $ExpectType void
    const triggersremove1 = triggers.remove("path");
    // $ExpectType RevertTriggerResponse
    const triggersrevert1 = triggers.revert("path");
    // $ExpectType RevertTriggerResponse
    const triggersrevert2 = triggers.revert("path", {});
    // $ExpectType Trigger
    const triggersupdate1 = triggers.update(schemaTrigger, "path");
    // $ExpectType Trigger
    const triggersupdate2 = triggers.update(schemaTrigger, "path", {});

    // $ExpectType Variable
    const variablescreate1 = variables.create(schemaVariable, "path");
    // $ExpectType Variable
    const variablesget1 = variables.get("path");
    // $ExpectType ListVariablesResponse
    const variableslist1 = variables.list("path");
    // $ExpectType ListVariablesResponse
    const variableslist2 = variables.list("path", {});
    // $ExpectType void
    const variablesremove1 = variables.remove("path");
    // $ExpectType RevertVariableResponse
    const variablesrevert1 = variables.revert("path");
    // $ExpectType RevertVariableResponse
    const variablesrevert2 = variables.revert("path", {});
    // $ExpectType Variable
    const variablesupdate1 = variables.update(schemaVariable, "path");
    // $ExpectType Variable
    const variablesupdate2 = variables.update(schemaVariable, "path", {});

    // $ExpectType Zone
    const zonescreate1 = zones.create(schemaZone, "path");
    // $ExpectType Zone
    const zonesget1 = zones.get("path");
    // $ExpectType ListZonesResponse
    const zoneslist1 = zones.list("path");
    // $ExpectType ListZonesResponse
    const zoneslist2 = zones.list("path", {});
    // $ExpectType void
    const zonesremove1 = zones.remove("path");
    // $ExpectType RevertZoneResponse
    const zonesrevert1 = zones.revert("path");
    // $ExpectType RevertZoneResponse
    const zonesrevert2 = zones.revert("path", {});
    // $ExpectType Zone
    const zonesupdate1 = zones.update(schemaZone, "path");
    // $ExpectType Zone
    const zonesupdate2 = zones.update(schemaZone, "path", {});

    // $ExpectType Environment
    const environmentscreate1 = environments.create(schemaEnvironment, "path");
    // $ExpectType Environment
    const environmentsget1 = environments.get("path");
    // $ExpectType ListEnvironmentsResponse
    const environmentslist1 = environments.list("path");
    // $ExpectType ListEnvironmentsResponse
    const environmentslist2 = environments.list("path", {});
    // $ExpectType Environment
    const environmentsreauthorize1 = environments.reauthorize(schemaEnvironment, "path");
    // $ExpectType void
    const environmentsremove1 = environments.remove("path");
    // $ExpectType Environment
    const environmentsupdate1 = environments.update(schemaEnvironment, "path");
    // $ExpectType Environment
    const environmentsupdate2 = environments.update(schemaEnvironment, "path", {});

    // $ExpectType ContainerVersionHeader
    const versionHeaderslatest1 = versionHeaders.latest("path");
    // $ExpectType ListContainerVersionsResponse
    const versionHeaderslist1 = versionHeaders.list("path");
    // $ExpectType ListContainerVersionsResponse
    const versionHeaderslist2 = versionHeaders.list("path", {});

    // $ExpectType ContainerVersion
    const versionsget1 = versions.get("path");
    // $ExpectType ContainerVersion
    const versionsget2 = versions.get("path", {});
    // $ExpectType ContainerVersion
    const versionslive1 = versions.live("path");
    // $ExpectType PublishContainerVersionResponse
    const versionspublish1 = versions.publish("path");
    // $ExpectType PublishContainerVersionResponse
    const versionspublish2 = versions.publish("path", {});
    // $ExpectType void
    const versionsremove1 = versions.remove("path");
    // $ExpectType ContainerVersion
    const versionsset_latest1 = versions.set_latest("path");
    // $ExpectType ContainerVersion
    const versionsundelete1 = versions.undelete("path");
    // $ExpectType ContainerVersion
    const versionsupdate1 = versions.update(schemaContainerVersion, "path");
    // $ExpectType ContainerVersion
    const versionsupdate2 = versions.update(schemaContainerVersion, "path", {});

    // $ExpectType Workspace
    const workspacescreate1 = workspaces.create(schemaWorkspace, "path");
    // $ExpectType CreateContainerVersionResponse
    const workspacescreate_version1 = workspaces.create_version(
        schemaCreateContainerVersionRequestVersionOptions,
        "path",
    );
    // $ExpectType Workspace
    const workspacesget1 = workspaces.get("path");
    // $ExpectType GetWorkspaceStatusResponse
    const workspacesgetStatus1 = workspaces.getStatus("path");
    // $ExpectType ListWorkspacesResponse
    const workspaceslist1 = workspaces.list("path");
    // $ExpectType ListWorkspacesResponse
    const workspaceslist2 = workspaces.list("path", {});
    // $ExpectType QuickPreviewResponse
    const workspacesquick_preview1 = workspaces.quick_preview("path");
    // $ExpectType void
    const workspacesremove1 = workspaces.remove("path");
    // $ExpectType void
    const workspacesresolve_conflict1 = workspaces.resolve_conflict(schemaEntity, "path");
    // $ExpectType void
    const workspacesresolve_conflict2 = workspaces.resolve_conflict(schemaEntity, "path", {});
    // $ExpectType SyncWorkspaceResponse
    const workspacessync1 = workspaces.sync("path");
    // $ExpectType Workspace
    const workspacesupdate1 = workspaces.update(schemaWorkspace, "path");
    // $ExpectType Workspace
    const workspacesupdate2 = workspaces.update(schemaWorkspace, "path", {});

    // $ExpectType Container
    const containerscreate1 = containers.create(schemaContainer, "path");
    // $ExpectType Container
    const containersget1 = containers.get("path");
    // $ExpectType ListContainersResponse
    const containerslist1 = containers.list("path");
    // $ExpectType ListContainersResponse
    const containerslist2 = containers.list("path", {});
    // $ExpectType void
    const containersremove1 = containers.remove("path");
    // $ExpectType Container
    const containersupdate1 = containers.update(schemaContainer, "path");
    // $ExpectType Container
    const containersupdate2 = containers.update(schemaContainer, "path", {});

    // $ExpectType UserPermission
    const userPermissionscreate1 = userPermissions.create(schemaUserPermission, "path");
    // $ExpectType UserPermission
    const userPermissionsget1 = userPermissions.get("path");
    // $ExpectType ListUserPermissionsResponse
    const userPermissionslist1 = userPermissions.list("path");
    // $ExpectType ListUserPermissionsResponse
    const userPermissionslist2 = userPermissions.list("path", {});
    // $ExpectType void
    const userPermissionsremove1 = userPermissions.remove("path");
    // $ExpectType UserPermission
    const userPermissionsupdate1 = userPermissions.update(schemaUserPermission, "path");

    // $ExpectType Account
    const accountsget1 = accounts.get("path");
    // $ExpectType ListAccountsResponse
    const accountslist1 = accounts.list();
    // $ExpectType ListAccountsResponse
    const accountslist2 = accounts.list({});
    // $ExpectType Account
    const accountsupdate1 = accounts.update(schemaAccount, "path");
    // $ExpectType Account
    const accountsupdate2 = accounts.update(schemaAccount, "path", {});
    // $ExpectType ListAccountsResponse
    const accountslistWithArgs = accounts.list({ includeGoogleTags: true, pageToken: "value" });
    // $ExpectType Account
    const accountsupdateWithArgs = accounts.update(schemaAccount, "path", { fingerprint: "value" });

    // $ExpectType CreateBuiltInVariableResponse
    const builtInVariablescreateWithArgs = builtInVariables.create("path", { type: ["pageUrl" as const] });
    // $ExpectType ListEnabledBuiltInVariablesResponse
    const builtInVariableslistWithArgs = builtInVariables.list("path", { pageToken: "value" });
    // $ExpectType void
    const builtInVariablesremoveWithArgs = builtInVariables.remove("path", { type: ["pageUrl" as const] });
    // $ExpectType RevertBuiltInVariableResponse
    const builtInVariablesrevertWithArgs = builtInVariables.revert("path", { type: "pageUrl" });

    // $ExpectType ListClientsResponse
    const clientslistWithArgs = clients.list("path", { pageToken: "value" });
    // $ExpectType RevertClientResponse
    const clientsrevertWithArgs = clients.revert("path", { fingerprint: "value" });
    // $ExpectType Client
    const clientsupdateWithArgs = clients.update(schemaClient, "path", { fingerprint: "value" });

    // $ExpectType FolderEntities
    const foldersentitiesWithArgs = folders.entities("path", { pageToken: "value" });
    // $ExpectType ListFoldersResponse
    const folderslistWithArgs = folders.list("path", { pageToken: "value" });
    // $ExpectType void
    const foldersmove_entities_to_folderWithArgs = folders.move_entities_to_folder(schemaFolder, "path", {
        tagId: ["value"],
        triggerId: ["value"],
        variableId: ["value"],
    });
    // $ExpectType RevertFolderResponse
    const foldersrevertWithArgs = folders.revert("path", { fingerprint: "value" });
    // $ExpectType Folder
    const foldersupdateWithArgs = folders.update(schemaFolder, "path", { fingerprint: "value" });

    // $ExpectType ListGtagConfigResponse
    const gtagConfiglistWithArgs = gtagConfig.list("path", { pageToken: "value" });
    // $ExpectType GtagConfig
    const gtagConfigupdateWithArgs = gtagConfig.update(schemaGtagConfig, "path", { fingerprint: "value" });

    // $ExpectType ListTagsResponse
    const tagslistWithArgs = tags.list("path", { pageToken: "value" });
    // $ExpectType RevertTagResponse
    const tagsrevertWithArgs = tags.revert("path", { fingerprint: "value" });
    // $ExpectType Tag
    const tagsupdateWithArgs = tags.update(schemaTag, "path", { fingerprint: "value" });

    // $ExpectType CustomTemplate
    const templatesimport_from_galleryWithArgs = templates.import_from_gallery("path", {
        acknowledgePermissions: true,
        galleryOwner: "value",
        galleryRepository: "value",
        gallerySha: "value",
    });
    // $ExpectType ListTemplatesResponse
    const templateslistWithArgs = templates.list("path", { pageToken: "value" });
    // $ExpectType RevertTemplateResponse
    const templatesrevertWithArgs = templates.revert("path", { fingerprint: "value" });
    // $ExpectType CustomTemplate
    const templatesupdateWithArgs = templates.update(schemaCustomTemplate, "path", { fingerprint: "value" });

    // $ExpectType ListTransformationsResponse
    const transformationslistWithArgs = transformations.list("path", { pageToken: "value" });
    // $ExpectType RevertTransformationResponse
    const transformationsrevertWithArgs = transformations.revert("path", { fingerprint: "value" });
    // $ExpectType Transformation
    const transformationsupdateWithArgs = transformations.update(schemaTransformation, "path", {
        fingerprint: "value",
    });

    // $ExpectType ListTriggersResponse
    const triggerslistWithArgs = triggers.list("path", { pageToken: "value" });
    // $ExpectType RevertTriggerResponse
    const triggersrevertWithArgs = triggers.revert("path", { fingerprint: "value" });
    // $ExpectType Trigger
    const triggersupdateWithArgs = triggers.update(schemaTrigger, "path", { fingerprint: "value" });

    // $ExpectType ListVariablesResponse
    const variableslistWithArgs = variables.list("path", { pageToken: "value" });
    // $ExpectType RevertVariableResponse
    const variablesrevertWithArgs = variables.revert("path", { fingerprint: "value" });
    // $ExpectType Variable
    const variablesupdateWithArgs = variables.update(schemaVariable, "path", { fingerprint: "value" });

    // $ExpectType ListZonesResponse
    const zoneslistWithArgs = zones.list("path", { pageToken: "value" });
    // $ExpectType RevertZoneResponse
    const zonesrevertWithArgs = zones.revert("path", { fingerprint: "value" });
    // $ExpectType Zone
    const zonesupdateWithArgs = zones.update(schemaZone, "path", { fingerprint: "value" });

    // $ExpectType Destination
    const destinationslinkWithArgs = destinations.link("path", {
        allowUserPermissionFeatureUpdate: true,
        destinationId: "value",
    });

    // $ExpectType ListEnvironmentsResponse
    const environmentslistWithArgs = environments.list("path", { pageToken: "value" });
    // $ExpectType Environment
    const environmentsupdateWithArgs = environments.update(schemaEnvironment, "path", { fingerprint: "value" });

    // $ExpectType ContainerVersion
    const versionsgetWithArgs = versions.get("path", { containerVersionId: "value" });
    // $ExpectType PublishContainerVersionResponse
    const versionspublishWithArgs = versions.publish("path", { fingerprint: "value" });
    // $ExpectType ContainerVersion
    const versionsupdateWithArgs = versions.update(schemaContainerVersion, "path", { fingerprint: "value" });

    // $ExpectType ListContainerVersionsResponse
    const versionHeaderslistWithArgs = versionHeaders.list("path", { includeDeleted: true, pageToken: "value" });

    // $ExpectType ListWorkspacesResponse
    const workspaceslistWithArgs = workspaces.list("path", { pageToken: "value" });
    // $ExpectType void
    const workspacesresolve_conflictWithArgs = workspaces.resolve_conflict(schemaEntity, "path", {
        fingerprint: "value",
    });
    // $ExpectType Workspace
    const workspacesupdateWithArgs = workspaces.update(schemaWorkspace, "path", { fingerprint: "value" });

    // $ExpectType Container
    const containerscombineWithArgs = containers.combine("path", {
        allowUserPermissionFeatureUpdate: true,
        containerId: "value",
        settingSource: "current",
    });
    // $ExpectType ListContainersResponse
    const containerslistWithArgs = containers.list("path", { pageToken: "value" });
    // $ExpectType Container
    const containerslookupWithArgs = containers.lookup({ destinationId: "value", tagId: "value" });
    // $ExpectType Container
    const containersmove_tag_idWithArgs = containers.move_tag_id("path", {
        allowUserPermissionFeatureUpdate: true,
        copySettings: true,
        copyTermsOfService: true,
        copyUsers: true,
        tagId: "value",
        tagName: "value",
    });
    // $ExpectType Container
    const containersupdateWithArgs = containers.update(schemaContainer, "path", { fingerprint: "value" });

    // $ExpectType ListUserPermissionsResponse
    const userPermissionslistWithArgs = userPermissions.list("path", { pageToken: "value" });

    // $ExpectType Account
    const newAccount = TagManager.newAccount();
    // $ExpectType AccountAccess
    const newAccountAccess = TagManager.newAccountAccess();
    // $ExpectType AccountFeatures
    const newAccountFeatures = TagManager.newAccountFeatures();
    // $ExpectType BuiltInVariable
    const newBuiltInVariable = TagManager.newBuiltInVariable();
    // $ExpectType Client
    const newClient = TagManager.newClient();
    // $ExpectType Condition
    const newCondition = TagManager.newCondition();
    // $ExpectType Container
    const newContainer = TagManager.newContainer();
    // $ExpectType ContainerAccess
    const newContainerAccess = TagManager.newContainerAccess();
    // $ExpectType ContainerFeatures
    const newContainerFeatures = TagManager.newContainerFeatures();
    // $ExpectType ContainerVersion
    const newContainerVersion = TagManager.newContainerVersion();
    // $ExpectType CreateContainerVersionRequestVersionOptions
    const newCreateContainerVersionRequestVersionOptions = TagManager.newCreateContainerVersionRequestVersionOptions();
    // $ExpectType CustomTemplate
    const newCustomTemplate = TagManager.newCustomTemplate();
    // $ExpectType Entity
    const newEntity = TagManager.newEntity();
    // $ExpectType Environment
    const newEnvironment = TagManager.newEnvironment();
    // $ExpectType Folder
    const newFolder = TagManager.newFolder();
    // $ExpectType GalleryReference
    const newGalleryReference = TagManager.newGalleryReference();
    // $ExpectType GtagConfig
    const newGtagConfig = TagManager.newGtagConfig();
    // $ExpectType Parameter
    const newParameter = TagManager.newParameter();
    // $ExpectType ProposedChange
    const newProposedChange = TagManager.newProposedChange();
    // $ExpectType SetupTag
    const newSetupTag = TagManager.newSetupTag();
    // $ExpectType Tag
    const newTag = TagManager.newTag();
    // $ExpectType TagConsentSetting
    const newTagConsentSetting = TagManager.newTagConsentSetting();
    // $ExpectType TeardownTag
    const newTeardownTag = TagManager.newTeardownTag();
    // $ExpectType Transformation
    const newTransformation = TagManager.newTransformation();
    // $ExpectType Trigger
    const newTrigger = TagManager.newTrigger();
    // $ExpectType UserPermission
    const newUserPermission = TagManager.newUserPermission();
    // $ExpectType Variable
    const newVariable = TagManager.newVariable();
    // $ExpectType VariableFormatValue
    const newVariableFormatValue = TagManager.newVariableFormatValue();
    // $ExpectType Workspace
    const newWorkspace = TagManager.newWorkspace();
    // $ExpectType Zone
    const newZone = TagManager.newZone();
    // $ExpectType ZoneBoundary
    const newZoneBoundary = TagManager.newZoneBoundary();
    // $ExpectType ZoneChildContainer
    const newZoneChildContainer = TagManager.newZoneChildContainer();
    // $ExpectType ZoneTypeRestriction
    const newZoneTypeRestriction = TagManager.newZoneTypeRestriction();
}

function testYouTubeAnalytics() {
    if (!YouTubeAnalytics) return;
    // $ExpectType YouTubeAnalytics
    const youTubeAnalytics = YouTubeAnalytics;
    // $ExpectType GroupItemsCollection
    const groupItems = youTubeAnalytics.GroupItems;
    // $ExpectType GroupsCollection
    const groups = youTubeAnalytics.Groups;
    // $ExpectType ReportsCollection
    const reports = youTubeAnalytics.Reports;
    // $ExpectType ErrorProto
    const newErrorProto = youTubeAnalytics.newErrorProto();
    // $ExpectType Errors
    const newErrors = youTubeAnalytics.newErrors();
    // $ExpectType Group
    const newGroup = youTubeAnalytics.newGroup();
    // $ExpectType GroupContentDetails
    const newGroupContentDetails = youTubeAnalytics.newGroupContentDetails();
    // $ExpectType GroupItem
    const newGroupItem = youTubeAnalytics.newGroupItem();
    // $ExpectType GroupItemResource
    const newGroupItemResource = youTubeAnalytics.newGroupItemResource();
    // $ExpectType GroupSnippet
    const newGroupSnippet = youTubeAnalytics.newGroupSnippet();

    const errorProto: GoogleAppsScript.YouTubeAnalytics.Schema.ErrorProto = {
        argument: ["videoId"],
        code: "INVALID_PARAMETER",
        debugInfo: "debug details",
        domain: "youtube.analytics",
        externalErrorMessage: "Invalid video ID",
        location: "id",
        locationType: "PARAMETER",
    };
    const errors: GoogleAppsScript.YouTubeAnalytics.Schema.Errors = {
        code: "BAD_REQUEST",
        error: [errorProto],
        requestId: "request-id",
    };
    const groupContentDetails: GoogleAppsScript.YouTubeAnalytics.Schema.GroupContentDetails = {
        itemCount: "2",
        itemType: "youtube#video",
    };
    const groupSnippet: GoogleAppsScript.YouTubeAnalytics.Schema.GroupSnippet = {
        publishedAt: "2024-01-01T00:00:00Z",
        title: "My group",
    };
    const groupItemResource: GoogleAppsScript.YouTubeAnalytics.Schema.GroupItemResource = {
        id: "video-id",
        kind: "youtube#video",
    };
    const groupItem: GoogleAppsScript.YouTubeAnalytics.Schema.GroupItem = {
        errors,
        etag: "item-etag",
        groupId: "group-id",
        id: "group-item-id",
        kind: "youtube#groupItem",
        resource: groupItemResource,
    };
    const group: GoogleAppsScript.YouTubeAnalytics.Schema.Group = {
        contentDetails: groupContentDetails,
        errors,
        etag: "group-etag",
        id: "group-id",
        kind: "youtube#group",
        snippet: groupSnippet,
    };
    const emptyResponse: GoogleAppsScript.YouTubeAnalytics.Schema.EmptyResponse = { errors };
    const listGroupItemsResponse: GoogleAppsScript.YouTubeAnalytics.Schema.ListGroupItemsResponse = {
        errors,
        etag: "items-etag",
        items: [groupItem],
        kind: "youtube#groupItemListResponse",
    };
    const listGroupsResponse: GoogleAppsScript.YouTubeAnalytics.Schema.ListGroupsResponse = {
        errors,
        etag: "groups-etag",
        items: [group],
        kind: "youtube#groupListResponse",
        nextPageToken: "next-page-token",
    };
    const columnHeader: GoogleAppsScript.YouTubeAnalytics.Schema.ResultTableColumnHeader = {
        columnType: "DIMENSION",
        dataType: "STRING",
        name: "video",
    };
    const queryResponse: GoogleAppsScript.YouTubeAnalytics.Schema.QueryResponse = {
        columnHeaders: [columnHeader],
        errors,
        kind: "youtubeAnalytics#resultTable",
        rows: [["video-id"]],
    };

    // $ExpectType GroupItem
    const insertGroupItem = groupItems.insert(groupItem);
    // $ExpectType GroupItem
    const insertGroupItemWithOptions = groupItems.insert(groupItem, { onBehalfOfContentOwner: "owner-id" });
    // $ExpectType ListGroupItemsResponse
    const listGroupItems = groupItems.list();
    // $ExpectType ListGroupItemsResponse
    const listGroupItemsWithOptions = groupItems.list({ groupId: "group-id", onBehalfOfContentOwner: "owner-id" });
    // $ExpectType EmptyResponse
    const removeGroupItem = groupItems.remove();
    // $ExpectType EmptyResponse
    const removeGroupItemWithOptions = groupItems.remove({ id: "group-item-id", onBehalfOfContentOwner: "owner-id" });

    // $ExpectType Group
    const insertGroup = groups.insert(group);
    // $ExpectType Group
    const insertGroupWithOptions = groups.insert(group, { onBehalfOfContentOwner: "owner-id" });
    // $ExpectType ListGroupsResponse
    const listGroups = groups.list();
    // $ExpectType ListGroupsResponse
    const listGroupsWithOptions = groups.list({
        id: "group-id",
        mine: true,
        onBehalfOfContentOwner: "owner-id",
        pageToken: "page-token",
    });
    // $ExpectType EmptyResponse
    const removeGroup = groups.remove();
    // $ExpectType EmptyResponse
    const removeGroupWithOptions = groups.remove({ id: "group-id", onBehalfOfContentOwner: "owner-id" });
    // $ExpectType Group
    const updateGroup = groups.update(group);
    // $ExpectType Group
    const updateGroupWithOptions = groups.update(group, { onBehalfOfContentOwner: "owner-id" });

    // $ExpectType QueryResponse
    const query = reports.query();
    // $ExpectType QueryResponse
    const queryWithOptions = reports.query({
        currency: "USD",
        dimensions: "day,video",
        endDate: "2024-01-31",
        filters: "video==video-id",
        ids: "channel==MINE",
        includeHistoricalChannelData: true,
        maxResults: 100,
        metrics: "views,estimatedMinutesWatched",
        sort: "-views",
        startDate: "2024-01-01",
        startIndex: 1,
    });
}

function testYoutubePartner() {
    if (!YoutubePartner) return;
    // $ExpectType YoutubePartner
    const youtubePartner = YoutubePartner;
    // $ExpectType AssetsCollection
    const assets = youtubePartner.Assets;
    // $ExpectType AssetListResponse
    const list = assets.list("id");
}
