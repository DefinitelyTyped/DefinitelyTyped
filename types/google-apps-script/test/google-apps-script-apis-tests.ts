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

    const schemaAddBandingRequest: GoogleAppsScript.Sheets.Schema.AddBandingRequest = { bandedRange: {} };
    const schemaAddBandingResponse: GoogleAppsScript.Sheets.Schema.AddBandingResponse = { bandedRange: {} };
    const schemaAddChartRequest: GoogleAppsScript.Sheets.Schema.AddChartRequest = { chart: {} };
    const schemaAddChartResponse: GoogleAppsScript.Sheets.Schema.AddChartResponse = { chart: {} };
    const schemaAddCommentReplyRequest: GoogleAppsScript.Sheets.Schema.AddCommentReplyRequest = {
        commentId: "value",
        post: {},
    };
    const schemaAddCommentReplyResponse: GoogleAppsScript.Sheets.Schema.AddCommentReplyResponse = { post: {} };
    const schemaAddConditionalFormatRuleRequest: GoogleAppsScript.Sheets.Schema.AddConditionalFormatRuleRequest = {
        index: 1,
        rule: {},
    };
    const schemaAddDataSourceRequest: GoogleAppsScript.Sheets.Schema.AddDataSourceRequest = { dataSource: {} };
    const schemaAddDataSourceResponse: GoogleAppsScript.Sheets.Schema.AddDataSourceResponse = {
        dataExecutionStatus: {},
        dataSource: {},
    };
    const schemaAddDimensionGroupRequest: GoogleAppsScript.Sheets.Schema.AddDimensionGroupRequest = { range: {} };
    const schemaAddDimensionGroupResponse: GoogleAppsScript.Sheets.Schema.AddDimensionGroupResponse = {
        dimensionGroups: [{}],
    };
    const schemaAddFilterViewRequest: GoogleAppsScript.Sheets.Schema.AddFilterViewRequest = { filter: {} };
    const schemaAddFilterViewResponse: GoogleAppsScript.Sheets.Schema.AddFilterViewResponse = { filter: {} };
    const schemaAddNamedRangeRequest: GoogleAppsScript.Sheets.Schema.AddNamedRangeRequest = { namedRange: {} };
    const schemaAddNamedRangeResponse: GoogleAppsScript.Sheets.Schema.AddNamedRangeResponse = { namedRange: {} };
    const schemaAddProtectedRangeRequest: GoogleAppsScript.Sheets.Schema.AddProtectedRangeRequest = {
        protectedRange: {},
    };
    const schemaAddProtectedRangeResponse: GoogleAppsScript.Sheets.Schema.AddProtectedRangeResponse = {
        protectedRange: {},
    };
    const schemaAddSheetRequest: GoogleAppsScript.Sheets.Schema.AddSheetRequest = { properties: {} };
    const schemaAddSheetResponse: GoogleAppsScript.Sheets.Schema.AddSheetResponse = { properties: {} };
    const schemaAddSlicerRequest: GoogleAppsScript.Sheets.Schema.AddSlicerRequest = { slicer: {} };
    const schemaAddSlicerResponse: GoogleAppsScript.Sheets.Schema.AddSlicerResponse = { slicer: {} };
    const schemaAddTableRequest: GoogleAppsScript.Sheets.Schema.AddTableRequest = { table: {} };
    const schemaAddTableResponse: GoogleAppsScript.Sheets.Schema.AddTableResponse = { table: {} };
    const schemaAppendCellsRequest: GoogleAppsScript.Sheets.Schema.AppendCellsRequest = {
        fields: "value",
        rows: [{}],
        sheetId: 1,
        tableId: "value",
    };
    const schemaAppendDimensionRequest: GoogleAppsScript.Sheets.Schema.AppendDimensionRequest = {
        dimension: "DIMENSION_UNSPECIFIED",
        length: 1,
        sheetId: 1,
    };
    const schemaAppendValuesResponse: GoogleAppsScript.Sheets.Schema.AppendValuesResponse = {
        spreadsheetId: "value",
        tableRange: "value",
        updates: {},
    };
    const schemaAutoFillRequest: GoogleAppsScript.Sheets.Schema.AutoFillRequest = {
        range: {},
        sourceAndDestination: {},
        useAlternateSeries: true,
    };
    const schemaAutoResizeDimensionsRequest: GoogleAppsScript.Sheets.Schema.AutoResizeDimensionsRequest = {
        dataSourceSheetDimensions: {},
        dimensions: {},
    };
    const schemaBandedRange: GoogleAppsScript.Sheets.Schema.BandedRange = {
        bandedRangeId: 1,
        bandedRangeReference: "value",
        columnProperties: {},
        range: {},
        rowProperties: {},
    };
    const schemaBandingProperties: GoogleAppsScript.Sheets.Schema.BandingProperties = {
        firstBandColor: {},
        firstBandColorStyle: {},
        footerColor: {},
        footerColorStyle: {},
        headerColor: {},
        headerColorStyle: {},
        secondBandColor: {},
        secondBandColorStyle: {},
    };
    const schemaBaselineValueFormat: GoogleAppsScript.Sheets.Schema.BaselineValueFormat = {
        comparisonType: "COMPARISON_TYPE_UNDEFINED",
        description: "value",
        negativeColor: {},
        negativeColorStyle: {},
        position: {},
        positiveColor: {},
        positiveColorStyle: {},
        textFormat: {},
    };
    const schemaBasicChartAxis: GoogleAppsScript.Sheets.Schema.BasicChartAxis = {
        format: {},
        position: "BASIC_CHART_AXIS_POSITION_UNSPECIFIED",
        title: "value",
        titleTextPosition: {},
        viewWindowOptions: {},
    };
    const schemaBasicChartDomain: GoogleAppsScript.Sheets.Schema.BasicChartDomain = { domain: {}, reversed: true };
    const schemaBasicChartSeries: GoogleAppsScript.Sheets.Schema.BasicChartSeries = {
        color: {},
        colorStyle: {},
        dataLabel: {},
        lineStyle: {},
        pointStyle: {},
        series: {},
        styleOverrides: [{}],
        targetAxis: "BASIC_CHART_AXIS_POSITION_UNSPECIFIED",
        type: "BASIC_CHART_TYPE_UNSPECIFIED",
    };
    const schemaBasicChartSpec: GoogleAppsScript.Sheets.Schema.BasicChartSpec = {
        axis: [{}],
        chartType: "BASIC_CHART_TYPE_UNSPECIFIED",
        compareMode: "BASIC_CHART_COMPARE_MODE_UNSPECIFIED",
        domains: [{}],
        headerCount: 1,
        interpolateNulls: true,
        legendPosition: "BASIC_CHART_LEGEND_POSITION_UNSPECIFIED",
        lineSmoothing: true,
        series: [{}],
        stackedType: "BASIC_CHART_STACKED_TYPE_UNSPECIFIED",
        threeDimensional: true,
        totalDataLabel: {},
    };
    const schemaBasicFilter: GoogleAppsScript.Sheets.Schema.BasicFilter = {
        criteria: {},
        filterSpecs: [{}],
        range: {},
        sortSpecs: [{}],
        tableId: "value",
    };
    const schemaBasicSeriesDataPointStyleOverride: GoogleAppsScript.Sheets.Schema.BasicSeriesDataPointStyleOverride = {
        color: {},
        colorStyle: {},
        index: 1,
        pointStyle: {},
    };
    const schemaBatchClearValuesByDataFilterRequest:
        GoogleAppsScript.Sheets.Schema.BatchClearValuesByDataFilterRequest = { dataFilters: [{}] };
    const schemaBatchClearValuesByDataFilterResponse:
        GoogleAppsScript.Sheets.Schema.BatchClearValuesByDataFilterResponse = {
            clearedRanges: ["value"],
            spreadsheetId: "value",
        };
    const schemaBatchClearValuesRequest: GoogleAppsScript.Sheets.Schema.BatchClearValuesRequest = { ranges: ["value"] };
    const schemaBatchClearValuesResponse: GoogleAppsScript.Sheets.Schema.BatchClearValuesResponse = {
        clearedRanges: ["value"],
        spreadsheetId: "value",
    };
    const schemaBatchGetValuesByDataFilterRequest: GoogleAppsScript.Sheets.Schema.BatchGetValuesByDataFilterRequest = {
        dataFilters: [{}],
        dateTimeRenderOption: "SERIAL_NUMBER",
        majorDimension: "DIMENSION_UNSPECIFIED",
        valueRenderOption: "FORMATTED_VALUE",
    };
    const schemaBatchGetValuesByDataFilterResponse: GoogleAppsScript.Sheets.Schema.BatchGetValuesByDataFilterResponse =
        { spreadsheetId: "value", valueRanges: [{}] };
    const schemaBatchGetValuesResponse: GoogleAppsScript.Sheets.Schema.BatchGetValuesResponse = {
        spreadsheetId: "value",
        valueRanges: [{}],
    };
    const schemaBatchUpdateSpreadsheetRequest: GoogleAppsScript.Sheets.Schema.BatchUpdateSpreadsheetRequest = {
        commentsViewMode: "COMMENTS_VIEW_MODE_UNSPECIFIED",
        includeSpreadsheetInResponse: true,
        requests: [{}],
        responseIncludeGridData: true,
        responseRanges: ["value"],
    };
    const schemaBatchUpdateSpreadsheetResponse: GoogleAppsScript.Sheets.Schema.BatchUpdateSpreadsheetResponse = {
        commentUpdateState: "COMMENT_UPDATE_STATE_UNSPECIFIED",
        replies: [{}],
        spreadsheetId: "value",
        updatedSpreadsheet: {},
    };
    const schemaBatchUpdateValuesByDataFilterRequest:
        GoogleAppsScript.Sheets.Schema.BatchUpdateValuesByDataFilterRequest = {
            data: [{}],
            includeValuesInResponse: true,
            responseDateTimeRenderOption: "SERIAL_NUMBER",
            responseValueRenderOption: "FORMATTED_VALUE",
            valueInputOption: "INPUT_VALUE_OPTION_UNSPECIFIED",
        };
    const schemaBatchUpdateValuesByDataFilterResponse:
        GoogleAppsScript.Sheets.Schema.BatchUpdateValuesByDataFilterResponse = {
            responses: [{}],
            spreadsheetId: "value",
            totalUpdatedCells: 1,
            totalUpdatedColumns: 1,
            totalUpdatedRows: 1,
            totalUpdatedSheets: 1,
        };
    const schemaBatchUpdateValuesRequest: GoogleAppsScript.Sheets.Schema.BatchUpdateValuesRequest = {
        data: [{}],
        includeValuesInResponse: true,
        responseDateTimeRenderOption: "SERIAL_NUMBER",
        responseValueRenderOption: "FORMATTED_VALUE",
        valueInputOption: "INPUT_VALUE_OPTION_UNSPECIFIED",
    };
    const schemaBatchUpdateValuesResponse: GoogleAppsScript.Sheets.Schema.BatchUpdateValuesResponse = {
        responses: [{}],
        spreadsheetId: "value",
        totalUpdatedCells: 1,
        totalUpdatedColumns: 1,
        totalUpdatedRows: 1,
        totalUpdatedSheets: 1,
    };
    const schemaBigQueryDataSourceSpec: GoogleAppsScript.Sheets.Schema.BigQueryDataSourceSpec = {
        projectId: "value",
        querySpec: {},
        tableSpec: {},
    };
    const schemaBigQueryQuerySpec: GoogleAppsScript.Sheets.Schema.BigQueryQuerySpec = { rawQuery: "value" };
    const schemaBigQueryTableSpec: GoogleAppsScript.Sheets.Schema.BigQueryTableSpec = {
        datasetId: "value",
        tableId: "value",
        tableProjectId: "value",
    };
    const schemaBooleanCondition: GoogleAppsScript.Sheets.Schema.BooleanCondition = {
        type: "CONDITION_TYPE_UNSPECIFIED",
        values: [{}],
    };
    const schemaBooleanRule: GoogleAppsScript.Sheets.Schema.BooleanRule = { condition: {}, format: {} };
    const schemaBorder: GoogleAppsScript.Sheets.Schema.Border = {
        color: {},
        colorStyle: {},
        style: "STYLE_UNSPECIFIED",
        width: 1,
    };
    const schemaBorders: GoogleAppsScript.Sheets.Schema.Borders = { bottom: {}, left: {}, right: {}, top: {} };
    const schemaBubbleChartSpec: GoogleAppsScript.Sheets.Schema.BubbleChartSpec = {
        bubbleBorderColor: {},
        bubbleBorderColorStyle: {},
        bubbleLabels: {},
        bubbleMaxRadiusSize: 1,
        bubbleMinRadiusSize: 1,
        bubbleOpacity: 1,
        bubbleSizes: {},
        bubbleTextStyle: {},
        domain: {},
        groupIds: {},
        legendPosition: "BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED",
        series: {},
    };
    const schemaCancelDataSourceRefreshRequest: GoogleAppsScript.Sheets.Schema.CancelDataSourceRefreshRequest = {
        dataSourceId: "value",
        isAll: true,
        references: {},
    };
    const schemaCancelDataSourceRefreshResponse: GoogleAppsScript.Sheets.Schema.CancelDataSourceRefreshResponse = {
        statuses: [{}],
    };
    const schemaCancelDataSourceRefreshStatus: GoogleAppsScript.Sheets.Schema.CancelDataSourceRefreshStatus = {
        reference: {},
        refreshCancellationStatus: {},
    };
    const schemaCandlestickChartSpec: GoogleAppsScript.Sheets.Schema.CandlestickChartSpec = { data: [{}], domain: {} };
    const schemaCandlestickData: GoogleAppsScript.Sheets.Schema.CandlestickData = {
        closeSeries: {},
        highSeries: {},
        lowSeries: {},
        openSeries: {},
    };
    const schemaCandlestickDomain: GoogleAppsScript.Sheets.Schema.CandlestickDomain = { data: {}, reversed: true };
    const schemaCandlestickSeries: GoogleAppsScript.Sheets.Schema.CandlestickSeries = { data: {} };
    const schemaCellData: GoogleAppsScript.Sheets.Schema.CellData = {
        chipRuns: [{}],
        dataSourceFormula: {},
        dataSourceTable: {},
        dataValidation: {},
        effectiveFormat: {},
        effectiveValue: {},
        formattedValue: "value",
        hyperlink: "value",
        note: "value",
        pivotTable: {},
        textFormatRuns: [{}],
        userEnteredFormat: {},
        userEnteredValue: {},
    };
    const schemaCellFormat: GoogleAppsScript.Sheets.Schema.CellFormat = {
        backgroundColor: {},
        backgroundColorStyle: {},
        borders: {},
        horizontalAlignment: "HORIZONTAL_ALIGN_UNSPECIFIED",
        hyperlinkDisplayType: "HYPERLINK_DISPLAY_TYPE_UNSPECIFIED",
        numberFormat: {},
        padding: {},
        textDirection: "TEXT_DIRECTION_UNSPECIFIED",
        textFormat: {},
        textRotation: {},
        verticalAlignment: "VERTICAL_ALIGN_UNSPECIFIED",
        wrapStrategy: "WRAP_STRATEGY_UNSPECIFIED",
    };
    const schemaChartAxisViewWindowOptions: GoogleAppsScript.Sheets.Schema.ChartAxisViewWindowOptions = {
        viewWindowMax: 1,
        viewWindowMin: 1,
        viewWindowMode: "DEFAULT_VIEW_WINDOW_MODE",
    };
    const schemaChartCustomNumberFormatOptions: GoogleAppsScript.Sheets.Schema.ChartCustomNumberFormatOptions = {
        prefix: "value",
        suffix: "value",
    };
    const schemaChartData: GoogleAppsScript.Sheets.Schema.ChartData = {
        aggregateType: "CHART_AGGREGATE_TYPE_UNSPECIFIED",
        columnReference: {},
        groupRule: {},
        sourceRange: {},
    };
    const schemaChartDateTimeRule: GoogleAppsScript.Sheets.Schema.ChartDateTimeRule = {
        type: "CHART_DATE_TIME_RULE_TYPE_UNSPECIFIED",
    };
    const schemaChartGroupRule: GoogleAppsScript.Sheets.Schema.ChartGroupRule = { dateTimeRule: {}, histogramRule: {} };
    const schemaChartHistogramRule: GoogleAppsScript.Sheets.Schema.ChartHistogramRule = {
        intervalSize: 1,
        maxValue: 1,
        minValue: 1,
    };
    const schemaChartSourceRange: GoogleAppsScript.Sheets.Schema.ChartSourceRange = { sources: [{}] };
    const schemaChartSpec: GoogleAppsScript.Sheets.Schema.ChartSpec = {
        altText: "value",
        backgroundColor: {},
        backgroundColorStyle: {},
        basicChart: {},
        bubbleChart: {},
        candlestickChart: {},
        dataSourceChartProperties: {},
        filterSpecs: [{}],
        fontName: "value",
        hiddenDimensionStrategy: "CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED",
        histogramChart: {},
        maximized: true,
        orgChart: {},
        pieChart: {},
        scorecardChart: {},
        sortSpecs: [{}],
        subtitle: "value",
        subtitleTextFormat: {},
        subtitleTextPosition: {},
        title: "value",
        titleTextFormat: {},
        titleTextPosition: {},
        treemapChart: {},
        waterfallChart: {},
    };
    const schemaChip: GoogleAppsScript.Sheets.Schema.Chip = { personProperties: {}, richLinkProperties: {} };
    const schemaChipRun: GoogleAppsScript.Sheets.Schema.ChipRun = { chip: {}, startIndex: 1 };
    const schemaClearBasicFilterRequest: GoogleAppsScript.Sheets.Schema.ClearBasicFilterRequest = { sheetId: 1 };
    const schemaClearValuesRequest: GoogleAppsScript.Sheets.Schema.ClearValuesRequest = {};
    const schemaClearValuesResponse: GoogleAppsScript.Sheets.Schema.ClearValuesResponse = {
        clearedRange: "value",
        spreadsheetId: "value",
    };
    const schemaColor: GoogleAppsScript.Sheets.Schema.Color = { alpha: 1, blue: 1, green: 1, red: 1 };
    const schemaColorStyle: GoogleAppsScript.Sheets.Schema.ColorStyle = {
        rgbColor: {},
        themeColor: "THEME_COLOR_TYPE_UNSPECIFIED",
    };
    const schemaCommentAnchor: GoogleAppsScript.Sheets.Schema.CommentAnchor = { anchorId: "value", range: {} };
    const schemaCommentThread: GoogleAppsScript.Sheets.Schema.CommentThread = {
        anchorId: "value",
        commentId: "value",
        headPost: {},
        plainTextQuote: "value",
        replies: [{}],
        status: "STATUS_UNSPECIFIED",
    };
    const schemaConditionalFormatRule: GoogleAppsScript.Sheets.Schema.ConditionalFormatRule = {
        booleanRule: {},
        gradientRule: {},
        ranges: [{}],
    };
    const schemaConditionValue: GoogleAppsScript.Sheets.Schema.ConditionValue = {
        relativeDate: "RELATIVE_DATE_UNSPECIFIED",
        userEnteredValue: "value",
    };
    const schemaCopyPasteRequest: GoogleAppsScript.Sheets.Schema.CopyPasteRequest = {
        destination: {},
        pasteOrientation: "NORMAL",
        pasteType: "PASTE_NORMAL",
        source: {},
    };
    const schemaCopySheetToAnotherSpreadsheetRequest:
        GoogleAppsScript.Sheets.Schema.CopySheetToAnotherSpreadsheetRequest = { destinationSpreadsheetId: "value" };
    const schemaCreateDeveloperMetadataRequest: GoogleAppsScript.Sheets.Schema.CreateDeveloperMetadataRequest = {
        developerMetadata: {},
    };
    const schemaCreateDeveloperMetadataResponse: GoogleAppsScript.Sheets.Schema.CreateDeveloperMetadataResponse = {
        developerMetadata: {},
    };
    const schemaCutPasteRequest: GoogleAppsScript.Sheets.Schema.CutPasteRequest = {
        destination: {},
        pasteType: "PASTE_NORMAL",
        source: {},
    };
    const schemaDataExecutionStatus: GoogleAppsScript.Sheets.Schema.DataExecutionStatus = {
        errorCode: "DATA_EXECUTION_ERROR_CODE_UNSPECIFIED",
        errorMessage: "value",
        lastRefreshTime: "value",
        state: "DATA_EXECUTION_STATE_UNSPECIFIED",
    };
    const schemaDataFilter: GoogleAppsScript.Sheets.Schema.DataFilter = {
        a1Range: "value",
        developerMetadataLookup: {},
        gridRange: {},
    };
    const schemaDataFilterValueRange: GoogleAppsScript.Sheets.Schema.DataFilterValueRange = {
        dataFilter: {},
        majorDimension: "DIMENSION_UNSPECIFIED",
        values: [[null]],
    };
    const schemaDataLabel: GoogleAppsScript.Sheets.Schema.DataLabel = {
        customLabelData: {},
        placement: "DATA_LABEL_PLACEMENT_UNSPECIFIED",
        textFormat: {},
        type: "DATA_LABEL_TYPE_UNSPECIFIED",
    };
    const schemaDataSource: GoogleAppsScript.Sheets.Schema.DataSource = {
        calculatedColumns: [{}],
        dataSourceId: "value",
        sheetId: 1,
        spec: {},
    };
    const schemaDataSourceChartProperties: GoogleAppsScript.Sheets.Schema.DataSourceChartProperties = {
        dataExecutionStatus: {},
        dataSourceId: "value",
    };
    const schemaDataSourceColumn: GoogleAppsScript.Sheets.Schema.DataSourceColumn = { formula: "value", reference: {} };
    const schemaDataSourceColumnReference: GoogleAppsScript.Sheets.Schema.DataSourceColumnReference = { name: "value" };
    const schemaDataSourceFormula: GoogleAppsScript.Sheets.Schema.DataSourceFormula = {
        dataExecutionStatus: {},
        dataSourceId: "value",
    };
    const schemaDataSourceObjectReference: GoogleAppsScript.Sheets.Schema.DataSourceObjectReference = {
        chartId: 1,
        dataSourceFormulaCell: {},
        dataSourcePivotTableAnchorCell: {},
        dataSourceTableAnchorCell: {},
        sheetId: "value",
    };
    const schemaDataSourceObjectReferences: GoogleAppsScript.Sheets.Schema.DataSourceObjectReferences = {
        references: [{}],
    };
    const schemaDataSourceParameter: GoogleAppsScript.Sheets.Schema.DataSourceParameter = {
        name: "value",
        namedRangeId: "value",
        range: {},
    };
    const schemaDataSourceRefreshDailySchedule: GoogleAppsScript.Sheets.Schema.DataSourceRefreshDailySchedule = {
        startTime: {},
    };
    const schemaDataSourceRefreshMonthlySchedule: GoogleAppsScript.Sheets.Schema.DataSourceRefreshMonthlySchedule = {
        daysOfMonth: [1],
        startTime: {},
    };
    const schemaDataSourceRefreshSchedule: GoogleAppsScript.Sheets.Schema.DataSourceRefreshSchedule = {
        dailySchedule: {},
        enabled: true,
        monthlySchedule: {},
        nextRun: {},
        refreshScope: "DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED",
        weeklySchedule: {},
    };
    const schemaDataSourceRefreshWeeklySchedule: GoogleAppsScript.Sheets.Schema.DataSourceRefreshWeeklySchedule = {
        daysOfWeek: ["DAY_OF_WEEK_UNSPECIFIED"],
        startTime: {},
    };
    const schemaDataSourceSheetDimensionRange: GoogleAppsScript.Sheets.Schema.DataSourceSheetDimensionRange = {
        columnReferences: [{}],
        sheetId: 1,
    };
    const schemaDataSourceSheetProperties: GoogleAppsScript.Sheets.Schema.DataSourceSheetProperties = {
        columns: [{}],
        dataExecutionStatus: {},
        dataSourceId: "value",
    };
    const schemaDataSourceSpec: GoogleAppsScript.Sheets.Schema.DataSourceSpec = {
        bigQuery: {},
        looker: {},
        parameters: [{}],
    };
    const schemaDataSourceTable: GoogleAppsScript.Sheets.Schema.DataSourceTable = {
        columns: [{}],
        columnSelectionType: "DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED",
        dataExecutionStatus: {},
        dataSourceId: "value",
        filterSpecs: [{}],
        rowLimit: 1,
        sortSpecs: [{}],
    };
    const schemaDataValidationRule: GoogleAppsScript.Sheets.Schema.DataValidationRule = {
        condition: {},
        inputMessage: "value",
        showCustomUi: true,
        strict: true,
    };
    const schemaDateTimeRule: GoogleAppsScript.Sheets.Schema.DateTimeRule = { type: "DATE_TIME_RULE_TYPE_UNSPECIFIED" };
    const schemaDeleteBandingRequest: GoogleAppsScript.Sheets.Schema.DeleteBandingRequest = { bandedRangeId: 1 };
    const schemaDeleteCommentReplyRequest: GoogleAppsScript.Sheets.Schema.DeleteCommentReplyRequest = {
        commentId: "value",
        postId: "value",
    };
    const schemaDeleteCommentRequest: GoogleAppsScript.Sheets.Schema.DeleteCommentRequest = { commentId: "value" };
    const schemaDeleteConditionalFormatRuleRequest: GoogleAppsScript.Sheets.Schema.DeleteConditionalFormatRuleRequest =
        { index: 1, sheetId: 1 };
    const schemaDeleteConditionalFormatRuleResponse:
        GoogleAppsScript.Sheets.Schema.DeleteConditionalFormatRuleResponse = { rule: {} };
    const schemaDeleteDataSourceRequest: GoogleAppsScript.Sheets.Schema.DeleteDataSourceRequest = {
        dataSourceId: "value",
    };
    const schemaDeleteDeveloperMetadataRequest: GoogleAppsScript.Sheets.Schema.DeleteDeveloperMetadataRequest = {
        dataFilter: {},
    };
    const schemaDeleteDeveloperMetadataResponse: GoogleAppsScript.Sheets.Schema.DeleteDeveloperMetadataResponse = {
        deletedDeveloperMetadata: [{}],
    };
    const schemaDeleteDimensionGroupRequest: GoogleAppsScript.Sheets.Schema.DeleteDimensionGroupRequest = { range: {} };
    const schemaDeleteDimensionGroupResponse: GoogleAppsScript.Sheets.Schema.DeleteDimensionGroupResponse = {
        dimensionGroups: [{}],
    };
    const schemaDeleteDimensionRequest: GoogleAppsScript.Sheets.Schema.DeleteDimensionRequest = { range: {} };
    const schemaDeleteDuplicatesRequest: GoogleAppsScript.Sheets.Schema.DeleteDuplicatesRequest = {
        comparisonColumns: [{}],
        range: {},
    };
    const schemaDeleteDuplicatesResponse: GoogleAppsScript.Sheets.Schema.DeleteDuplicatesResponse = {
        duplicatesRemovedCount: 1,
    };
    const schemaDeleteEmbeddedObjectRequest: GoogleAppsScript.Sheets.Schema.DeleteEmbeddedObjectRequest = {
        objectId: 1,
    };
    const schemaDeleteFilterViewRequest: GoogleAppsScript.Sheets.Schema.DeleteFilterViewRequest = { filterId: 1 };
    const schemaDeleteNamedRangeRequest: GoogleAppsScript.Sheets.Schema.DeleteNamedRangeRequest = {
        namedRangeId: "value",
    };
    const schemaDeleteProtectedRangeRequest: GoogleAppsScript.Sheets.Schema.DeleteProtectedRangeRequest = {
        protectedRangeId: 1,
    };
    const schemaDeleteRangeRequest: GoogleAppsScript.Sheets.Schema.DeleteRangeRequest = {
        range: {},
        shiftDimension: "DIMENSION_UNSPECIFIED",
    };
    const schemaDeleteSheetRequest: GoogleAppsScript.Sheets.Schema.DeleteSheetRequest = { sheetId: 1 };
    const schemaDeleteTableRequest: GoogleAppsScript.Sheets.Schema.DeleteTableRequest = { tableId: "value" };
    const schemaDeveloperMetadata: GoogleAppsScript.Sheets.Schema.DeveloperMetadata = {
        location: {},
        metadataId: 1,
        metadataKey: "value",
        metadataValue: "value",
        visibility: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED",
    };
    const schemaDeveloperMetadataLocation: GoogleAppsScript.Sheets.Schema.DeveloperMetadataLocation = {
        dimensionRange: {},
        locationType: "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED",
        sheetId: 1,
        spreadsheet: true,
    };
    const schemaDeveloperMetadataLookup: GoogleAppsScript.Sheets.Schema.DeveloperMetadataLookup = {
        locationMatchingStrategy: "DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED",
        locationType: "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED",
        metadataId: 1,
        metadataKey: "value",
        metadataLocation: {},
        metadataValue: "value",
        visibility: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED",
    };
    const schemaDimensionGroup: GoogleAppsScript.Sheets.Schema.DimensionGroup = {
        collapsed: true,
        depth: 1,
        range: {},
    };
    const schemaDimensionProperties: GoogleAppsScript.Sheets.Schema.DimensionProperties = {
        dataSourceColumnReference: {},
        developerMetadata: [{}],
        hiddenByFilter: true,
        hiddenByUser: true,
        pixelSize: 1,
    };
    const schemaDimensionRange: GoogleAppsScript.Sheets.Schema.DimensionRange = {
        dimension: "DIMENSION_UNSPECIFIED",
        endIndex: 1,
        sheetId: 1,
        startIndex: 1,
    };
    const schemaDuplicateFilterViewRequest: GoogleAppsScript.Sheets.Schema.DuplicateFilterViewRequest = { filterId: 1 };
    const schemaDuplicateFilterViewResponse: GoogleAppsScript.Sheets.Schema.DuplicateFilterViewResponse = {
        filter: {},
    };
    const schemaDuplicateSheetRequest: GoogleAppsScript.Sheets.Schema.DuplicateSheetRequest = {
        insertSheetIndex: 1,
        newSheetId: 1,
        newSheetName: "value",
        sourceSheetId: 1,
    };
    const schemaDuplicateSheetResponse: GoogleAppsScript.Sheets.Schema.DuplicateSheetResponse = { properties: {} };
    const schemaEditors: GoogleAppsScript.Sheets.Schema.Editors = {
        domainUsersCanEdit: true,
        groups: ["value"],
        users: ["value"],
    };
    const schemaEmbeddedChart: GoogleAppsScript.Sheets.Schema.EmbeddedChart = {
        border: {},
        chartId: 1,
        position: {},
        spec: {},
    };
    const schemaEmbeddedObjectBorder: GoogleAppsScript.Sheets.Schema.EmbeddedObjectBorder = {
        color: {},
        colorStyle: {},
    };
    const schemaEmbeddedObjectPosition: GoogleAppsScript.Sheets.Schema.EmbeddedObjectPosition = {
        newSheet: true,
        overlayPosition: {},
        sheetId: 1,
    };
    const schemaErrorValue: GoogleAppsScript.Sheets.Schema.ErrorValue = {
        message: "value",
        type: "ERROR_TYPE_UNSPECIFIED",
    };
    const schemaExtendedValue: GoogleAppsScript.Sheets.Schema.ExtendedValue = {
        boolValue: true,
        errorValue: {},
        formulaValue: "value",
        numberValue: 1,
        stringValue: "value",
    };
    const schemaFilterCriteria: GoogleAppsScript.Sheets.Schema.FilterCriteria = {
        condition: {},
        hiddenValues: ["value"],
        visibleBackgroundColor: {},
        visibleBackgroundColorStyle: {},
        visibleForegroundColor: {},
        visibleForegroundColorStyle: {},
    };
    const schemaFilterSpec: GoogleAppsScript.Sheets.Schema.FilterSpec = {
        columnIndex: 1,
        dataSourceColumnReference: {},
        filterCriteria: {},
    };
    const schemaFilterView: GoogleAppsScript.Sheets.Schema.FilterView = {
        criteria: {},
        filterSpecs: [{}],
        filterViewId: 1,
        namedRangeId: "value",
        range: {},
        sortSpecs: [{}],
        tableId: "value",
        title: "value",
    };
    const schemaFindReplaceRequest: GoogleAppsScript.Sheets.Schema.FindReplaceRequest = {
        allSheets: true,
        find: "value",
        includeFormulas: true,
        matchCase: true,
        matchEntireCell: true,
        range: {},
        replacement: "value",
        searchByRegex: true,
        sheetId: 1,
    };
    const schemaFindReplaceResponse: GoogleAppsScript.Sheets.Schema.FindReplaceResponse = {
        formulasChanged: 1,
        occurrencesChanged: 1,
        rowsChanged: 1,
        sheetsChanged: 1,
        valuesChanged: 1,
    };
    const schemaGetSpreadsheetByDataFilterRequest: GoogleAppsScript.Sheets.Schema.GetSpreadsheetByDataFilterRequest = {
        commentsViewMode: "COMMENTS_VIEW_MODE_UNSPECIFIED",
        dataFilters: [{}],
        excludeTablesInBandedRanges: true,
        includeGridData: true,
    };
    const schemaGradientRule: GoogleAppsScript.Sheets.Schema.GradientRule = {
        maxpoint: {},
        midpoint: {},
        minpoint: {},
    };
    const schemaGridCoordinate: GoogleAppsScript.Sheets.Schema.GridCoordinate = {
        columnIndex: 1,
        rowIndex: 1,
        sheetId: 1,
    };
    const schemaGridData: GoogleAppsScript.Sheets.Schema.GridData = {
        columnMetadata: [{}],
        rowData: [{}],
        rowMetadata: [{}],
        startColumn: 1,
        startRow: 1,
    };
    const schemaGridProperties: GoogleAppsScript.Sheets.Schema.GridProperties = {
        columnCount: 1,
        columnGroupControlAfter: true,
        frozenColumnCount: 1,
        frozenRowCount: 1,
        hideGridlines: true,
        rowCount: 1,
        rowGroupControlAfter: true,
    };
    const schemaGridRange: GoogleAppsScript.Sheets.Schema.GridRange = {
        endColumnIndex: 1,
        endRowIndex: 1,
        sheetId: 1,
        startColumnIndex: 1,
        startRowIndex: 1,
    };
    const schemaHistogramChartSpec: GoogleAppsScript.Sheets.Schema.HistogramChartSpec = {
        bucketSize: 1,
        legendPosition: "HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED",
        outlierPercentile: 1,
        series: [{}],
        showItemDividers: true,
    };
    const schemaHistogramRule: GoogleAppsScript.Sheets.Schema.HistogramRule = { end: 1, interval: 1, start: 1 };
    const schemaHistogramSeries: GoogleAppsScript.Sheets.Schema.HistogramSeries = {
        barColor: {},
        barColorStyle: {},
        data: {},
    };
    const schemaInsertCommentRequest: GoogleAppsScript.Sheets.Schema.InsertCommentRequest = {
        assigneeEmailAddress: "value",
        content: "value",
        coordinate: {},
    };
    const schemaInsertCommentResponse: GoogleAppsScript.Sheets.Schema.InsertCommentResponse = { commentThread: {} };
    const schemaInsertDimensionRequest: GoogleAppsScript.Sheets.Schema.InsertDimensionRequest = {
        inheritFromBefore: true,
        range: {},
    };
    const schemaInsertRangeRequest: GoogleAppsScript.Sheets.Schema.InsertRangeRequest = {
        range: {},
        shiftDimension: "DIMENSION_UNSPECIFIED",
    };
    const schemaInterpolationPoint: GoogleAppsScript.Sheets.Schema.InterpolationPoint = {
        color: {},
        colorStyle: {},
        type: "INTERPOLATION_POINT_TYPE_UNSPECIFIED",
        value: "value",
    };
    const schemaInterval: GoogleAppsScript.Sheets.Schema.Interval = { endTime: "value", startTime: "value" };
    const schemaIterativeCalculationSettings: GoogleAppsScript.Sheets.Schema.IterativeCalculationSettings = {
        convergenceThreshold: 1,
        maxIterations: 1,
    };
    const schemaKeyValueFormat: GoogleAppsScript.Sheets.Schema.KeyValueFormat = { position: {}, textFormat: {} };
    const schemaLineStyle: GoogleAppsScript.Sheets.Schema.LineStyle = { type: "LINE_DASH_TYPE_UNSPECIFIED", width: 1 };
    const schemaLink: GoogleAppsScript.Sheets.Schema.Link = { uri: "value" };
    const schemaLookerDataSourceSpec: GoogleAppsScript.Sheets.Schema.LookerDataSourceSpec = {
        explore: "value",
        instanceUri: "value",
        model: "value",
    };
    const schemaManualRule: GoogleAppsScript.Sheets.Schema.ManualRule = { groups: [{}] };
    const schemaManualRuleGroup: GoogleAppsScript.Sheets.Schema.ManualRuleGroup = { groupName: {}, items: [{}] };
    const schemaMatchedDeveloperMetadata: GoogleAppsScript.Sheets.Schema.MatchedDeveloperMetadata = {
        dataFilters: [{}],
        developerMetadata: {},
    };
    const schemaMatchedValueRange: GoogleAppsScript.Sheets.Schema.MatchedValueRange = {
        dataFilters: [{}],
        valueRange: {},
    };
    const schemaMergeCellsRequest: GoogleAppsScript.Sheets.Schema.MergeCellsRequest = {
        mergeType: "MERGE_ALL",
        range: {},
    };
    const schemaMoveDimensionRequest: GoogleAppsScript.Sheets.Schema.MoveDimensionRequest = {
        destinationIndex: 1,
        source: {},
    };
    const schemaNamedRange: GoogleAppsScript.Sheets.Schema.NamedRange = {
        name: "value",
        namedRangeId: "value",
        range: {},
    };
    const schemaNumberFormat: GoogleAppsScript.Sheets.Schema.NumberFormat = {
        pattern: "value",
        type: "NUMBER_FORMAT_TYPE_UNSPECIFIED",
    };
    const schemaOrgChartSpec: GoogleAppsScript.Sheets.Schema.OrgChartSpec = {
        labels: {},
        nodeColor: {},
        nodeColorStyle: {},
        nodeSize: "ORG_CHART_LABEL_SIZE_UNSPECIFIED",
        parentLabels: {},
        selectedNodeColor: {},
        selectedNodeColorStyle: {},
        tooltips: {},
    };
    const schemaOverlayPosition: GoogleAppsScript.Sheets.Schema.OverlayPosition = {
        anchorCell: {},
        heightPixels: 1,
        offsetXPixels: 1,
        offsetYPixels: 1,
        widthPixels: 1,
    };
    const schemaPadding: GoogleAppsScript.Sheets.Schema.Padding = { bottom: 1, left: 1, right: 1, top: 1 };
    const schemaPasteDataRequest: GoogleAppsScript.Sheets.Schema.PasteDataRequest = {
        coordinate: {},
        data: "value",
        delimiter: "value",
        html: true,
        type: "PASTE_NORMAL",
    };
    const schemaPersonProperties: GoogleAppsScript.Sheets.Schema.PersonProperties = {
        displayFormat: "DISPLAY_FORMAT_UNSPECIFIED",
        email: "value",
    };
    const schemaPieChartSpec: GoogleAppsScript.Sheets.Schema.PieChartSpec = {
        domain: {},
        legendPosition: "PIE_CHART_LEGEND_POSITION_UNSPECIFIED",
        pieHole: 1,
        series: {},
        threeDimensional: true,
    };
    const schemaPivotFilterCriteria: GoogleAppsScript.Sheets.Schema.PivotFilterCriteria = {
        condition: {},
        visibleByDefault: true,
        visibleValues: ["value"],
    };
    const schemaPivotFilterSpec: GoogleAppsScript.Sheets.Schema.PivotFilterSpec = {
        columnOffsetIndex: 1,
        dataSourceColumnReference: {},
        filterCriteria: {},
    };
    const schemaPivotGroup: GoogleAppsScript.Sheets.Schema.PivotGroup = {
        dataSourceColumnReference: {},
        groupLimit: {},
        groupRule: {},
        label: "value",
        repeatHeadings: true,
        showTotals: true,
        sortOrder: "SORT_ORDER_UNSPECIFIED",
        sourceColumnOffset: 1,
        valueBucket: {},
        valueMetadata: [{}],
    };
    const schemaPivotGroupLimit: GoogleAppsScript.Sheets.Schema.PivotGroupLimit = { applyOrder: 1, countLimit: 1 };
    const schemaPivotGroupRule: GoogleAppsScript.Sheets.Schema.PivotGroupRule = {
        dateTimeRule: {},
        histogramRule: {},
        manualRule: {},
    };
    const schemaPivotGroupSortValueBucket: GoogleAppsScript.Sheets.Schema.PivotGroupSortValueBucket = {
        buckets: [{}],
        valuesIndex: 1,
    };
    const schemaPivotGroupValueMetadata: GoogleAppsScript.Sheets.Schema.PivotGroupValueMetadata = {
        collapsed: true,
        value: {},
    };
    const schemaPivotTable: GoogleAppsScript.Sheets.Schema.PivotTable = {
        columns: [{}],
        criteria: {},
        dataExecutionStatus: {},
        dataSourceId: "value",
        filterSpecs: [{}],
        rows: [{}],
        source: {},
        valueLayout: "HORIZONTAL",
        values: [{}],
    };
    const schemaPivotValue: GoogleAppsScript.Sheets.Schema.PivotValue = {
        calculatedDisplayType: "PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED",
        dataSourceColumnReference: {},
        formula: "value",
        name: "value",
        sourceColumnOffset: 1,
        summarizeFunction: "PIVOT_STANDARD_VALUE_FUNCTION_UNSPECIFIED",
    };
    const schemaPointStyle: GoogleAppsScript.Sheets.Schema.PointStyle = { shape: "POINT_SHAPE_UNSPECIFIED", size: 1 };
    const schemaPost: GoogleAppsScript.Sheets.Schema.Post = {
        assigneeEmail: "value",
        author: {},
        commentAction: "COMMENT_ACTION_TYPE_UNSPECIFIED",
        content: "value",
        contentHtml: "value",
        createTime: "value",
        deleted: true,
        fromCopiedSpreadsheet: true,
        fromImportedSpreadsheet: true,
        postId: "value",
        updateTime: "value",
    };
    const schemaPostAuthor: GoogleAppsScript.Sheets.Schema.PostAuthor = {
        anonymous: true,
        displayName: "value",
        me: true,
        user: "value",
    };
    const schemaProtectedRange: GoogleAppsScript.Sheets.Schema.ProtectedRange = {
        description: "value",
        editors: {},
        namedRangeId: "value",
        protectedRangeId: 1,
        range: {},
        requestingUserCanEdit: true,
        tableId: "value",
        unprotectedRanges: [{}],
        warningOnly: true,
    };
    const schemaRandomizeRangeRequest: GoogleAppsScript.Sheets.Schema.RandomizeRangeRequest = { range: {} };
    const schemaRefreshCancellationStatus: GoogleAppsScript.Sheets.Schema.RefreshCancellationStatus = {
        errorCode: "REFRESH_CANCELLATION_ERROR_CODE_UNSPECIFIED",
        state: "REFRESH_CANCELLATION_STATE_UNSPECIFIED",
    };
    const schemaRefreshDataSourceObjectExecutionStatus:
        GoogleAppsScript.Sheets.Schema.RefreshDataSourceObjectExecutionStatus = {
            dataExecutionStatus: {},
            reference: {},
        };
    const schemaRefreshDataSourceRequest: GoogleAppsScript.Sheets.Schema.RefreshDataSourceRequest = {
        dataSourceId: "value",
        force: true,
        isAll: true,
        references: {},
    };
    const schemaRefreshDataSourceResponse: GoogleAppsScript.Sheets.Schema.RefreshDataSourceResponse = {
        statuses: [{}],
    };
    const schemaRepeatCellRequest: GoogleAppsScript.Sheets.Schema.RepeatCellRequest = {
        cell: {},
        fields: "value",
        range: {},
    };
    const schemaRequest: GoogleAppsScript.Sheets.Schema.Request = {
        addBanding: {},
        addChart: {},
        addCommentReply: {},
        addConditionalFormatRule: {},
        addDataSource: {},
        addDimensionGroup: {},
        addFilterView: {},
        addNamedRange: {},
        addProtectedRange: {},
        addSheet: {},
        addSlicer: {},
        addTable: {},
        appendCells: {},
        appendDimension: {},
        autoFill: {},
        autoResizeDimensions: {},
        cancelDataSourceRefresh: {},
        clearBasicFilter: {},
        copyPaste: {},
        createDeveloperMetadata: {},
        cutPaste: {},
        deleteBanding: {},
        deleteComment: {},
        deleteCommentReply: {},
        deleteConditionalFormatRule: {},
        deleteDataSource: {},
        deleteDeveloperMetadata: {},
        deleteDimension: {},
        deleteDimensionGroup: {},
        deleteDuplicates: {},
        deleteEmbeddedObject: {},
        deleteFilterView: {},
        deleteNamedRange: {},
        deleteProtectedRange: {},
        deleteRange: {},
        deleteSheet: {},
        deleteTable: {},
        duplicateFilterView: {},
        duplicateSheet: {},
        findReplace: {},
        insertComment: {},
        insertDimension: {},
        insertRange: {},
        mergeCells: {},
        moveDimension: {},
        pasteData: {},
        randomizeRange: {},
        refreshDataSource: {},
        repeatCell: {},
        setBasicFilter: {},
        setDataValidation: {},
        sortRange: {},
        textToColumns: {},
        trimWhitespace: {},
        unmergeCells: {},
        updateBanding: {},
        updateBorders: {},
        updateCells: {},
        updateChartSpec: {},
        updateCommentPost: {},
        updateConditionalFormatRule: {},
        updateDataSource: {},
        updateDeveloperMetadata: {},
        updateDimensionGroup: {},
        updateDimensionProperties: {},
        updateEmbeddedObjectBorder: {},
        updateEmbeddedObjectPosition: {},
        updateFilterView: {},
        updateNamedRange: {},
        updateProtectedRange: {},
        updateSheetProperties: {},
        updateSlicerSpec: {},
        updateSpreadsheetProperties: {},
        updateTable: {},
    };
    const schemaResponse: GoogleAppsScript.Sheets.Schema.Response = {
        addBanding: {},
        addChart: {},
        addCommentReply: {},
        addDataSource: {},
        addDimensionGroup: {},
        addFilterView: {},
        addNamedRange: {},
        addProtectedRange: {},
        addSheet: {},
        addSlicer: {},
        addTable: {},
        cancelDataSourceRefresh: {},
        createDeveloperMetadata: {},
        deleteConditionalFormatRule: {},
        deleteDeveloperMetadata: {},
        deleteDimensionGroup: {},
        deleteDuplicates: {},
        duplicateFilterView: {},
        duplicateSheet: {},
        findReplace: {},
        insertComment: {},
        refreshDataSource: {},
        trimWhitespace: {},
        updateConditionalFormatRule: {},
        updateDataSource: {},
        updateDeveloperMetadata: {},
        updateEmbeddedObjectPosition: {},
    };
    const schemaRichLinkProperties: GoogleAppsScript.Sheets.Schema.RichLinkProperties = {
        mimeType: "value",
        uri: "value",
    };
    const schemaRowData: GoogleAppsScript.Sheets.Schema.RowData = { values: [{}] };
    const schemaScorecardChartSpec: GoogleAppsScript.Sheets.Schema.ScorecardChartSpec = {
        aggregateType: "CHART_AGGREGATE_TYPE_UNSPECIFIED",
        baselineValueData: {},
        baselineValueFormat: {},
        customFormatOptions: {},
        keyValueData: {},
        keyValueFormat: {},
        numberFormatSource: "CHART_NUMBER_FORMAT_SOURCE_UNDEFINED",
        scaleFactor: 1,
    };
    const schemaSearchDeveloperMetadataRequest: GoogleAppsScript.Sheets.Schema.SearchDeveloperMetadataRequest = {
        dataFilters: [{}],
    };
    const schemaSearchDeveloperMetadataResponse: GoogleAppsScript.Sheets.Schema.SearchDeveloperMetadataResponse = {
        matchedDeveloperMetadata: [{}],
    };
    const schemaSetBasicFilterRequest: GoogleAppsScript.Sheets.Schema.SetBasicFilterRequest = { filter: {} };
    const schemaSetDataValidationRequest: GoogleAppsScript.Sheets.Schema.SetDataValidationRequest = {
        filteredRowsIncluded: true,
        range: {},
        rule: {},
    };
    const schemaSheet: GoogleAppsScript.Sheets.Schema.Sheet = {
        bandedRanges: [{}],
        basicFilter: {},
        charts: [{}],
        columnGroups: [{}],
        commentAnchors: [{}],
        conditionalFormats: [{}],
        data: [{}],
        developerMetadata: [{}],
        filterViews: [{}],
        merges: [{}],
        properties: {},
        protectedRanges: [{}],
        rowGroups: [{}],
        slicers: [{}],
        tables: [{}],
    };
    const schemaSheetProperties: GoogleAppsScript.Sheets.Schema.SheetProperties = {
        dataSourceSheetProperties: {},
        gridProperties: {},
        hidden: true,
        index: 1,
        rightToLeft: true,
        sheetId: 1,
        sheetType: "SHEET_TYPE_UNSPECIFIED",
        tabColor: {},
        tabColorStyle: {},
        title: "value",
    };
    const schemaSlicer: GoogleAppsScript.Sheets.Schema.Slicer = { position: {}, slicerId: 1, spec: {} };
    const schemaSlicerSpec: GoogleAppsScript.Sheets.Schema.SlicerSpec = {
        applyToPivotTables: true,
        backgroundColor: {},
        backgroundColorStyle: {},
        columnIndex: 1,
        dataRange: {},
        filterCriteria: {},
        horizontalAlignment: "HORIZONTAL_ALIGN_UNSPECIFIED",
        textFormat: {},
        title: "value",
    };
    const schemaSortRangeRequest: GoogleAppsScript.Sheets.Schema.SortRangeRequest = { range: {}, sortSpecs: [{}] };
    const schemaSortSpec: GoogleAppsScript.Sheets.Schema.SortSpec = {
        backgroundColor: {},
        backgroundColorStyle: {},
        dataSourceColumnReference: {},
        dimensionIndex: 1,
        foregroundColor: {},
        foregroundColorStyle: {},
        sortOrder: "SORT_ORDER_UNSPECIFIED",
    };
    const schemaSourceAndDestination: GoogleAppsScript.Sheets.Schema.SourceAndDestination = {
        dimension: "DIMENSION_UNSPECIFIED",
        fillLength: 1,
        source: {},
    };
    const schemaSpreadsheet: GoogleAppsScript.Sheets.Schema.Spreadsheet = {
        comments: [{}],
        commentsViewMode: "COMMENTS_VIEW_MODE_UNSPECIFIED",
        dataSources: [{}],
        dataSourceSchedules: [{}],
        developerMetadata: [{}],
        namedRanges: [{}],
        properties: {},
        sheets: [{}],
        spreadsheetId: "value",
        spreadsheetUrl: "value",
    };
    const schemaSpreadsheetProperties: GoogleAppsScript.Sheets.Schema.SpreadsheetProperties = {
        autoRecalc: "RECALCULATION_INTERVAL_UNSPECIFIED",
        defaultFormat: {},
        importFunctionsExternalUrlAccessAllowed: true,
        iterativeCalculationSettings: {},
        locale: "value",
        spreadsheetTheme: {},
        timeZone: "value",
        title: "value",
    };
    const schemaSpreadsheetTheme: GoogleAppsScript.Sheets.Schema.SpreadsheetTheme = {
        primaryFontFamily: "value",
        themeColors: [{}],
    };
    const schemaTable: GoogleAppsScript.Sheets.Schema.Table = {
        columnProperties: [{}],
        name: "value",
        range: {},
        rowsProperties: {},
        tableId: "value",
    };
    const schemaTableColumnDataValidationRule: GoogleAppsScript.Sheets.Schema.TableColumnDataValidationRule = {
        condition: {},
    };
    const schemaTableColumnProperties: GoogleAppsScript.Sheets.Schema.TableColumnProperties = {
        columnIndex: 1,
        columnName: "value",
        columnType: "COLUMN_TYPE_UNSPECIFIED",
        dataValidationRule: {},
    };
    const schemaTableRowsProperties: GoogleAppsScript.Sheets.Schema.TableRowsProperties = {
        firstBandColorStyle: {},
        footerColorStyle: {},
        headerColorStyle: {},
        secondBandColorStyle: {},
    };
    const schemaTextFormat: GoogleAppsScript.Sheets.Schema.TextFormat = {
        bold: true,
        fontFamily: "value",
        fontSize: 1,
        foregroundColor: {},
        foregroundColorStyle: {},
        italic: true,
        link: {},
        strikethrough: true,
        underline: true,
    };
    const schemaTextFormatRun: GoogleAppsScript.Sheets.Schema.TextFormatRun = { format: {}, startIndex: 1 };
    const schemaTextPosition: GoogleAppsScript.Sheets.Schema.TextPosition = {
        horizontalAlignment: "HORIZONTAL_ALIGN_UNSPECIFIED",
    };
    const schemaTextRotation: GoogleAppsScript.Sheets.Schema.TextRotation = { angle: 1, vertical: true };
    const schemaTextToColumnsRequest: GoogleAppsScript.Sheets.Schema.TextToColumnsRequest = {
        delimiter: "value",
        delimiterType: "DELIMITER_TYPE_UNSPECIFIED",
        source: {},
    };
    const schemaThemeColorPair: GoogleAppsScript.Sheets.Schema.ThemeColorPair = {
        color: {},
        colorType: "THEME_COLOR_TYPE_UNSPECIFIED",
    };
    const schemaTimeOfDay: GoogleAppsScript.Sheets.Schema.TimeOfDay = { hours: 1, minutes: 1, nanos: 1, seconds: 1 };
    const schemaTreemapChartColorScale: GoogleAppsScript.Sheets.Schema.TreemapChartColorScale = {
        maxValueColor: {},
        maxValueColorStyle: {},
        midValueColor: {},
        midValueColorStyle: {},
        minValueColor: {},
        minValueColorStyle: {},
        noDataColor: {},
        noDataColorStyle: {},
    };
    const schemaTreemapChartSpec: GoogleAppsScript.Sheets.Schema.TreemapChartSpec = {
        colorData: {},
        colorScale: {},
        headerColor: {},
        headerColorStyle: {},
        hideTooltips: true,
        hintedLevels: 1,
        labels: {},
        levels: 1,
        maxValue: 1,
        minValue: 1,
        parentLabels: {},
        sizeData: {},
        textFormat: {},
    };
    const schemaTrimWhitespaceRequest: GoogleAppsScript.Sheets.Schema.TrimWhitespaceRequest = { range: {} };
    const schemaTrimWhitespaceResponse: GoogleAppsScript.Sheets.Schema.TrimWhitespaceResponse = {
        cellsChangedCount: 1,
    };
    const schemaUnmergeCellsRequest: GoogleAppsScript.Sheets.Schema.UnmergeCellsRequest = { range: {} };
    const schemaUpdateBandingRequest: GoogleAppsScript.Sheets.Schema.UpdateBandingRequest = {
        bandedRange: {},
        fields: "value",
    };
    const schemaUpdateBordersRequest: GoogleAppsScript.Sheets.Schema.UpdateBordersRequest = {
        bottom: {},
        innerHorizontal: {},
        innerVertical: {},
        left: {},
        range: {},
        right: {},
        top: {},
    };
    const schemaUpdateCellsRequest: GoogleAppsScript.Sheets.Schema.UpdateCellsRequest = {
        fields: "value",
        range: {},
        rows: [{}],
        start: {},
    };
    const schemaUpdateChartSpecRequest: GoogleAppsScript.Sheets.Schema.UpdateChartSpecRequest = {
        chartId: 1,
        spec: {},
    };
    const schemaUpdateCommentPostRequest: GoogleAppsScript.Sheets.Schema.UpdateCommentPostRequest = {
        commentId: "value",
        content: "value",
        postId: "value",
    };
    const schemaUpdateConditionalFormatRuleRequest: GoogleAppsScript.Sheets.Schema.UpdateConditionalFormatRuleRequest =
        { index: 1, newIndex: 1, rule: {}, sheetId: 1 };
    const schemaUpdateConditionalFormatRuleResponse:
        GoogleAppsScript.Sheets.Schema.UpdateConditionalFormatRuleResponse = {
            newIndex: 1,
            newRule: {},
            oldIndex: 1,
            oldRule: {},
        };
    const schemaUpdateDataSourceRequest: GoogleAppsScript.Sheets.Schema.UpdateDataSourceRequest = {
        dataSource: {},
        fields: "value",
    };
    const schemaUpdateDataSourceResponse: GoogleAppsScript.Sheets.Schema.UpdateDataSourceResponse = {
        dataExecutionStatus: {},
        dataSource: {},
    };
    const schemaUpdateDeveloperMetadataRequest: GoogleAppsScript.Sheets.Schema.UpdateDeveloperMetadataRequest = {
        dataFilters: [{}],
        developerMetadata: {},
        fields: "value",
    };
    const schemaUpdateDeveloperMetadataResponse: GoogleAppsScript.Sheets.Schema.UpdateDeveloperMetadataResponse = {
        developerMetadata: [{}],
    };
    const schemaUpdateDimensionGroupRequest: GoogleAppsScript.Sheets.Schema.UpdateDimensionGroupRequest = {
        dimensionGroup: {},
        fields: "value",
    };
    const schemaUpdateDimensionPropertiesRequest: GoogleAppsScript.Sheets.Schema.UpdateDimensionPropertiesRequest = {
        dataSourceSheetRange: {},
        fields: "value",
        properties: {},
        range: {},
    };
    const schemaUpdateEmbeddedObjectBorderRequest: GoogleAppsScript.Sheets.Schema.UpdateEmbeddedObjectBorderRequest = {
        border: {},
        fields: "value",
        objectId: 1,
    };
    const schemaUpdateEmbeddedObjectPositionRequest:
        GoogleAppsScript.Sheets.Schema.UpdateEmbeddedObjectPositionRequest = {
            fields: "value",
            newPosition: {},
            objectId: 1,
        };
    const schemaUpdateEmbeddedObjectPositionResponse:
        GoogleAppsScript.Sheets.Schema.UpdateEmbeddedObjectPositionResponse = { position: {} };
    const schemaUpdateFilterViewRequest: GoogleAppsScript.Sheets.Schema.UpdateFilterViewRequest = {
        fields: "value",
        filter: {},
    };
    const schemaUpdateNamedRangeRequest: GoogleAppsScript.Sheets.Schema.UpdateNamedRangeRequest = {
        fields: "value",
        namedRange: {},
    };
    const schemaUpdateProtectedRangeRequest: GoogleAppsScript.Sheets.Schema.UpdateProtectedRangeRequest = {
        fields: "value",
        protectedRange: {},
    };
    const schemaUpdateSheetPropertiesRequest: GoogleAppsScript.Sheets.Schema.UpdateSheetPropertiesRequest = {
        fields: "value",
        properties: {},
    };
    const schemaUpdateSlicerSpecRequest: GoogleAppsScript.Sheets.Schema.UpdateSlicerSpecRequest = {
        fields: "value",
        slicerId: 1,
        spec: {},
    };
    const schemaUpdateSpreadsheetPropertiesRequest: GoogleAppsScript.Sheets.Schema.UpdateSpreadsheetPropertiesRequest =
        { fields: "value", properties: {} };
    const schemaUpdateTableRequest: GoogleAppsScript.Sheets.Schema.UpdateTableRequest = { fields: "value", table: {} };
    const schemaUpdateValuesByDataFilterResponse: GoogleAppsScript.Sheets.Schema.UpdateValuesByDataFilterResponse = {
        dataFilter: {},
        updatedCells: 1,
        updatedColumns: 1,
        updatedData: {},
        updatedRange: "value",
        updatedRows: 1,
    };
    const schemaUpdateValuesResponse: GoogleAppsScript.Sheets.Schema.UpdateValuesResponse = {
        spreadsheetId: "value",
        updatedCells: 1,
        updatedColumns: 1,
        updatedData: {},
        updatedRange: "value",
        updatedRows: 1,
    };
    const schemaValueRange: GoogleAppsScript.Sheets.Schema.ValueRange = {
        majorDimension: "DIMENSION_UNSPECIFIED",
        range: "value",
        values: [[null]],
    };
    const schemaWaterfallChartColumnStyle: GoogleAppsScript.Sheets.Schema.WaterfallChartColumnStyle = {
        color: {},
        colorStyle: {},
        label: "value",
    };
    const schemaWaterfallChartCustomSubtotal: GoogleAppsScript.Sheets.Schema.WaterfallChartCustomSubtotal = {
        dataIsSubtotal: true,
        label: "value",
        subtotalIndex: 1,
    };
    const schemaWaterfallChartDomain: GoogleAppsScript.Sheets.Schema.WaterfallChartDomain = {
        data: {},
        reversed: true,
    };
    const schemaWaterfallChartSeries: GoogleAppsScript.Sheets.Schema.WaterfallChartSeries = {
        customSubtotals: [{}],
        data: {},
        dataLabel: {},
        hideTrailingSubtotal: true,
        negativeColumnsStyle: {},
        positiveColumnsStyle: {},
        subtotalColumnsStyle: {},
    };
    const schemaWaterfallChartSpec: GoogleAppsScript.Sheets.Schema.WaterfallChartSpec = {
        connectorLineStyle: {},
        domain: {},
        firstValueIsTotal: true,
        hideConnectorLines: true,
        series: [{}],
        stackedType: "WATERFALL_STACKED_TYPE_UNSPECIFIED",
        totalDataLabel: {},
    };

    // $ExpectType Spreadsheet
    const createdSpreadsheet = spreadsheets.create(schemaSpreadsheet);
    // $ExpectType Spreadsheet
    const spreadsheet1 = spreadsheets.get("spreadsheet_id");
    // $ExpectType Spreadsheet
    const spreadsheet2 = spreadsheets.get("spreadsheet_id", {
        commentsViewMode: "COMMENTS_VIEW_MODE_INCLUDED",
        excludeTablesInBandedRanges: true,
        includeGridData: true,
        ranges: ["Sheet1!A1"],
    });
    // $ExpectType Spreadsheet
    const spreadsheetByDataFilter = spreadsheets.getByDataFilter(
        schemaGetSpreadsheetByDataFilterRequest,
        "spreadsheet_id",
    );
    // $ExpectType BatchUpdateSpreadsheetResponse
    const batchUpdateSpreadsheet = spreadsheets.batchUpdate(schemaBatchUpdateSpreadsheetRequest, "spreadsheet_id");

    // $ExpectType DeveloperMetadataCollection
    const developerMetadata = spreadsheets.DeveloperMetadata;
    // $ExpectType DeveloperMetadata
    const developerMetadataEntry = developerMetadata.get("spreadsheet_id", 1);
    // $ExpectType SearchDeveloperMetadataResponse
    const developerMetadataSearch = developerMetadata.search(schemaSearchDeveloperMetadataRequest, "spreadsheet_id");

    // $ExpectType SheetsCollection
    const sheetsCollection = spreadsheets.Sheets;
    // $ExpectType SheetProperties
    const copiedSheet = sheetsCollection.copyTo(schemaCopySheetToAnotherSpreadsheetRequest, "spreadsheet_id", 1);

    // $ExpectType ValuesCollection
    const values = spreadsheets.Values;
    // $ExpectType AppendValuesResponse
    const appendValues = values.append(schemaValueRange, "spreadsheet_id", "Sheet1!A1");
    // $ExpectType AppendValuesResponse
    const appendValuesWithOptions = values.append(schemaValueRange, "spreadsheet_id", "Sheet1!A1", {
        includeValuesInResponse: true,
        insertDataOption: "INSERT_ROWS",
        responseDateTimeRenderOption: "SERIAL_NUMBER",
        responseValueRenderOption: "FORMULA",
        valueInputOption: "RAW",
    });
    // $ExpectType BatchClearValuesResponse
    const batchClearValues = values.batchClear(schemaBatchClearValuesRequest, "spreadsheet_id");
    // $ExpectType BatchClearValuesByDataFilterResponse
    const batchClearValuesByDataFilter = values.batchClearByDataFilter(
        schemaBatchClearValuesByDataFilterRequest,
        "spreadsheet_id",
    );
    // $ExpectType BatchGetValuesResponse
    const batchGetValues = values.batchGet("spreadsheet_id");
    // $ExpectType BatchGetValuesResponse
    const batchGetValuesWithOptions = values.batchGet("spreadsheet_id", {
        dateTimeRenderOption: "SERIAL_NUMBER",
        majorDimension: "ROWS",
        ranges: ["Sheet1!A1"],
        valueRenderOption: "UNFORMATTED_VALUE",
    });
    // $ExpectType BatchGetValuesByDataFilterResponse
    const batchGetValuesByDataFilter = values.batchGetByDataFilter(
        schemaBatchGetValuesByDataFilterRequest,
        "spreadsheet_id",
    );
    // $ExpectType BatchUpdateValuesResponse
    const batchUpdateValues = values.batchUpdate(schemaBatchUpdateValuesRequest, "spreadsheet_id");
    // $ExpectType BatchUpdateValuesByDataFilterResponse
    const batchUpdateValuesByDataFilter = values.batchUpdateByDataFilter(
        schemaBatchUpdateValuesByDataFilterRequest,
        "spreadsheet_id",
    );
    // $ExpectType ClearValuesResponse
    const clearValues = values.clear(schemaClearValuesRequest, "spreadsheet_id", "Sheet1!A1");
    // $ExpectType ValueRange
    const values1 = values.get("spreadsheet_id", "Sheet1!A1");
    // $ExpectType ValueRange
    const values2 = values.get("spreadsheet_id", "Sheet1!A1", {
        dateTimeRenderOption: "SERIAL_NUMBER",
        majorDimension: "COLUMNS",
        valueRenderOption: "FORMULA",
    });
    // $ExpectType UpdateValuesResponse
    const updateValues = values.update(schemaValueRange, "spreadsheet_id", "Sheet1!A1");
    // $ExpectType UpdateValuesResponse
    const updateValuesWithOptions = values.update(schemaValueRange, "spreadsheet_id", "Sheet1!A1", {
        includeValuesInResponse: true,
        responseDateTimeRenderOption: "FORMATTED_STRING",
        responseValueRenderOption: "FORMATTED_VALUE",
        valueInputOption: "USER_ENTERED",
    });

    // $ExpectType AddBandingRequest
    const newAddBandingRequest = Sheets.newAddBandingRequest();
    // $ExpectType AddChartRequest
    const newAddChartRequest = Sheets.newAddChartRequest();
    // $ExpectType AddCommentReplyRequest
    const newAddCommentReplyRequest = Sheets.newAddCommentReplyRequest();
    // $ExpectType AddConditionalFormatRuleRequest
    const newAddConditionalFormatRuleRequest = Sheets.newAddConditionalFormatRuleRequest();
    // $ExpectType AddDataSourceRequest
    const newAddDataSourceRequest = Sheets.newAddDataSourceRequest();
    // $ExpectType AddDimensionGroupRequest
    const newAddDimensionGroupRequest = Sheets.newAddDimensionGroupRequest();
    // $ExpectType AddFilterViewRequest
    const newAddFilterViewRequest = Sheets.newAddFilterViewRequest();
    // $ExpectType AddNamedRangeRequest
    const newAddNamedRangeRequest = Sheets.newAddNamedRangeRequest();
    // $ExpectType AddProtectedRangeRequest
    const newAddProtectedRangeRequest = Sheets.newAddProtectedRangeRequest();
    // $ExpectType AddSheetRequest
    const newAddSheetRequest = Sheets.newAddSheetRequest();
    // $ExpectType AddSlicerRequest
    const newAddSlicerRequest = Sheets.newAddSlicerRequest();
    // $ExpectType AddTableRequest
    const newAddTableRequest = Sheets.newAddTableRequest();
    // $ExpectType AppendCellsRequest
    const newAppendCellsRequest = Sheets.newAppendCellsRequest();
    // $ExpectType AppendDimensionRequest
    const newAppendDimensionRequest = Sheets.newAppendDimensionRequest();
    // $ExpectType AutoFillRequest
    const newAutoFillRequest = Sheets.newAutoFillRequest();
    // $ExpectType AutoResizeDimensionsRequest
    const newAutoResizeDimensionsRequest = Sheets.newAutoResizeDimensionsRequest();
    // $ExpectType BandedRange
    const newBandedRange = Sheets.newBandedRange();
    // $ExpectType BandingProperties
    const newBandingProperties = Sheets.newBandingProperties();
    // $ExpectType BaselineValueFormat
    const newBaselineValueFormat = Sheets.newBaselineValueFormat();
    // $ExpectType BasicChartAxis
    const newBasicChartAxis = Sheets.newBasicChartAxis();
    // $ExpectType BasicChartDomain
    const newBasicChartDomain = Sheets.newBasicChartDomain();
    // $ExpectType BasicChartSeries
    const newBasicChartSeries = Sheets.newBasicChartSeries();
    // $ExpectType BasicChartSpec
    const newBasicChartSpec = Sheets.newBasicChartSpec();
    // $ExpectType BasicFilter
    const newBasicFilter = Sheets.newBasicFilter();
    // $ExpectType BasicSeriesDataPointStyleOverride
    const newBasicSeriesDataPointStyleOverride = Sheets.newBasicSeriesDataPointStyleOverride();
    // $ExpectType BatchClearValuesByDataFilterRequest
    const newBatchClearValuesByDataFilterRequest = Sheets.newBatchClearValuesByDataFilterRequest();
    // $ExpectType BatchClearValuesRequest
    const newBatchClearValuesRequest = Sheets.newBatchClearValuesRequest();
    // $ExpectType BatchGetValuesByDataFilterRequest
    const newBatchGetValuesByDataFilterRequest = Sheets.newBatchGetValuesByDataFilterRequest();
    // $ExpectType BatchUpdateSpreadsheetRequest
    const newBatchUpdateSpreadsheetRequest = Sheets.newBatchUpdateSpreadsheetRequest();
    // $ExpectType BatchUpdateValuesByDataFilterRequest
    const newBatchUpdateValuesByDataFilterRequest = Sheets.newBatchUpdateValuesByDataFilterRequest();
    // $ExpectType BatchUpdateValuesRequest
    const newBatchUpdateValuesRequest = Sheets.newBatchUpdateValuesRequest();
    // $ExpectType BigQueryDataSourceSpec
    const newBigQueryDataSourceSpec = Sheets.newBigQueryDataSourceSpec();
    // $ExpectType BigQueryQuerySpec
    const newBigQueryQuerySpec = Sheets.newBigQueryQuerySpec();
    // $ExpectType BigQueryTableSpec
    const newBigQueryTableSpec = Sheets.newBigQueryTableSpec();
    // $ExpectType BooleanCondition
    const newBooleanCondition = Sheets.newBooleanCondition();
    // $ExpectType BooleanRule
    const newBooleanRule = Sheets.newBooleanRule();
    // $ExpectType Border
    const newBorder = Sheets.newBorder();
    // $ExpectType Borders
    const newBorders = Sheets.newBorders();
    // $ExpectType BubbleChartSpec
    const newBubbleChartSpec = Sheets.newBubbleChartSpec();
    // $ExpectType CancelDataSourceRefreshRequest
    const newCancelDataSourceRefreshRequest = Sheets.newCancelDataSourceRefreshRequest();
    // $ExpectType CandlestickChartSpec
    const newCandlestickChartSpec = Sheets.newCandlestickChartSpec();
    // $ExpectType CandlestickData
    const newCandlestickData = Sheets.newCandlestickData();
    // $ExpectType CandlestickDomain
    const newCandlestickDomain = Sheets.newCandlestickDomain();
    // $ExpectType CandlestickSeries
    const newCandlestickSeries = Sheets.newCandlestickSeries();
    // $ExpectType CellData
    const newCellData = Sheets.newCellData();
    // $ExpectType CellFormat
    const newCellFormat = Sheets.newCellFormat();
    // $ExpectType ChartAxisViewWindowOptions
    const newChartAxisViewWindowOptions = Sheets.newChartAxisViewWindowOptions();
    // $ExpectType ChartCustomNumberFormatOptions
    const newChartCustomNumberFormatOptions = Sheets.newChartCustomNumberFormatOptions();
    // $ExpectType ChartData
    const newChartData = Sheets.newChartData();
    // $ExpectType ChartDateTimeRule
    const newChartDateTimeRule = Sheets.newChartDateTimeRule();
    // $ExpectType ChartGroupRule
    const newChartGroupRule = Sheets.newChartGroupRule();
    // $ExpectType ChartHistogramRule
    const newChartHistogramRule = Sheets.newChartHistogramRule();
    // $ExpectType ChartSourceRange
    const newChartSourceRange = Sheets.newChartSourceRange();
    // $ExpectType ChartSpec
    const newChartSpec = Sheets.newChartSpec();
    // $ExpectType Chip
    const newChip = Sheets.newChip();
    // $ExpectType ChipRun
    const newChipRun = Sheets.newChipRun();
    // $ExpectType ClearBasicFilterRequest
    const newClearBasicFilterRequest = Sheets.newClearBasicFilterRequest();
    // $ExpectType ClearValuesRequest
    const newClearValuesRequest = Sheets.newClearValuesRequest();
    // $ExpectType Color
    const newColor = Sheets.newColor();
    // $ExpectType ColorStyle
    const newColorStyle = Sheets.newColorStyle();
    // $ExpectType CommentAnchor
    const newCommentAnchor = Sheets.newCommentAnchor();
    // $ExpectType CommentThread
    const newCommentThread = Sheets.newCommentThread();
    // $ExpectType ConditionValue
    const newConditionValue = Sheets.newConditionValue();
    // $ExpectType ConditionalFormatRule
    const newConditionalFormatRule = Sheets.newConditionalFormatRule();
    // $ExpectType CopyPasteRequest
    const newCopyPasteRequest = Sheets.newCopyPasteRequest();
    // $ExpectType CopySheetToAnotherSpreadsheetRequest
    const newCopySheetToAnotherSpreadsheetRequest = Sheets.newCopySheetToAnotherSpreadsheetRequest();
    // $ExpectType CreateDeveloperMetadataRequest
    const newCreateDeveloperMetadataRequest = Sheets.newCreateDeveloperMetadataRequest();
    // $ExpectType CutPasteRequest
    const newCutPasteRequest = Sheets.newCutPasteRequest();
    // $ExpectType DataExecutionStatus
    const newDataExecutionStatus = Sheets.newDataExecutionStatus();
    // $ExpectType DataFilter
    const newDataFilter = Sheets.newDataFilter();
    // $ExpectType DataFilterValueRange
    const newDataFilterValueRange = Sheets.newDataFilterValueRange();
    // $ExpectType DataLabel
    const newDataLabel = Sheets.newDataLabel();
    // $ExpectType DataSource
    const newDataSource = Sheets.newDataSource();
    // $ExpectType DataSourceChartProperties
    const newDataSourceChartProperties = Sheets.newDataSourceChartProperties();
    // $ExpectType DataSourceColumn
    const newDataSourceColumn = Sheets.newDataSourceColumn();
    // $ExpectType DataSourceColumnReference
    const newDataSourceColumnReference = Sheets.newDataSourceColumnReference();
    // $ExpectType DataSourceFormula
    const newDataSourceFormula = Sheets.newDataSourceFormula();
    // $ExpectType DataSourceObjectReference
    const newDataSourceObjectReference = Sheets.newDataSourceObjectReference();
    // $ExpectType DataSourceObjectReferences
    const newDataSourceObjectReferences = Sheets.newDataSourceObjectReferences();
    // $ExpectType DataSourceParameter
    const newDataSourceParameter = Sheets.newDataSourceParameter();
    // $ExpectType DataSourceRefreshDailySchedule
    const newDataSourceRefreshDailySchedule = Sheets.newDataSourceRefreshDailySchedule();
    // $ExpectType DataSourceRefreshMonthlySchedule
    const newDataSourceRefreshMonthlySchedule = Sheets.newDataSourceRefreshMonthlySchedule();
    // $ExpectType DataSourceRefreshSchedule
    const newDataSourceRefreshSchedule = Sheets.newDataSourceRefreshSchedule();
    // $ExpectType DataSourceRefreshWeeklySchedule
    const newDataSourceRefreshWeeklySchedule = Sheets.newDataSourceRefreshWeeklySchedule();
    // $ExpectType DataSourceSheetDimensionRange
    const newDataSourceSheetDimensionRange = Sheets.newDataSourceSheetDimensionRange();
    // $ExpectType DataSourceSheetProperties
    const newDataSourceSheetProperties = Sheets.newDataSourceSheetProperties();
    // $ExpectType DataSourceSpec
    const newDataSourceSpec = Sheets.newDataSourceSpec();
    // $ExpectType DataSourceTable
    const newDataSourceTable = Sheets.newDataSourceTable();
    // $ExpectType DataValidationRule
    const newDataValidationRule = Sheets.newDataValidationRule();
    // $ExpectType DateTimeRule
    const newDateTimeRule = Sheets.newDateTimeRule();
    // $ExpectType DeleteBandingRequest
    const newDeleteBandingRequest = Sheets.newDeleteBandingRequest();
    // $ExpectType DeleteCommentReplyRequest
    const newDeleteCommentReplyRequest = Sheets.newDeleteCommentReplyRequest();
    // $ExpectType DeleteCommentRequest
    const newDeleteCommentRequest = Sheets.newDeleteCommentRequest();
    // $ExpectType DeleteConditionalFormatRuleRequest
    const newDeleteConditionalFormatRuleRequest = Sheets.newDeleteConditionalFormatRuleRequest();
    // $ExpectType DeleteDataSourceRequest
    const newDeleteDataSourceRequest = Sheets.newDeleteDataSourceRequest();
    // $ExpectType DeleteDeveloperMetadataRequest
    const newDeleteDeveloperMetadataRequest = Sheets.newDeleteDeveloperMetadataRequest();
    // $ExpectType DeleteDimensionGroupRequest
    const newDeleteDimensionGroupRequest = Sheets.newDeleteDimensionGroupRequest();
    // $ExpectType DeleteDimensionRequest
    const newDeleteDimensionRequest = Sheets.newDeleteDimensionRequest();
    // $ExpectType DeleteDuplicatesRequest
    const newDeleteDuplicatesRequest = Sheets.newDeleteDuplicatesRequest();
    // $ExpectType DeleteEmbeddedObjectRequest
    const newDeleteEmbeddedObjectRequest = Sheets.newDeleteEmbeddedObjectRequest();
    // $ExpectType DeleteFilterViewRequest
    const newDeleteFilterViewRequest = Sheets.newDeleteFilterViewRequest();
    // $ExpectType DeleteNamedRangeRequest
    const newDeleteNamedRangeRequest = Sheets.newDeleteNamedRangeRequest();
    // $ExpectType DeleteProtectedRangeRequest
    const newDeleteProtectedRangeRequest = Sheets.newDeleteProtectedRangeRequest();
    // $ExpectType DeleteRangeRequest
    const newDeleteRangeRequest = Sheets.newDeleteRangeRequest();
    // $ExpectType DeleteSheetRequest
    const newDeleteSheetRequest = Sheets.newDeleteSheetRequest();
    // $ExpectType DeleteTableRequest
    const newDeleteTableRequest = Sheets.newDeleteTableRequest();
    // $ExpectType DeveloperMetadata
    const newDeveloperMetadata = Sheets.newDeveloperMetadata();
    // $ExpectType DeveloperMetadataLocation
    const newDeveloperMetadataLocation = Sheets.newDeveloperMetadataLocation();
    // $ExpectType DeveloperMetadataLookup
    const newDeveloperMetadataLookup = Sheets.newDeveloperMetadataLookup();
    // $ExpectType DimensionGroup
    const newDimensionGroup = Sheets.newDimensionGroup();
    // $ExpectType DimensionProperties
    const newDimensionProperties = Sheets.newDimensionProperties();
    // $ExpectType DimensionRange
    const newDimensionRange = Sheets.newDimensionRange();
    // $ExpectType DuplicateFilterViewRequest
    const newDuplicateFilterViewRequest = Sheets.newDuplicateFilterViewRequest();
    // $ExpectType DuplicateSheetRequest
    const newDuplicateSheetRequest = Sheets.newDuplicateSheetRequest();
    // $ExpectType Editors
    const newEditors = Sheets.newEditors();
    // $ExpectType EmbeddedChart
    const newEmbeddedChart = Sheets.newEmbeddedChart();
    // $ExpectType EmbeddedObjectBorder
    const newEmbeddedObjectBorder = Sheets.newEmbeddedObjectBorder();
    // $ExpectType EmbeddedObjectPosition
    const newEmbeddedObjectPosition = Sheets.newEmbeddedObjectPosition();
    // $ExpectType ErrorValue
    const newErrorValue = Sheets.newErrorValue();
    // $ExpectType ExtendedValue
    const newExtendedValue = Sheets.newExtendedValue();
    // $ExpectType FilterCriteria
    const newFilterCriteria = Sheets.newFilterCriteria();
    // $ExpectType FilterSpec
    const newFilterSpec = Sheets.newFilterSpec();
    // $ExpectType FilterView
    const newFilterView = Sheets.newFilterView();
    // $ExpectType FindReplaceRequest
    const newFindReplaceRequest = Sheets.newFindReplaceRequest();
    // $ExpectType GetSpreadsheetByDataFilterRequest
    const newGetSpreadsheetByDataFilterRequest = Sheets.newGetSpreadsheetByDataFilterRequest();
    // $ExpectType GradientRule
    const newGradientRule = Sheets.newGradientRule();
    // $ExpectType GridCoordinate
    const newGridCoordinate = Sheets.newGridCoordinate();
    // $ExpectType GridData
    const newGridData = Sheets.newGridData();
    // $ExpectType GridProperties
    const newGridProperties = Sheets.newGridProperties();
    // $ExpectType GridRange
    const newGridRange = Sheets.newGridRange();
    // $ExpectType HistogramChartSpec
    const newHistogramChartSpec = Sheets.newHistogramChartSpec();
    // $ExpectType HistogramRule
    const newHistogramRule = Sheets.newHistogramRule();
    // $ExpectType HistogramSeries
    const newHistogramSeries = Sheets.newHistogramSeries();
    // $ExpectType InsertCommentRequest
    const newInsertCommentRequest = Sheets.newInsertCommentRequest();
    // $ExpectType InsertDimensionRequest
    const newInsertDimensionRequest = Sheets.newInsertDimensionRequest();
    // $ExpectType InsertRangeRequest
    const newInsertRangeRequest = Sheets.newInsertRangeRequest();
    // $ExpectType InterpolationPoint
    const newInterpolationPoint = Sheets.newInterpolationPoint();
    // $ExpectType Interval
    const newInterval = Sheets.newInterval();
    // $ExpectType IterativeCalculationSettings
    const newIterativeCalculationSettings = Sheets.newIterativeCalculationSettings();
    // $ExpectType KeyValueFormat
    const newKeyValueFormat = Sheets.newKeyValueFormat();
    // $ExpectType LineStyle
    const newLineStyle = Sheets.newLineStyle();
    // $ExpectType Link
    const newLink = Sheets.newLink();
    // $ExpectType LookerDataSourceSpec
    const newLookerDataSourceSpec = Sheets.newLookerDataSourceSpec();
    // $ExpectType ManualRule
    const newManualRule = Sheets.newManualRule();
    // $ExpectType ManualRuleGroup
    const newManualRuleGroup = Sheets.newManualRuleGroup();
    // $ExpectType MergeCellsRequest
    const newMergeCellsRequest = Sheets.newMergeCellsRequest();
    // $ExpectType MoveDimensionRequest
    const newMoveDimensionRequest = Sheets.newMoveDimensionRequest();
    // $ExpectType NamedRange
    const newNamedRange = Sheets.newNamedRange();
    // $ExpectType NumberFormat
    const newNumberFormat = Sheets.newNumberFormat();
    // $ExpectType OrgChartSpec
    const newOrgChartSpec = Sheets.newOrgChartSpec();
    // $ExpectType OverlayPosition
    const newOverlayPosition = Sheets.newOverlayPosition();
    // $ExpectType Padding
    const newPadding = Sheets.newPadding();
    // $ExpectType PasteDataRequest
    const newPasteDataRequest = Sheets.newPasteDataRequest();
    // $ExpectType PersonProperties
    const newPersonProperties = Sheets.newPersonProperties();
    // $ExpectType PieChartSpec
    const newPieChartSpec = Sheets.newPieChartSpec();
    // $ExpectType PivotFilterCriteria
    const newPivotFilterCriteria = Sheets.newPivotFilterCriteria();
    // $ExpectType PivotFilterSpec
    const newPivotFilterSpec = Sheets.newPivotFilterSpec();
    // $ExpectType PivotGroup
    const newPivotGroup = Sheets.newPivotGroup();
    // $ExpectType PivotGroupLimit
    const newPivotGroupLimit = Sheets.newPivotGroupLimit();
    // $ExpectType PivotGroupRule
    const newPivotGroupRule = Sheets.newPivotGroupRule();
    // $ExpectType PivotGroupSortValueBucket
    const newPivotGroupSortValueBucket = Sheets.newPivotGroupSortValueBucket();
    // $ExpectType PivotGroupValueMetadata
    const newPivotGroupValueMetadata = Sheets.newPivotGroupValueMetadata();
    // $ExpectType PivotTable
    const newPivotTable = Sheets.newPivotTable();
    // $ExpectType PivotValue
    const newPivotValue = Sheets.newPivotValue();
    // $ExpectType PointStyle
    const newPointStyle = Sheets.newPointStyle();
    // $ExpectType Post
    const newPost = Sheets.newPost();
    // $ExpectType PostAuthor
    const newPostAuthor = Sheets.newPostAuthor();
    // $ExpectType ProtectedRange
    const newProtectedRange = Sheets.newProtectedRange();
    // $ExpectType RandomizeRangeRequest
    const newRandomizeRangeRequest = Sheets.newRandomizeRangeRequest();
    // $ExpectType RefreshDataSourceRequest
    const newRefreshDataSourceRequest = Sheets.newRefreshDataSourceRequest();
    // $ExpectType RepeatCellRequest
    const newRepeatCellRequest = Sheets.newRepeatCellRequest();
    // $ExpectType Request
    const newRequest = Sheets.newRequest();
    // $ExpectType RichLinkProperties
    const newRichLinkProperties = Sheets.newRichLinkProperties();
    // $ExpectType RowData
    const newRowData = Sheets.newRowData();
    // $ExpectType ScorecardChartSpec
    const newScorecardChartSpec = Sheets.newScorecardChartSpec();
    // $ExpectType SearchDeveloperMetadataRequest
    const newSearchDeveloperMetadataRequest = Sheets.newSearchDeveloperMetadataRequest();
    // $ExpectType SetBasicFilterRequest
    const newSetBasicFilterRequest = Sheets.newSetBasicFilterRequest();
    // $ExpectType SetDataValidationRequest
    const newSetDataValidationRequest = Sheets.newSetDataValidationRequest();
    // $ExpectType Sheet
    const newSheet = Sheets.newSheet();
    // $ExpectType SheetProperties
    const newSheetProperties = Sheets.newSheetProperties();
    // $ExpectType Slicer
    const newSlicer = Sheets.newSlicer();
    // $ExpectType SlicerSpec
    const newSlicerSpec = Sheets.newSlicerSpec();
    // $ExpectType SortRangeRequest
    const newSortRangeRequest = Sheets.newSortRangeRequest();
    // $ExpectType SortSpec
    const newSortSpec = Sheets.newSortSpec();
    // $ExpectType SourceAndDestination
    const newSourceAndDestination = Sheets.newSourceAndDestination();
    // $ExpectType Spreadsheet
    const newSpreadsheet = Sheets.newSpreadsheet();
    // $ExpectType SpreadsheetProperties
    const newSpreadsheetProperties = Sheets.newSpreadsheetProperties();
    // $ExpectType SpreadsheetTheme
    const newSpreadsheetTheme = Sheets.newSpreadsheetTheme();
    // $ExpectType Table
    const newTable = Sheets.newTable();
    // $ExpectType TableColumnDataValidationRule
    const newTableColumnDataValidationRule = Sheets.newTableColumnDataValidationRule();
    // $ExpectType TableColumnProperties
    const newTableColumnProperties = Sheets.newTableColumnProperties();
    // $ExpectType TableRowsProperties
    const newTableRowsProperties = Sheets.newTableRowsProperties();
    // $ExpectType TextFormat
    const newTextFormat = Sheets.newTextFormat();
    // $ExpectType TextFormatRun
    const newTextFormatRun = Sheets.newTextFormatRun();
    // $ExpectType TextPosition
    const newTextPosition = Sheets.newTextPosition();
    // $ExpectType TextRotation
    const newTextRotation = Sheets.newTextRotation();
    // $ExpectType TextToColumnsRequest
    const newTextToColumnsRequest = Sheets.newTextToColumnsRequest();
    // $ExpectType ThemeColorPair
    const newThemeColorPair = Sheets.newThemeColorPair();
    // $ExpectType TimeOfDay
    const newTimeOfDay = Sheets.newTimeOfDay();
    // $ExpectType TreemapChartColorScale
    const newTreemapChartColorScale = Sheets.newTreemapChartColorScale();
    // $ExpectType TreemapChartSpec
    const newTreemapChartSpec = Sheets.newTreemapChartSpec();
    // $ExpectType TrimWhitespaceRequest
    const newTrimWhitespaceRequest = Sheets.newTrimWhitespaceRequest();
    // $ExpectType UnmergeCellsRequest
    const newUnmergeCellsRequest = Sheets.newUnmergeCellsRequest();
    // $ExpectType UpdateBandingRequest
    const newUpdateBandingRequest = Sheets.newUpdateBandingRequest();
    // $ExpectType UpdateBordersRequest
    const newUpdateBordersRequest = Sheets.newUpdateBordersRequest();
    // $ExpectType UpdateCellsRequest
    const newUpdateCellsRequest = Sheets.newUpdateCellsRequest();
    // $ExpectType UpdateChartSpecRequest
    const newUpdateChartSpecRequest = Sheets.newUpdateChartSpecRequest();
    // $ExpectType UpdateCommentPostRequest
    const newUpdateCommentPostRequest = Sheets.newUpdateCommentPostRequest();
    // $ExpectType UpdateConditionalFormatRuleRequest
    const newUpdateConditionalFormatRuleRequest = Sheets.newUpdateConditionalFormatRuleRequest();
    // $ExpectType UpdateDataSourceRequest
    const newUpdateDataSourceRequest = Sheets.newUpdateDataSourceRequest();
    // $ExpectType UpdateDeveloperMetadataRequest
    const newUpdateDeveloperMetadataRequest = Sheets.newUpdateDeveloperMetadataRequest();
    // $ExpectType UpdateDimensionGroupRequest
    const newUpdateDimensionGroupRequest = Sheets.newUpdateDimensionGroupRequest();
    // $ExpectType UpdateDimensionPropertiesRequest
    const newUpdateDimensionPropertiesRequest = Sheets.newUpdateDimensionPropertiesRequest();
    // $ExpectType UpdateEmbeddedObjectBorderRequest
    const newUpdateEmbeddedObjectBorderRequest = Sheets.newUpdateEmbeddedObjectBorderRequest();
    // $ExpectType UpdateEmbeddedObjectPositionRequest
    const newUpdateEmbeddedObjectPositionRequest = Sheets.newUpdateEmbeddedObjectPositionRequest();
    // $ExpectType UpdateFilterViewRequest
    const newUpdateFilterViewRequest = Sheets.newUpdateFilterViewRequest();
    // $ExpectType UpdateNamedRangeRequest
    const newUpdateNamedRangeRequest = Sheets.newUpdateNamedRangeRequest();
    // $ExpectType UpdateProtectedRangeRequest
    const newUpdateProtectedRangeRequest = Sheets.newUpdateProtectedRangeRequest();
    // $ExpectType UpdateSheetPropertiesRequest
    const newUpdateSheetPropertiesRequest = Sheets.newUpdateSheetPropertiesRequest();
    // $ExpectType UpdateSlicerSpecRequest
    const newUpdateSlicerSpecRequest = Sheets.newUpdateSlicerSpecRequest();
    // $ExpectType UpdateSpreadsheetPropertiesRequest
    const newUpdateSpreadsheetPropertiesRequest = Sheets.newUpdateSpreadsheetPropertiesRequest();
    // $ExpectType UpdateTableRequest
    const newUpdateTableRequest = Sheets.newUpdateTableRequest();
    // $ExpectType ValueRange
    const newValueRange = Sheets.newValueRange();
    // $ExpectType WaterfallChartColumnStyle
    const newWaterfallChartColumnStyle = Sheets.newWaterfallChartColumnStyle();
    // $ExpectType WaterfallChartCustomSubtotal
    const newWaterfallChartCustomSubtotal = Sheets.newWaterfallChartCustomSubtotal();
    // $ExpectType WaterfallChartDomain
    const newWaterfallChartDomain = Sheets.newWaterfallChartDomain();
    // $ExpectType WaterfallChartSeries
    const newWaterfallChartSeries = Sheets.newWaterfallChartSeries();
    // $ExpectType WaterfallChartSpec
    const newWaterfallChartSpec = Sheets.newWaterfallChartSpec();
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
    // $ExpectType ListAccountsResponse
    const list = accounts.list();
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
