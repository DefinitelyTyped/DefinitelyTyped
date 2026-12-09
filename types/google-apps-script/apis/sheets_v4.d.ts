declare namespace GoogleAppsScript {
    namespace Sheets {
        namespace Collection {
            namespace Spreadsheets {
                interface DeveloperMetadataCollection {
                    get(
                        spreadsheetId: string,
                        metadataId: number,
                    ): Sheets.Schema.DeveloperMetadata;
                    search(
                        $resource: Sheets.Schema.SearchDeveloperMetadataRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.SearchDeveloperMetadataResponse;
                }
                interface SheetsCollection {
                    copyTo(
                        $resource: Sheets.Schema.CopySheetToAnotherSpreadsheetRequest,
                        spreadsheetId: string,
                        sheetId: number,
                    ): Sheets.Schema.SheetProperties;
                }
                interface ValuesCollection {
                    append(
                        $resource: Sheets.Schema.ValueRange,
                        spreadsheetId: string,
                        range: string,
                        args?: {
                            includeValuesInResponse?: boolean | undefined;
                            insertDataOption?: "OVERWRITE" | "INSERT_ROWS" | undefined;
                            responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                            responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                            valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | undefined;
                        },
                    ): Sheets.Schema.AppendValuesResponse;
                    batchClear(
                        $resource: Sheets.Schema.BatchClearValuesRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.BatchClearValuesResponse;
                    batchClearByDataFilter(
                        $resource: Sheets.Schema.BatchClearValuesByDataFilterRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.BatchClearValuesByDataFilterResponse;
                    batchGet(
                        spreadsheetId: string,
                        args?: {
                            dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                            majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                            ranges?: Array<string> | undefined;
                            valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                        },
                    ): Sheets.Schema.BatchGetValuesResponse;
                    batchGetByDataFilter(
                        $resource: Sheets.Schema.BatchGetValuesByDataFilterRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.BatchGetValuesByDataFilterResponse;
                    batchUpdate(
                        $resource: Sheets.Schema.BatchUpdateValuesRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.BatchUpdateValuesResponse;
                    batchUpdateByDataFilter(
                        $resource: Sheets.Schema.BatchUpdateValuesByDataFilterRequest,
                        spreadsheetId: string,
                    ): Sheets.Schema.BatchUpdateValuesByDataFilterResponse;
                    clear(
                        $resource: Sheets.Schema.ClearValuesRequest,
                        spreadsheetId: string,
                        range: string,
                    ): Sheets.Schema.ClearValuesResponse;
                    get(
                        spreadsheetId: string,
                        range: string,
                        args?: {
                            dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                            majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                            valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                        },
                    ): Sheets.Schema.ValueRange;
                    update(
                        $resource: Sheets.Schema.ValueRange,
                        spreadsheetId: string,
                        range: string,
                        args?: {
                            includeValuesInResponse?: boolean | undefined;
                            responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                            responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                            valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | undefined;
                        },
                    ): Sheets.Schema.UpdateValuesResponse;
                }
            }
            interface SpreadsheetsCollection {
                DeveloperMetadata: Spreadsheets.DeveloperMetadataCollection;
                Sheets: Spreadsheets.SheetsCollection;
                Values: Spreadsheets.ValuesCollection;
                batchUpdate(
                    $resource: Sheets.Schema.BatchUpdateSpreadsheetRequest,
                    spreadsheetId: string,
                ): Sheets.Schema.BatchUpdateSpreadsheetResponse;
                create(
                    $resource: Sheets.Schema.Spreadsheet,
                ): Sheets.Schema.Spreadsheet;
                get(
                    spreadsheetId: string,
                    args?: {
                        commentsViewMode?:
                            | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                            | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                            | "COMMENTS_VIEW_MODE_OMITTED"
                            | "COMMENTS_VIEW_MODE_INCLUDED"
                            | undefined;
                        excludeTablesInBandedRanges?: boolean | undefined;
                        includeGridData?: boolean | undefined;
                        ranges?: Array<string> | undefined;
                    },
                ): Sheets.Schema.Spreadsheet;
                getByDataFilter(
                    $resource: Sheets.Schema.GetSpreadsheetByDataFilterRequest,
                    spreadsheetId: string,
                ): Sheets.Schema.Spreadsheet;
            }
        }
        namespace Schema {
            interface AddBandingRequest {
                bandedRange?: Sheets.Schema.BandedRange | undefined;
            }
            interface AddBandingResponse {
                bandedRange?: Sheets.Schema.BandedRange | undefined;
            }
            interface AddChartRequest {
                chart?: Sheets.Schema.EmbeddedChart | undefined;
            }
            interface AddChartResponse {
                chart?: Sheets.Schema.EmbeddedChart | undefined;
            }
            interface AddCommentReplyRequest {
                commentId?: string | undefined;
                post?: Sheets.Schema.Post | undefined;
            }
            interface AddCommentReplyResponse {
                post?: Sheets.Schema.Post | undefined;
            }
            interface AddConditionalFormatRuleRequest {
                index?: number | undefined;
                rule?: Sheets.Schema.ConditionalFormatRule | undefined;
            }
            interface AddDataSourceRequest {
                dataSource?: Sheets.Schema.DataSource | undefined;
            }
            interface AddDataSourceResponse {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSource?: Sheets.Schema.DataSource | undefined;
            }
            interface AddDimensionGroupRequest {
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface AddDimensionGroupResponse {
                dimensionGroups?: Sheets.Schema.DimensionGroup[] | undefined;
            }
            interface AddFilterViewRequest {
                filter?: Sheets.Schema.FilterView | undefined;
            }
            interface AddFilterViewResponse {
                filter?: Sheets.Schema.FilterView | undefined;
            }
            interface AddNamedRangeRequest {
                namedRange?: Sheets.Schema.NamedRange | undefined;
            }
            interface AddNamedRangeResponse {
                namedRange?: Sheets.Schema.NamedRange | undefined;
            }
            interface AddProtectedRangeRequest {
                protectedRange?: Sheets.Schema.ProtectedRange | undefined;
            }
            interface AddProtectedRangeResponse {
                protectedRange?: Sheets.Schema.ProtectedRange | undefined;
            }
            interface AddSheetRequest {
                properties?: Sheets.Schema.SheetProperties | undefined;
            }
            interface AddSheetResponse {
                properties?: Sheets.Schema.SheetProperties | undefined;
            }
            interface AddSlicerRequest {
                slicer?: Sheets.Schema.Slicer | undefined;
            }
            interface AddSlicerResponse {
                slicer?: Sheets.Schema.Slicer | undefined;
            }
            interface AddTableRequest {
                table?: Sheets.Schema.Table | undefined;
            }
            interface AddTableResponse {
                table?: Sheets.Schema.Table | undefined;
            }
            interface AppendCellsRequest {
                fields?: string | undefined;
                rows?: Sheets.Schema.RowData[] | undefined;
                sheetId?: number | undefined;
                tableId?: string | undefined;
            }
            interface AppendDimensionRequest {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                length?: number | undefined;
                sheetId?: number | undefined;
            }
            interface AppendValuesResponse {
                spreadsheetId?: string | undefined;
                tableRange?: string | undefined;
                updates?: Sheets.Schema.UpdateValuesResponse | undefined;
            }
            interface AutoFillRequest {
                range?: Sheets.Schema.GridRange | undefined;
                sourceAndDestination?: Sheets.Schema.SourceAndDestination | undefined;
                useAlternateSeries?: boolean | undefined;
            }
            interface AutoResizeDimensionsRequest {
                dataSourceSheetDimensions?: Sheets.Schema.DataSourceSheetDimensionRange | undefined;
                dimensions?: Sheets.Schema.DimensionRange | undefined;
            }
            interface BandedRange {
                bandedRangeId?: number | undefined;
                bandedRangeReference?: string | undefined;
                columnProperties?: Sheets.Schema.BandingProperties | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                rowProperties?: Sheets.Schema.BandingProperties | undefined;
            }
            interface BandingProperties {
                firstBandColor?: Sheets.Schema.Color | undefined;
                firstBandColorStyle?: Sheets.Schema.ColorStyle | undefined;
                footerColor?: Sheets.Schema.Color | undefined;
                footerColorStyle?: Sheets.Schema.ColorStyle | undefined;
                headerColor?: Sheets.Schema.Color | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | undefined;
                secondBandColor?: Sheets.Schema.Color | undefined;
                secondBandColorStyle?: Sheets.Schema.ColorStyle | undefined;
            }
            interface BaselineValueFormat {
                comparisonType?:
                    | "COMPARISON_TYPE_UNDEFINED"
                    | "ABSOLUTE_DIFFERENCE"
                    | "PERCENTAGE_DIFFERENCE"
                    | undefined;
                description?: string | undefined;
                negativeColor?: Sheets.Schema.Color | undefined;
                negativeColorStyle?: Sheets.Schema.ColorStyle | undefined;
                position?: Sheets.Schema.TextPosition | undefined;
                positiveColor?: Sheets.Schema.Color | undefined;
                positiveColorStyle?: Sheets.Schema.ColorStyle | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
            }
            interface BasicChartAxis {
                format?: Sheets.Schema.TextFormat | undefined;
                position?:
                    | "BASIC_CHART_AXIS_POSITION_UNSPECIFIED"
                    | "BOTTOM_AXIS"
                    | "LEFT_AXIS"
                    | "RIGHT_AXIS"
                    | undefined;
                title?: string | undefined;
                titleTextPosition?: Sheets.Schema.TextPosition | undefined;
                viewWindowOptions?: Sheets.Schema.ChartAxisViewWindowOptions | undefined;
            }
            interface BasicChartDomain {
                domain?: Sheets.Schema.ChartData | undefined;
                reversed?: boolean | undefined;
            }
            interface BasicChartSeries {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
                dataLabel?: Sheets.Schema.DataLabel | undefined;
                lineStyle?: Sheets.Schema.LineStyle | undefined;
                pointStyle?: Sheets.Schema.PointStyle | undefined;
                series?: Sheets.Schema.ChartData | undefined;
                styleOverrides?: Sheets.Schema.BasicSeriesDataPointStyleOverride[] | undefined;
                targetAxis?:
                    | "BASIC_CHART_AXIS_POSITION_UNSPECIFIED"
                    | "BOTTOM_AXIS"
                    | "LEFT_AXIS"
                    | "RIGHT_AXIS"
                    | undefined;
                type?:
                    | "BASIC_CHART_TYPE_UNSPECIFIED"
                    | "BAR"
                    | "LINE"
                    | "AREA"
                    | "COLUMN"
                    | "SCATTER"
                    | "COMBO"
                    | "STEPPED_AREA"
                    | undefined;
            }
            interface BasicChartSpec {
                axis?: Sheets.Schema.BasicChartAxis[] | undefined;
                chartType?:
                    | "BASIC_CHART_TYPE_UNSPECIFIED"
                    | "BAR"
                    | "LINE"
                    | "AREA"
                    | "COLUMN"
                    | "SCATTER"
                    | "COMBO"
                    | "STEPPED_AREA"
                    | undefined;
                compareMode?: "BASIC_CHART_COMPARE_MODE_UNSPECIFIED" | "DATUM" | "CATEGORY" | undefined;
                domains?: Sheets.Schema.BasicChartDomain[] | undefined;
                headerCount?: number | undefined;
                interpolateNulls?: boolean | undefined;
                legendPosition?:
                    | "BASIC_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | undefined;
                lineSmoothing?: boolean | undefined;
                series?: Sheets.Schema.BasicChartSeries[] | undefined;
                stackedType?:
                    | "BASIC_CHART_STACKED_TYPE_UNSPECIFIED"
                    | "NOT_STACKED"
                    | "STACKED"
                    | "PERCENT_STACKED"
                    | undefined;
                threeDimensional?: boolean | undefined;
                totalDataLabel?: Sheets.Schema.DataLabel | undefined;
            }
            interface BasicFilter {
                criteria?: Record<string, Sheets.Schema.FilterCriteria> | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | undefined;
                tableId?: string | undefined;
            }
            interface BasicSeriesDataPointStyleOverride {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
                index?: number | undefined;
                pointStyle?: Sheets.Schema.PointStyle | undefined;
            }
            interface BatchClearValuesByDataFilterRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
            }
            interface BatchClearValuesByDataFilterResponse {
                clearedRanges?: Array<string> | undefined;
                spreadsheetId?: string | undefined;
            }
            interface BatchClearValuesRequest {
                ranges?: Array<string> | undefined;
            }
            interface BatchClearValuesResponse {
                clearedRanges?: Array<string> | undefined;
                spreadsheetId?: string | undefined;
            }
            interface BatchGetValuesByDataFilterRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
                dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
            }
            interface BatchGetValuesByDataFilterResponse {
                spreadsheetId?: string | undefined;
                valueRanges?: Sheets.Schema.MatchedValueRange[] | undefined;
            }
            interface BatchGetValuesResponse {
                spreadsheetId?: string | undefined;
                valueRanges?: Sheets.Schema.ValueRange[] | undefined;
            }
            interface BatchUpdateSpreadsheetRequest {
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | undefined;
                includeSpreadsheetInResponse?: boolean | undefined;
                requests?: Sheets.Schema.Request[] | undefined;
                responseIncludeGridData?: boolean | undefined;
                responseRanges?: Array<string> | undefined;
            }
            interface BatchUpdateSpreadsheetResponse {
                commentUpdateState?:
                    | "COMMENT_UPDATE_STATE_UNSPECIFIED"
                    | "NO_UPDATES_REQUESTED"
                    | "ALL_SAVED"
                    | "ALL_FAILED_UNKNOWN_REASON"
                    | undefined;
                replies?: Sheets.Schema.Response[] | undefined;
                spreadsheetId?: string | undefined;
                updatedSpreadsheet?: Sheets.Schema.Spreadsheet | undefined;
            }
            interface BatchUpdateValuesByDataFilterRequest {
                data?: Sheets.Schema.DataFilterValueRange[] | undefined;
                includeValuesInResponse?: boolean | undefined;
                responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | undefined;
            }
            interface BatchUpdateValuesByDataFilterResponse {
                responses?: Sheets.Schema.UpdateValuesByDataFilterResponse[] | undefined;
                spreadsheetId?: string | undefined;
                totalUpdatedCells?: number | undefined;
                totalUpdatedColumns?: number | undefined;
                totalUpdatedRows?: number | undefined;
                totalUpdatedSheets?: number | undefined;
            }
            interface BatchUpdateValuesRequest {
                data?: Sheets.Schema.ValueRange[] | undefined;
                includeValuesInResponse?: boolean | undefined;
                responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | undefined;
                responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | undefined;
                valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | undefined;
            }
            interface BatchUpdateValuesResponse {
                responses?: Sheets.Schema.UpdateValuesResponse[] | undefined;
                spreadsheetId?: string | undefined;
                totalUpdatedCells?: number | undefined;
                totalUpdatedColumns?: number | undefined;
                totalUpdatedRows?: number | undefined;
                totalUpdatedSheets?: number | undefined;
            }
            interface BigQueryDataSourceSpec {
                projectId?: string | undefined;
                querySpec?: Sheets.Schema.BigQueryQuerySpec | undefined;
                tableSpec?: Sheets.Schema.BigQueryTableSpec | undefined;
            }
            interface BigQueryQuerySpec {
                rawQuery?: string | undefined;
            }
            interface BigQueryTableSpec {
                datasetId?: string | undefined;
                tableId?: string | undefined;
                tableProjectId?: string | undefined;
            }
            interface BooleanCondition {
                type?:
                    | "CONDITION_TYPE_UNSPECIFIED"
                    | "NUMBER_GREATER"
                    | "NUMBER_GREATER_THAN_EQ"
                    | "NUMBER_LESS"
                    | "NUMBER_LESS_THAN_EQ"
                    | "NUMBER_EQ"
                    | "NUMBER_NOT_EQ"
                    | "NUMBER_BETWEEN"
                    | "NUMBER_NOT_BETWEEN"
                    | "TEXT_CONTAINS"
                    | "TEXT_NOT_CONTAINS"
                    | "TEXT_STARTS_WITH"
                    | "TEXT_ENDS_WITH"
                    | "TEXT_EQ"
                    | "TEXT_IS_EMAIL"
                    | "TEXT_IS_URL"
                    | "DATE_EQ"
                    | "DATE_BEFORE"
                    | "DATE_AFTER"
                    | "DATE_ON_OR_BEFORE"
                    | "DATE_ON_OR_AFTER"
                    | "DATE_BETWEEN"
                    | "DATE_NOT_BETWEEN"
                    | "DATE_IS_VALID"
                    | "ONE_OF_RANGE"
                    | "ONE_OF_LIST"
                    | "BLANK"
                    | "NOT_BLANK"
                    | "CUSTOM_FORMULA"
                    | "BOOLEAN"
                    | "TEXT_NOT_EQ"
                    | "DATE_NOT_EQ"
                    | "FILTER_EXPRESSION"
                    | undefined;
                values?: Sheets.Schema.ConditionValue[] | undefined;
            }
            interface BooleanRule {
                condition?: Sheets.Schema.BooleanCondition | undefined;
                format?: Sheets.Schema.CellFormat | undefined;
            }
            interface Border {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
                style?:
                    | "STYLE_UNSPECIFIED"
                    | "DOTTED"
                    | "DASHED"
                    | "SOLID"
                    | "SOLID_MEDIUM"
                    | "SOLID_THICK"
                    | "NONE"
                    | "DOUBLE"
                    | undefined;
                width?: number | undefined;
            }
            interface Borders {
                bottom?: Sheets.Schema.Border | undefined;
                left?: Sheets.Schema.Border | undefined;
                right?: Sheets.Schema.Border | undefined;
                top?: Sheets.Schema.Border | undefined;
            }
            interface BubbleChartSpec {
                bubbleBorderColor?: Sheets.Schema.Color | undefined;
                bubbleBorderColorStyle?: Sheets.Schema.ColorStyle | undefined;
                bubbleLabels?: Sheets.Schema.ChartData | undefined;
                bubbleMaxRadiusSize?: number | undefined;
                bubbleMinRadiusSize?: number | undefined;
                bubbleOpacity?: number | undefined;
                bubbleSizes?: Sheets.Schema.ChartData | undefined;
                bubbleTextStyle?: Sheets.Schema.TextFormat | undefined;
                domain?: Sheets.Schema.ChartData | undefined;
                groupIds?: Sheets.Schema.ChartData | undefined;
                legendPosition?:
                    | "BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "INSIDE_LEGEND"
                    | undefined;
                series?: Sheets.Schema.ChartData | undefined;
            }
            interface CancelDataSourceRefreshRequest {
                dataSourceId?: string | undefined;
                isAll?: boolean | undefined;
                references?: Sheets.Schema.DataSourceObjectReferences | undefined;
            }
            interface CancelDataSourceRefreshResponse {
                statuses?: Sheets.Schema.CancelDataSourceRefreshStatus[] | undefined;
            }
            interface CancelDataSourceRefreshStatus {
                reference?: Sheets.Schema.DataSourceObjectReference | undefined;
                refreshCancellationStatus?: Sheets.Schema.RefreshCancellationStatus | undefined;
            }
            interface CandlestickChartSpec {
                data?: Sheets.Schema.CandlestickData[] | undefined;
                domain?: Sheets.Schema.CandlestickDomain | undefined;
            }
            interface CandlestickData {
                closeSeries?: Sheets.Schema.CandlestickSeries | undefined;
                highSeries?: Sheets.Schema.CandlestickSeries | undefined;
                lowSeries?: Sheets.Schema.CandlestickSeries | undefined;
                openSeries?: Sheets.Schema.CandlestickSeries | undefined;
            }
            interface CandlestickDomain {
                data?: Sheets.Schema.ChartData | undefined;
                reversed?: boolean | undefined;
            }
            interface CandlestickSeries {
                data?: Sheets.Schema.ChartData | undefined;
            }
            interface CellData {
                chipRuns?: Sheets.Schema.ChipRun[] | undefined;
                dataSourceFormula?: Sheets.Schema.DataSourceFormula | undefined;
                dataSourceTable?: Sheets.Schema.DataSourceTable | undefined;
                dataValidation?: Sheets.Schema.DataValidationRule | undefined;
                effectiveFormat?: Sheets.Schema.CellFormat | undefined;
                effectiveValue?: Sheets.Schema.ExtendedValue | undefined;
                formattedValue?: string | undefined;
                hyperlink?: string | undefined;
                note?: string | undefined;
                pivotTable?: Sheets.Schema.PivotTable | undefined;
                textFormatRuns?: Sheets.Schema.TextFormatRun[] | undefined;
                userEnteredFormat?: Sheets.Schema.CellFormat | undefined;
                userEnteredValue?: Sheets.Schema.ExtendedValue | undefined;
            }
            interface CellFormat {
                backgroundColor?: Sheets.Schema.Color | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                borders?: Sheets.Schema.Borders | undefined;
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | undefined;
                hyperlinkDisplayType?: "HYPERLINK_DISPLAY_TYPE_UNSPECIFIED" | "LINKED" | "PLAIN_TEXT" | undefined;
                numberFormat?: Sheets.Schema.NumberFormat | undefined;
                padding?: Sheets.Schema.Padding | undefined;
                textDirection?: "TEXT_DIRECTION_UNSPECIFIED" | "LEFT_TO_RIGHT" | "RIGHT_TO_LEFT" | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
                textRotation?: Sheets.Schema.TextRotation | undefined;
                verticalAlignment?: "VERTICAL_ALIGN_UNSPECIFIED" | "TOP" | "MIDDLE" | "BOTTOM" | undefined;
                wrapStrategy?:
                    | "WRAP_STRATEGY_UNSPECIFIED"
                    | "OVERFLOW_CELL"
                    | "LEGACY_WRAP"
                    | "CLIP"
                    | "WRAP"
                    | undefined;
            }
            interface ChartAxisViewWindowOptions {
                viewWindowMax?: number | undefined;
                viewWindowMin?: number | undefined;
                viewWindowMode?:
                    | "DEFAULT_VIEW_WINDOW_MODE"
                    | "VIEW_WINDOW_MODE_UNSUPPORTED"
                    | "EXPLICIT"
                    | "PRETTY"
                    | undefined;
            }
            interface ChartCustomNumberFormatOptions {
                prefix?: string | undefined;
                suffix?: string | undefined;
            }
            interface ChartData {
                aggregateType?:
                    | "CHART_AGGREGATE_TYPE_UNSPECIFIED"
                    | "AVERAGE"
                    | "COUNT"
                    | "MAX"
                    | "MEDIAN"
                    | "MIN"
                    | "SUM"
                    | undefined;
                columnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                groupRule?: Sheets.Schema.ChartGroupRule | undefined;
                sourceRange?: Sheets.Schema.ChartSourceRange | undefined;
            }
            interface ChartDateTimeRule {
                type?:
                    | "CHART_DATE_TIME_RULE_TYPE_UNSPECIFIED"
                    | "SECOND"
                    | "MINUTE"
                    | "HOUR"
                    | "HOUR_MINUTE"
                    | "HOUR_MINUTE_AMPM"
                    | "DAY_OF_WEEK"
                    | "DAY_OF_YEAR"
                    | "DAY_OF_MONTH"
                    | "DAY_MONTH"
                    | "MONTH"
                    | "QUARTER"
                    | "YEAR"
                    | "YEAR_MONTH"
                    | "YEAR_QUARTER"
                    | "YEAR_MONTH_DAY"
                    | undefined;
            }
            interface ChartGroupRule {
                dateTimeRule?: Sheets.Schema.ChartDateTimeRule | undefined;
                histogramRule?: Sheets.Schema.ChartHistogramRule | undefined;
            }
            interface ChartHistogramRule {
                intervalSize?: number | undefined;
                maxValue?: number | undefined;
                minValue?: number | undefined;
            }
            interface ChartSourceRange {
                sources?: Sheets.Schema.GridRange[] | undefined;
            }
            interface ChartSpec {
                altText?: string | undefined;
                backgroundColor?: Sheets.Schema.Color | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                basicChart?: Sheets.Schema.BasicChartSpec | undefined;
                bubbleChart?: Sheets.Schema.BubbleChartSpec | undefined;
                candlestickChart?: Sheets.Schema.CandlestickChartSpec | undefined;
                dataSourceChartProperties?: Sheets.Schema.DataSourceChartProperties | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | undefined;
                fontName?: string | undefined;
                hiddenDimensionStrategy?:
                    | "CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED"
                    | "SKIP_HIDDEN_ROWS_AND_COLUMNS"
                    | "SKIP_HIDDEN_ROWS"
                    | "SKIP_HIDDEN_COLUMNS"
                    | "SHOW_ALL"
                    | undefined;
                histogramChart?: Sheets.Schema.HistogramChartSpec | undefined;
                maximized?: boolean | undefined;
                orgChart?: Sheets.Schema.OrgChartSpec | undefined;
                pieChart?: Sheets.Schema.PieChartSpec | undefined;
                scorecardChart?: Sheets.Schema.ScorecardChartSpec | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | undefined;
                subtitle?: string | undefined;
                subtitleTextFormat?: Sheets.Schema.TextFormat | undefined;
                subtitleTextPosition?: Sheets.Schema.TextPosition | undefined;
                title?: string | undefined;
                titleTextFormat?: Sheets.Schema.TextFormat | undefined;
                titleTextPosition?: Sheets.Schema.TextPosition | undefined;
                treemapChart?: Sheets.Schema.TreemapChartSpec | undefined;
                waterfallChart?: Sheets.Schema.WaterfallChartSpec | undefined;
            }
            interface Chip {
                personProperties?: Sheets.Schema.PersonProperties | undefined;
                richLinkProperties?: Sheets.Schema.RichLinkProperties | undefined;
            }
            interface ChipRun {
                chip?: Sheets.Schema.Chip | undefined;
                startIndex?: number | undefined;
            }
            interface ClearBasicFilterRequest {
                sheetId?: number | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ClearValuesRequest {
            }
            interface ClearValuesResponse {
                clearedRange?: string | undefined;
                spreadsheetId?: string | undefined;
            }
            interface Color {
                alpha?: number | undefined;
                blue?: number | undefined;
                green?: number | undefined;
                red?: number | undefined;
            }
            interface ColorStyle {
                rgbColor?: Sheets.Schema.Color | undefined;
                themeColor?:
                    | "THEME_COLOR_TYPE_UNSPECIFIED"
                    | "TEXT"
                    | "BACKGROUND"
                    | "ACCENT1"
                    | "ACCENT2"
                    | "ACCENT3"
                    | "ACCENT4"
                    | "ACCENT5"
                    | "ACCENT6"
                    | "LINK"
                    | undefined;
            }
            interface CommentAnchor {
                anchorId?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface CommentThread {
                anchorId?: string | undefined;
                commentId?: string | undefined;
                headPost?: Sheets.Schema.Post | undefined;
                plainTextQuote?: string | undefined;
                replies?: Sheets.Schema.Post[] | undefined;
                status?: "STATUS_UNSPECIFIED" | "OPEN" | "RESOLVED" | undefined;
            }
            interface ConditionalFormatRule {
                booleanRule?: Sheets.Schema.BooleanRule | undefined;
                gradientRule?: Sheets.Schema.GradientRule | undefined;
                ranges?: Sheets.Schema.GridRange[] | undefined;
            }
            interface ConditionValue {
                relativeDate?:
                    | "RELATIVE_DATE_UNSPECIFIED"
                    | "PAST_YEAR"
                    | "PAST_MONTH"
                    | "PAST_WEEK"
                    | "YESTERDAY"
                    | "TODAY"
                    | "TOMORROW"
                    | undefined;
                userEnteredValue?: string | undefined;
            }
            interface CopyPasteRequest {
                destination?: Sheets.Schema.GridRange | undefined;
                pasteOrientation?: "NORMAL" | "TRANSPOSE" | undefined;
                pasteType?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | undefined;
                source?: Sheets.Schema.GridRange | undefined;
            }
            interface CopySheetToAnotherSpreadsheetRequest {
                destinationSpreadsheetId?: string | undefined;
            }
            interface CreateDeveloperMetadataRequest {
                developerMetadata?: Sheets.Schema.DeveloperMetadata | undefined;
            }
            interface CreateDeveloperMetadataResponse {
                developerMetadata?: Sheets.Schema.DeveloperMetadata | undefined;
            }
            interface CutPasteRequest {
                destination?: Sheets.Schema.GridCoordinate | undefined;
                pasteType?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | undefined;
                source?: Sheets.Schema.GridRange | undefined;
            }
            interface DataExecutionStatus {
                errorCode?:
                    | "DATA_EXECUTION_ERROR_CODE_UNSPECIFIED"
                    | "TIMED_OUT"
                    | "TOO_MANY_ROWS"
                    | "TOO_MANY_COLUMNS"
                    | "TOO_MANY_CELLS"
                    | "ENGINE"
                    | "PARAMETER_INVALID"
                    | "UNSUPPORTED_DATA_TYPE"
                    | "DUPLICATE_COLUMN_NAMES"
                    | "INTERRUPTED"
                    | "CONCURRENT_QUERY"
                    | "OTHER"
                    | "TOO_MANY_CHARS_PER_CELL"
                    | "DATA_NOT_FOUND"
                    | "PERMISSION_DENIED"
                    | "MISSING_COLUMN_ALIAS"
                    | "OBJECT_NOT_FOUND"
                    | "OBJECT_IN_ERROR_STATE"
                    | "OBJECT_SPEC_INVALID"
                    | "DATA_EXECUTION_CANCELLED"
                    | undefined;
                errorMessage?: string | undefined;
                lastRefreshTime?: string | undefined;
                state?:
                    | "DATA_EXECUTION_STATE_UNSPECIFIED"
                    | "NOT_STARTED"
                    | "RUNNING"
                    | "CANCELLING"
                    | "SUCCEEDED"
                    | "FAILED"
                    | undefined;
            }
            interface DataFilter {
                a1Range?: string | undefined;
                developerMetadataLookup?: Sheets.Schema.DeveloperMetadataLookup | undefined;
                gridRange?: Sheets.Schema.GridRange | undefined;
            }
            interface DataFilterValueRange {
                dataFilter?: Sheets.Schema.DataFilter | undefined;
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                values?: Array<Array<any>> | undefined;
            }
            interface DataLabel {
                customLabelData?: Sheets.Schema.ChartData | undefined;
                placement?:
                    | "DATA_LABEL_PLACEMENT_UNSPECIFIED"
                    | "CENTER"
                    | "LEFT"
                    | "RIGHT"
                    | "ABOVE"
                    | "BELOW"
                    | "INSIDE_END"
                    | "INSIDE_BASE"
                    | "OUTSIDE_END"
                    | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
                type?: "DATA_LABEL_TYPE_UNSPECIFIED" | "NONE" | "DATA" | "CUSTOM" | undefined;
            }
            interface DataSource {
                calculatedColumns?: Sheets.Schema.DataSourceColumn[] | undefined;
                dataSourceId?: string | undefined;
                sheetId?: number | undefined;
                spec?: Sheets.Schema.DataSourceSpec | undefined;
            }
            interface DataSourceChartProperties {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSourceId?: string | undefined;
            }
            interface DataSourceColumn {
                formula?: string | undefined;
                reference?: Sheets.Schema.DataSourceColumnReference | undefined;
            }
            interface DataSourceColumnReference {
                name?: string | undefined;
            }
            interface DataSourceFormula {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSourceId?: string | undefined;
            }
            interface DataSourceObjectReference {
                chartId?: number | undefined;
                dataSourceFormulaCell?: Sheets.Schema.GridCoordinate | undefined;
                dataSourcePivotTableAnchorCell?: Sheets.Schema.GridCoordinate | undefined;
                dataSourceTableAnchorCell?: Sheets.Schema.GridCoordinate | undefined;
                sheetId?: string | undefined;
            }
            interface DataSourceObjectReferences {
                references?: Sheets.Schema.DataSourceObjectReference[] | undefined;
            }
            interface DataSourceParameter {
                name?: string | undefined;
                namedRangeId?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface DataSourceRefreshDailySchedule {
                startTime?: Sheets.Schema.TimeOfDay | undefined;
            }
            interface DataSourceRefreshMonthlySchedule {
                daysOfMonth?: Array<number> | undefined;
                startTime?: Sheets.Schema.TimeOfDay | undefined;
            }
            interface DataSourceRefreshSchedule {
                dailySchedule?: Sheets.Schema.DataSourceRefreshDailySchedule | undefined;
                enabled?: boolean | undefined;
                monthlySchedule?: Sheets.Schema.DataSourceRefreshMonthlySchedule | undefined;
                nextRun?: Sheets.Schema.Interval | undefined;
                refreshScope?: "DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED" | "ALL_DATA_SOURCES" | undefined;
                weeklySchedule?: Sheets.Schema.DataSourceRefreshWeeklySchedule | undefined;
            }
            interface DataSourceRefreshWeeklySchedule {
                daysOfWeek?:
                    | Array<
                        | "DAY_OF_WEEK_UNSPECIFIED"
                        | "MONDAY"
                        | "TUESDAY"
                        | "WEDNESDAY"
                        | "THURSDAY"
                        | "FRIDAY"
                        | "SATURDAY"
                        | "SUNDAY"
                    >
                    | undefined;
                startTime?: Sheets.Schema.TimeOfDay | undefined;
            }
            interface DataSourceSheetDimensionRange {
                columnReferences?: Sheets.Schema.DataSourceColumnReference[] | undefined;
                sheetId?: number | undefined;
            }
            interface DataSourceSheetProperties {
                columns?: Sheets.Schema.DataSourceColumn[] | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSourceId?: string | undefined;
            }
            interface DataSourceSpec {
                bigQuery?: Sheets.Schema.BigQueryDataSourceSpec | undefined;
                looker?: Sheets.Schema.LookerDataSourceSpec | undefined;
                parameters?: Sheets.Schema.DataSourceParameter[] | undefined;
            }
            interface DataSourceTable {
                columns?: Sheets.Schema.DataSourceColumnReference[] | undefined;
                columnSelectionType?:
                    | "DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED"
                    | "SELECTED"
                    | "SYNC_ALL"
                    | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSourceId?: string | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | undefined;
                rowLimit?: number | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | undefined;
            }
            interface DataValidationRule {
                condition?: Sheets.Schema.BooleanCondition | undefined;
                inputMessage?: string | undefined;
                showCustomUi?: boolean | undefined;
                strict?: boolean | undefined;
            }
            interface DateTimeRule {
                type?:
                    | "DATE_TIME_RULE_TYPE_UNSPECIFIED"
                    | "SECOND"
                    | "MINUTE"
                    | "HOUR"
                    | "HOUR_MINUTE"
                    | "HOUR_MINUTE_AMPM"
                    | "DAY_OF_WEEK"
                    | "DAY_OF_YEAR"
                    | "DAY_OF_MONTH"
                    | "DAY_MONTH"
                    | "MONTH"
                    | "QUARTER"
                    | "YEAR"
                    | "YEAR_MONTH"
                    | "YEAR_QUARTER"
                    | "YEAR_MONTH_DAY"
                    | undefined;
            }
            interface DeleteBandingRequest {
                bandedRangeId?: number | undefined;
            }
            interface DeleteCommentReplyRequest {
                commentId?: string | undefined;
                postId?: string | undefined;
            }
            interface DeleteCommentRequest {
                commentId?: string | undefined;
            }
            interface DeleteConditionalFormatRuleRequest {
                index?: number | undefined;
                sheetId?: number | undefined;
            }
            interface DeleteConditionalFormatRuleResponse {
                rule?: Sheets.Schema.ConditionalFormatRule | undefined;
            }
            interface DeleteDataSourceRequest {
                dataSourceId?: string | undefined;
            }
            interface DeleteDeveloperMetadataRequest {
                dataFilter?: Sheets.Schema.DataFilter | undefined;
            }
            interface DeleteDeveloperMetadataResponse {
                deletedDeveloperMetadata?: Sheets.Schema.DeveloperMetadata[] | undefined;
            }
            interface DeleteDimensionGroupRequest {
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface DeleteDimensionGroupResponse {
                dimensionGroups?: Sheets.Schema.DimensionGroup[] | undefined;
            }
            interface DeleteDimensionRequest {
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface DeleteDuplicatesRequest {
                comparisonColumns?: Sheets.Schema.DimensionRange[] | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface DeleteDuplicatesResponse {
                duplicatesRemovedCount?: number | undefined;
            }
            interface DeleteEmbeddedObjectRequest {
                objectId?: number | undefined;
            }
            interface DeleteFilterViewRequest {
                filterId?: number | undefined;
            }
            interface DeleteNamedRangeRequest {
                namedRangeId?: string | undefined;
            }
            interface DeleteProtectedRangeRequest {
                protectedRangeId?: number | undefined;
            }
            interface DeleteRangeRequest {
                range?: Sheets.Schema.GridRange | undefined;
                shiftDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
            }
            interface DeleteSheetRequest {
                sheetId?: number | undefined;
            }
            interface DeleteTableRequest {
                tableId?: string | undefined;
            }
            interface DeveloperMetadata {
                location?: Sheets.Schema.DeveloperMetadataLocation | undefined;
                metadataId?: number | undefined;
                metadataKey?: string | undefined;
                metadataValue?: string | undefined;
                visibility?: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED" | "DOCUMENT" | "PROJECT" | undefined;
            }
            interface DeveloperMetadataLocation {
                dimensionRange?: Sheets.Schema.DimensionRange | undefined;
                locationType?:
                    | "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED"
                    | "ROW"
                    | "COLUMN"
                    | "SHEET"
                    | "SPREADSHEET"
                    | undefined;
                sheetId?: number | undefined;
                spreadsheet?: boolean | undefined;
            }
            interface DeveloperMetadataLookup {
                locationMatchingStrategy?:
                    | "DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED"
                    | "EXACT_LOCATION"
                    | "INTERSECTING_LOCATION"
                    | undefined;
                locationType?:
                    | "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED"
                    | "ROW"
                    | "COLUMN"
                    | "SHEET"
                    | "SPREADSHEET"
                    | undefined;
                metadataId?: number | undefined;
                metadataKey?: string | undefined;
                metadataLocation?: Sheets.Schema.DeveloperMetadataLocation | undefined;
                metadataValue?: string | undefined;
                visibility?: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED" | "DOCUMENT" | "PROJECT" | undefined;
            }
            interface DimensionGroup {
                collapsed?: boolean | undefined;
                depth?: number | undefined;
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface DimensionProperties {
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | undefined;
                hiddenByFilter?: boolean | undefined;
                hiddenByUser?: boolean | undefined;
                pixelSize?: number | undefined;
            }
            interface DimensionRange {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                endIndex?: number | undefined;
                sheetId?: number | undefined;
                startIndex?: number | undefined;
            }
            interface DuplicateFilterViewRequest {
                filterId?: number | undefined;
            }
            interface DuplicateFilterViewResponse {
                filter?: Sheets.Schema.FilterView | undefined;
            }
            interface DuplicateSheetRequest {
                insertSheetIndex?: number | undefined;
                newSheetId?: number | undefined;
                newSheetName?: string | undefined;
                sourceSheetId?: number | undefined;
            }
            interface DuplicateSheetResponse {
                properties?: Sheets.Schema.SheetProperties | undefined;
            }
            interface Editors {
                domainUsersCanEdit?: boolean | undefined;
                groups?: Array<string> | undefined;
                users?: Array<string> | undefined;
            }
            interface EmbeddedChart {
                border?: Sheets.Schema.EmbeddedObjectBorder | undefined;
                chartId?: number | undefined;
                position?: Sheets.Schema.EmbeddedObjectPosition | undefined;
                spec?: Sheets.Schema.ChartSpec | undefined;
            }
            interface EmbeddedObjectBorder {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
            }
            interface EmbeddedObjectPosition {
                newSheet?: boolean | undefined;
                overlayPosition?: Sheets.Schema.OverlayPosition | undefined;
                sheetId?: number | undefined;
            }
            interface ErrorValue {
                message?: string | undefined;
                type?:
                    | "ERROR_TYPE_UNSPECIFIED"
                    | "ERROR"
                    | "NULL_VALUE"
                    | "DIVIDE_BY_ZERO"
                    | "VALUE"
                    | "REF"
                    | "NAME"
                    | "NUM"
                    | "N_A"
                    | "LOADING"
                    | undefined;
            }
            interface ExtendedValue {
                boolValue?: boolean | undefined;
                errorValue?: Sheets.Schema.ErrorValue | undefined;
                formulaValue?: string | undefined;
                numberValue?: number | undefined;
                stringValue?: string | undefined;
            }
            interface FilterCriteria {
                condition?: Sheets.Schema.BooleanCondition | undefined;
                hiddenValues?: Array<string> | undefined;
                visibleBackgroundColor?: Sheets.Schema.Color | undefined;
                visibleBackgroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                visibleForegroundColor?: Sheets.Schema.Color | undefined;
                visibleForegroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
            }
            interface FilterSpec {
                columnIndex?: number | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                filterCriteria?: Sheets.Schema.FilterCriteria | undefined;
            }
            interface FilterView {
                criteria?: Record<string, Sheets.Schema.FilterCriteria> | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | undefined;
                filterViewId?: number | undefined;
                namedRangeId?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | undefined;
                tableId?: string | undefined;
                title?: string | undefined;
            }
            interface FindReplaceRequest {
                allSheets?: boolean | undefined;
                find?: string | undefined;
                includeFormulas?: boolean | undefined;
                matchCase?: boolean | undefined;
                matchEntireCell?: boolean | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                replacement?: string | undefined;
                searchByRegex?: boolean | undefined;
                sheetId?: number | undefined;
            }
            interface FindReplaceResponse {
                formulasChanged?: number | undefined;
                occurrencesChanged?: number | undefined;
                rowsChanged?: number | undefined;
                sheetsChanged?: number | undefined;
                valuesChanged?: number | undefined;
            }
            interface GetSpreadsheetByDataFilterRequest {
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | undefined;
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
                excludeTablesInBandedRanges?: boolean | undefined;
                includeGridData?: boolean | undefined;
            }
            interface GradientRule {
                maxpoint?: Sheets.Schema.InterpolationPoint | undefined;
                midpoint?: Sheets.Schema.InterpolationPoint | undefined;
                minpoint?: Sheets.Schema.InterpolationPoint | undefined;
            }
            interface GridCoordinate {
                columnIndex?: number | undefined;
                rowIndex?: number | undefined;
                sheetId?: number | undefined;
            }
            interface GridData {
                columnMetadata?: Sheets.Schema.DimensionProperties[] | undefined;
                rowData?: Sheets.Schema.RowData[] | undefined;
                rowMetadata?: Sheets.Schema.DimensionProperties[] | undefined;
                startColumn?: number | undefined;
                startRow?: number | undefined;
            }
            interface GridProperties {
                columnCount?: number | undefined;
                columnGroupControlAfter?: boolean | undefined;
                frozenColumnCount?: number | undefined;
                frozenRowCount?: number | undefined;
                hideGridlines?: boolean | undefined;
                rowCount?: number | undefined;
                rowGroupControlAfter?: boolean | undefined;
            }
            interface GridRange {
                endColumnIndex?: number | undefined;
                endRowIndex?: number | undefined;
                sheetId?: number | undefined;
                startColumnIndex?: number | undefined;
                startRowIndex?: number | undefined;
            }
            interface HistogramChartSpec {
                bucketSize?: number | undefined;
                legendPosition?:
                    | "HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "INSIDE_LEGEND"
                    | undefined;
                outlierPercentile?: number | undefined;
                series?: Sheets.Schema.HistogramSeries[] | undefined;
                showItemDividers?: boolean | undefined;
            }
            interface HistogramRule {
                end?: number | undefined;
                interval?: number | undefined;
                start?: number | undefined;
            }
            interface HistogramSeries {
                barColor?: Sheets.Schema.Color | undefined;
                barColorStyle?: Sheets.Schema.ColorStyle | undefined;
                data?: Sheets.Schema.ChartData | undefined;
            }
            interface InsertCommentRequest {
                assigneeEmailAddress?: string | undefined;
                content?: string | undefined;
                coordinate?: Sheets.Schema.GridCoordinate | undefined;
            }
            interface InsertCommentResponse {
                commentThread?: Sheets.Schema.CommentThread | undefined;
            }
            interface InsertDimensionRequest {
                inheritFromBefore?: boolean | undefined;
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface InsertRangeRequest {
                range?: Sheets.Schema.GridRange | undefined;
                shiftDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
            }
            interface InterpolationPoint {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
                type?:
                    | "INTERPOLATION_POINT_TYPE_UNSPECIFIED"
                    | "MIN"
                    | "MAX"
                    | "NUMBER"
                    | "PERCENT"
                    | "PERCENTILE"
                    | undefined;
                value?: string | undefined;
            }
            interface Interval {
                endTime?: string | undefined;
                startTime?: string | undefined;
            }
            interface IterativeCalculationSettings {
                convergenceThreshold?: number | undefined;
                maxIterations?: number | undefined;
            }
            interface KeyValueFormat {
                position?: Sheets.Schema.TextPosition | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
            }
            interface LineStyle {
                type?:
                    | "LINE_DASH_TYPE_UNSPECIFIED"
                    | "INVISIBLE"
                    | "CUSTOM"
                    | "SOLID"
                    | "DOTTED"
                    | "MEDIUM_DASHED"
                    | "MEDIUM_DASHED_DOTTED"
                    | "LONG_DASHED"
                    | "LONG_DASHED_DOTTED"
                    | undefined;
                width?: number | undefined;
            }
            interface Link {
                uri?: string | undefined;
            }
            interface LookerDataSourceSpec {
                explore?: string | undefined;
                instanceUri?: string | undefined;
                model?: string | undefined;
            }
            interface ManualRule {
                groups?: Sheets.Schema.ManualRuleGroup[] | undefined;
            }
            interface ManualRuleGroup {
                groupName?: Sheets.Schema.ExtendedValue | undefined;
                items?: Sheets.Schema.ExtendedValue[] | undefined;
            }
            interface MatchedDeveloperMetadata {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata | undefined;
            }
            interface MatchedValueRange {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
                valueRange?: Sheets.Schema.ValueRange | undefined;
            }
            interface MergeCellsRequest {
                mergeType?: "MERGE_ALL" | "MERGE_COLUMNS" | "MERGE_ROWS" | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface MoveDimensionRequest {
                destinationIndex?: number | undefined;
                source?: Sheets.Schema.DimensionRange | undefined;
            }
            interface NamedRange {
                name?: string | undefined;
                namedRangeId?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface NumberFormat {
                pattern?: string | undefined;
                type?:
                    | "NUMBER_FORMAT_TYPE_UNSPECIFIED"
                    | "TEXT"
                    | "NUMBER"
                    | "PERCENT"
                    | "CURRENCY"
                    | "DATE"
                    | "TIME"
                    | "DATE_TIME"
                    | "SCIENTIFIC"
                    | undefined;
            }
            interface OrgChartSpec {
                labels?: Sheets.Schema.ChartData | undefined;
                nodeColor?: Sheets.Schema.Color | undefined;
                nodeColorStyle?: Sheets.Schema.ColorStyle | undefined;
                nodeSize?: "ORG_CHART_LABEL_SIZE_UNSPECIFIED" | "SMALL" | "MEDIUM" | "LARGE" | undefined;
                parentLabels?: Sheets.Schema.ChartData | undefined;
                selectedNodeColor?: Sheets.Schema.Color | undefined;
                selectedNodeColorStyle?: Sheets.Schema.ColorStyle | undefined;
                tooltips?: Sheets.Schema.ChartData | undefined;
            }
            interface OverlayPosition {
                anchorCell?: Sheets.Schema.GridCoordinate | undefined;
                heightPixels?: number | undefined;
                offsetXPixels?: number | undefined;
                offsetYPixels?: number | undefined;
                widthPixels?: number | undefined;
            }
            interface Padding {
                bottom?: number | undefined;
                left?: number | undefined;
                right?: number | undefined;
                top?: number | undefined;
            }
            interface PasteDataRequest {
                coordinate?: Sheets.Schema.GridCoordinate | undefined;
                data?: string | undefined;
                delimiter?: string | undefined;
                html?: boolean | undefined;
                type?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | undefined;
            }
            interface PersonProperties {
                displayFormat?:
                    | "DISPLAY_FORMAT_UNSPECIFIED"
                    | "DEFAULT"
                    | "LAST_NAME_COMMA_FIRST_NAME"
                    | "EMAIL"
                    | undefined;
                email?: string | undefined;
            }
            interface PieChartSpec {
                domain?: Sheets.Schema.ChartData | undefined;
                legendPosition?:
                    | "PIE_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "LABELED_LEGEND"
                    | undefined;
                pieHole?: number | undefined;
                series?: Sheets.Schema.ChartData | undefined;
                threeDimensional?: boolean | undefined;
            }
            interface PivotFilterCriteria {
                condition?: Sheets.Schema.BooleanCondition | undefined;
                visibleByDefault?: boolean | undefined;
                visibleValues?: Array<string> | undefined;
            }
            interface PivotFilterSpec {
                columnOffsetIndex?: number | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                filterCriteria?: Sheets.Schema.PivotFilterCriteria | undefined;
            }
            interface PivotGroup {
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                groupLimit?: Sheets.Schema.PivotGroupLimit | undefined;
                groupRule?: Sheets.Schema.PivotGroupRule | undefined;
                label?: string | undefined;
                repeatHeadings?: boolean | undefined;
                showTotals?: boolean | undefined;
                sortOrder?: "SORT_ORDER_UNSPECIFIED" | "ASCENDING" | "DESCENDING" | undefined;
                sourceColumnOffset?: number | undefined;
                valueBucket?: Sheets.Schema.PivotGroupSortValueBucket | undefined;
                valueMetadata?: Sheets.Schema.PivotGroupValueMetadata[] | undefined;
            }
            interface PivotGroupLimit {
                applyOrder?: number | undefined;
                countLimit?: number | undefined;
            }
            interface PivotGroupRule {
                dateTimeRule?: Sheets.Schema.DateTimeRule | undefined;
                histogramRule?: Sheets.Schema.HistogramRule | undefined;
                manualRule?: Sheets.Schema.ManualRule | undefined;
            }
            interface PivotGroupSortValueBucket {
                buckets?: Sheets.Schema.ExtendedValue[] | undefined;
                valuesIndex?: number | undefined;
            }
            interface PivotGroupValueMetadata {
                collapsed?: boolean | undefined;
                value?: Sheets.Schema.ExtendedValue | undefined;
            }
            interface PivotTable {
                columns?: Sheets.Schema.PivotGroup[] | undefined;
                criteria?: Record<string, Sheets.Schema.PivotFilterCriteria> | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSourceId?: string | undefined;
                filterSpecs?: Sheets.Schema.PivotFilterSpec[] | undefined;
                rows?: Sheets.Schema.PivotGroup[] | undefined;
                source?: Sheets.Schema.GridRange | undefined;
                valueLayout?: "HORIZONTAL" | "VERTICAL" | undefined;
                values?: Sheets.Schema.PivotValue[] | undefined;
            }
            interface PivotValue {
                calculatedDisplayType?:
                    | "PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED"
                    | "PERCENT_OF_ROW_TOTAL"
                    | "PERCENT_OF_COLUMN_TOTAL"
                    | "PERCENT_OF_GRAND_TOTAL"
                    | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                formula?: string | undefined;
                name?: string | undefined;
                sourceColumnOffset?: number | undefined;
                summarizeFunction?:
                    | "PIVOT_STANDARD_VALUE_FUNCTION_UNSPECIFIED"
                    | "SUM"
                    | "COUNTA"
                    | "COUNT"
                    | "COUNTUNIQUE"
                    | "AVERAGE"
                    | "MAX"
                    | "MIN"
                    | "MEDIAN"
                    | "PRODUCT"
                    | "STDEV"
                    | "STDEVP"
                    | "VAR"
                    | "VARP"
                    | "CUSTOM"
                    | "NONE"
                    | undefined;
            }
            interface PointStyle {
                shape?:
                    | "POINT_SHAPE_UNSPECIFIED"
                    | "CIRCLE"
                    | "DIAMOND"
                    | "HEXAGON"
                    | "PENTAGON"
                    | "SQUARE"
                    | "STAR"
                    | "TRIANGLE"
                    | "X_MARK"
                    | undefined;
                size?: number | undefined;
            }
            interface Post {
                assigneeEmail?: string | undefined;
                author?: Sheets.Schema.PostAuthor | undefined;
                commentAction?:
                    | "COMMENT_ACTION_TYPE_UNSPECIFIED"
                    | "NO_COMMENT_ACTION_CHANGE"
                    | "RESOLVE"
                    | "REOPEN"
                    | undefined;
                content?: string | undefined;
                contentHtml?: string | undefined;
                createTime?: string | undefined;
                deleted?: boolean | undefined;
                fromCopiedSpreadsheet?: boolean | undefined;
                fromImportedSpreadsheet?: boolean | undefined;
                postId?: string | undefined;
                updateTime?: string | undefined;
            }
            interface PostAuthor {
                anonymous?: boolean | undefined;
                displayName?: string | undefined;
                me?: boolean | undefined;
                user?: string | undefined;
            }
            interface ProtectedRange {
                description?: string | undefined;
                editors?: Sheets.Schema.Editors | undefined;
                namedRangeId?: string | undefined;
                protectedRangeId?: number | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                requestingUserCanEdit?: boolean | undefined;
                tableId?: string | undefined;
                unprotectedRanges?: Sheets.Schema.GridRange[] | undefined;
                warningOnly?: boolean | undefined;
            }
            interface RandomizeRangeRequest {
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface RefreshCancellationStatus {
                errorCode?:
                    | "REFRESH_CANCELLATION_ERROR_CODE_UNSPECIFIED"
                    | "EXECUTION_NOT_FOUND"
                    | "CANCEL_PERMISSION_DENIED"
                    | "QUERY_EXECUTION_COMPLETED"
                    | "CONCURRENT_CANCELLATION"
                    | "CANCEL_OTHER_ERROR"
                    | undefined;
                state?: "REFRESH_CANCELLATION_STATE_UNSPECIFIED" | "CANCEL_SUCCEEDED" | "CANCEL_FAILED" | undefined;
            }
            interface RefreshDataSourceObjectExecutionStatus {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                reference?: Sheets.Schema.DataSourceObjectReference | undefined;
            }
            interface RefreshDataSourceRequest {
                dataSourceId?: string | undefined;
                force?: boolean | undefined;
                isAll?: boolean | undefined;
                references?: Sheets.Schema.DataSourceObjectReferences | undefined;
            }
            interface RefreshDataSourceResponse {
                statuses?: Sheets.Schema.RefreshDataSourceObjectExecutionStatus[] | undefined;
            }
            interface RepeatCellRequest {
                cell?: Sheets.Schema.CellData | undefined;
                fields?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface Request {
                addBanding?: Sheets.Schema.AddBandingRequest | undefined;
                addChart?: Sheets.Schema.AddChartRequest | undefined;
                addCommentReply?: Sheets.Schema.AddCommentReplyRequest | undefined;
                addConditionalFormatRule?: Sheets.Schema.AddConditionalFormatRuleRequest | undefined;
                addDataSource?: Sheets.Schema.AddDataSourceRequest | undefined;
                addDimensionGroup?: Sheets.Schema.AddDimensionGroupRequest | undefined;
                addFilterView?: Sheets.Schema.AddFilterViewRequest | undefined;
                addNamedRange?: Sheets.Schema.AddNamedRangeRequest | undefined;
                addProtectedRange?: Sheets.Schema.AddProtectedRangeRequest | undefined;
                addSheet?: Sheets.Schema.AddSheetRequest | undefined;
                addSlicer?: Sheets.Schema.AddSlicerRequest | undefined;
                addTable?: Sheets.Schema.AddTableRequest | undefined;
                appendCells?: Sheets.Schema.AppendCellsRequest | undefined;
                appendDimension?: Sheets.Schema.AppendDimensionRequest | undefined;
                autoFill?: Sheets.Schema.AutoFillRequest | undefined;
                autoResizeDimensions?: Sheets.Schema.AutoResizeDimensionsRequest | undefined;
                cancelDataSourceRefresh?: Sheets.Schema.CancelDataSourceRefreshRequest | undefined;
                clearBasicFilter?: Sheets.Schema.ClearBasicFilterRequest | undefined;
                copyPaste?: Sheets.Schema.CopyPasteRequest | undefined;
                createDeveloperMetadata?: Sheets.Schema.CreateDeveloperMetadataRequest | undefined;
                cutPaste?: Sheets.Schema.CutPasteRequest | undefined;
                deleteBanding?: Sheets.Schema.DeleteBandingRequest | undefined;
                deleteComment?: Sheets.Schema.DeleteCommentRequest | undefined;
                deleteCommentReply?: Sheets.Schema.DeleteCommentReplyRequest | undefined;
                deleteConditionalFormatRule?: Sheets.Schema.DeleteConditionalFormatRuleRequest | undefined;
                deleteDataSource?: Sheets.Schema.DeleteDataSourceRequest | undefined;
                deleteDeveloperMetadata?: Sheets.Schema.DeleteDeveloperMetadataRequest | undefined;
                deleteDimension?: Sheets.Schema.DeleteDimensionRequest | undefined;
                deleteDimensionGroup?: Sheets.Schema.DeleteDimensionGroupRequest | undefined;
                deleteDuplicates?: Sheets.Schema.DeleteDuplicatesRequest | undefined;
                deleteEmbeddedObject?: Sheets.Schema.DeleteEmbeddedObjectRequest | undefined;
                deleteFilterView?: Sheets.Schema.DeleteFilterViewRequest | undefined;
                deleteNamedRange?: Sheets.Schema.DeleteNamedRangeRequest | undefined;
                deleteProtectedRange?: Sheets.Schema.DeleteProtectedRangeRequest | undefined;
                deleteRange?: Sheets.Schema.DeleteRangeRequest | undefined;
                deleteSheet?: Sheets.Schema.DeleteSheetRequest | undefined;
                deleteTable?: Sheets.Schema.DeleteTableRequest | undefined;
                duplicateFilterView?: Sheets.Schema.DuplicateFilterViewRequest | undefined;
                duplicateSheet?: Sheets.Schema.DuplicateSheetRequest | undefined;
                findReplace?: Sheets.Schema.FindReplaceRequest | undefined;
                insertComment?: Sheets.Schema.InsertCommentRequest | undefined;
                insertDimension?: Sheets.Schema.InsertDimensionRequest | undefined;
                insertRange?: Sheets.Schema.InsertRangeRequest | undefined;
                mergeCells?: Sheets.Schema.MergeCellsRequest | undefined;
                moveDimension?: Sheets.Schema.MoveDimensionRequest | undefined;
                pasteData?: Sheets.Schema.PasteDataRequest | undefined;
                randomizeRange?: Sheets.Schema.RandomizeRangeRequest | undefined;
                refreshDataSource?: Sheets.Schema.RefreshDataSourceRequest | undefined;
                repeatCell?: Sheets.Schema.RepeatCellRequest | undefined;
                setBasicFilter?: Sheets.Schema.SetBasicFilterRequest | undefined;
                setDataValidation?: Sheets.Schema.SetDataValidationRequest | undefined;
                sortRange?: Sheets.Schema.SortRangeRequest | undefined;
                textToColumns?: Sheets.Schema.TextToColumnsRequest | undefined;
                trimWhitespace?: Sheets.Schema.TrimWhitespaceRequest | undefined;
                unmergeCells?: Sheets.Schema.UnmergeCellsRequest | undefined;
                updateBanding?: Sheets.Schema.UpdateBandingRequest | undefined;
                updateBorders?: Sheets.Schema.UpdateBordersRequest | undefined;
                updateCells?: Sheets.Schema.UpdateCellsRequest | undefined;
                updateChartSpec?: Sheets.Schema.UpdateChartSpecRequest | undefined;
                updateCommentPost?: Sheets.Schema.UpdateCommentPostRequest | undefined;
                updateConditionalFormatRule?: Sheets.Schema.UpdateConditionalFormatRuleRequest | undefined;
                updateDataSource?: Sheets.Schema.UpdateDataSourceRequest | undefined;
                updateDeveloperMetadata?: Sheets.Schema.UpdateDeveloperMetadataRequest | undefined;
                updateDimensionGroup?: Sheets.Schema.UpdateDimensionGroupRequest | undefined;
                updateDimensionProperties?: Sheets.Schema.UpdateDimensionPropertiesRequest | undefined;
                updateEmbeddedObjectBorder?: Sheets.Schema.UpdateEmbeddedObjectBorderRequest | undefined;
                updateEmbeddedObjectPosition?:
                    | Sheets.Schema.UpdateEmbeddedObjectPositionRequest
                    | undefined;
                updateFilterView?: Sheets.Schema.UpdateFilterViewRequest | undefined;
                updateNamedRange?: Sheets.Schema.UpdateNamedRangeRequest | undefined;
                updateProtectedRange?: Sheets.Schema.UpdateProtectedRangeRequest | undefined;
                updateSheetProperties?: Sheets.Schema.UpdateSheetPropertiesRequest | undefined;
                updateSlicerSpec?: Sheets.Schema.UpdateSlicerSpecRequest | undefined;
                updateSpreadsheetProperties?: Sheets.Schema.UpdateSpreadsheetPropertiesRequest | undefined;
                updateTable?: Sheets.Schema.UpdateTableRequest | undefined;
            }
            interface Response {
                addBanding?: Sheets.Schema.AddBandingResponse | undefined;
                addChart?: Sheets.Schema.AddChartResponse | undefined;
                addCommentReply?: Sheets.Schema.AddCommentReplyResponse | undefined;
                addDataSource?: Sheets.Schema.AddDataSourceResponse | undefined;
                addDimensionGroup?: Sheets.Schema.AddDimensionGroupResponse | undefined;
                addFilterView?: Sheets.Schema.AddFilterViewResponse | undefined;
                addNamedRange?: Sheets.Schema.AddNamedRangeResponse | undefined;
                addProtectedRange?: Sheets.Schema.AddProtectedRangeResponse | undefined;
                addSheet?: Sheets.Schema.AddSheetResponse | undefined;
                addSlicer?: Sheets.Schema.AddSlicerResponse | undefined;
                addTable?: Sheets.Schema.AddTableResponse | undefined;
                cancelDataSourceRefresh?: Sheets.Schema.CancelDataSourceRefreshResponse | undefined;
                createDeveloperMetadata?: Sheets.Schema.CreateDeveloperMetadataResponse | undefined;
                deleteConditionalFormatRule?: Sheets.Schema.DeleteConditionalFormatRuleResponse | undefined;
                deleteDeveloperMetadata?: Sheets.Schema.DeleteDeveloperMetadataResponse | undefined;
                deleteDimensionGroup?: Sheets.Schema.DeleteDimensionGroupResponse | undefined;
                deleteDuplicates?: Sheets.Schema.DeleteDuplicatesResponse | undefined;
                duplicateFilterView?: Sheets.Schema.DuplicateFilterViewResponse | undefined;
                duplicateSheet?: Sheets.Schema.DuplicateSheetResponse | undefined;
                findReplace?: Sheets.Schema.FindReplaceResponse | undefined;
                insertComment?: Sheets.Schema.InsertCommentResponse | undefined;
                refreshDataSource?: Sheets.Schema.RefreshDataSourceResponse | undefined;
                trimWhitespace?: Sheets.Schema.TrimWhitespaceResponse | undefined;
                updateConditionalFormatRule?: Sheets.Schema.UpdateConditionalFormatRuleResponse | undefined;
                updateDataSource?: Sheets.Schema.UpdateDataSourceResponse | undefined;
                updateDeveloperMetadata?: Sheets.Schema.UpdateDeveloperMetadataResponse | undefined;
                updateEmbeddedObjectPosition?:
                    | Sheets.Schema.UpdateEmbeddedObjectPositionResponse
                    | undefined;
            }
            interface RichLinkProperties {
                mimeType?: string | undefined;
                uri?: string | undefined;
            }
            interface RowData {
                values?: Sheets.Schema.CellData[] | undefined;
            }
            interface ScorecardChartSpec {
                aggregateType?:
                    | "CHART_AGGREGATE_TYPE_UNSPECIFIED"
                    | "AVERAGE"
                    | "COUNT"
                    | "MAX"
                    | "MEDIAN"
                    | "MIN"
                    | "SUM"
                    | undefined;
                baselineValueData?: Sheets.Schema.ChartData | undefined;
                baselineValueFormat?: Sheets.Schema.BaselineValueFormat | undefined;
                customFormatOptions?: Sheets.Schema.ChartCustomNumberFormatOptions | undefined;
                keyValueData?: Sheets.Schema.ChartData | undefined;
                keyValueFormat?: Sheets.Schema.KeyValueFormat | undefined;
                numberFormatSource?: "CHART_NUMBER_FORMAT_SOURCE_UNDEFINED" | "FROM_DATA" | "CUSTOM" | undefined;
                scaleFactor?: number | undefined;
            }
            interface SearchDeveloperMetadataRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
            }
            interface SearchDeveloperMetadataResponse {
                matchedDeveloperMetadata?: Sheets.Schema.MatchedDeveloperMetadata[] | undefined;
            }
            interface SetBasicFilterRequest {
                filter?: Sheets.Schema.BasicFilter | undefined;
            }
            interface SetDataValidationRequest {
                filteredRowsIncluded?: boolean | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                rule?: Sheets.Schema.DataValidationRule | undefined;
            }
            interface Sheet {
                bandedRanges?: Sheets.Schema.BandedRange[] | undefined;
                basicFilter?: Sheets.Schema.BasicFilter | undefined;
                charts?: Sheets.Schema.EmbeddedChart[] | undefined;
                columnGroups?: Sheets.Schema.DimensionGroup[] | undefined;
                commentAnchors?: Sheets.Schema.CommentAnchor[] | undefined;
                conditionalFormats?: Sheets.Schema.ConditionalFormatRule[] | undefined;
                data?: Sheets.Schema.GridData[] | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | undefined;
                filterViews?: Sheets.Schema.FilterView[] | undefined;
                merges?: Sheets.Schema.GridRange[] | undefined;
                properties?: Sheets.Schema.SheetProperties | undefined;
                protectedRanges?: Sheets.Schema.ProtectedRange[] | undefined;
                rowGroups?: Sheets.Schema.DimensionGroup[] | undefined;
                slicers?: Sheets.Schema.Slicer[] | undefined;
                tables?: Sheets.Schema.Table[] | undefined;
            }
            interface SheetProperties {
                dataSourceSheetProperties?: Sheets.Schema.DataSourceSheetProperties | undefined;
                gridProperties?: Sheets.Schema.GridProperties | undefined;
                hidden?: boolean | undefined;
                index?: number | undefined;
                rightToLeft?: boolean | undefined;
                sheetId?: number | undefined;
                sheetType?: "SHEET_TYPE_UNSPECIFIED" | "GRID" | "OBJECT" | "DATA_SOURCE" | undefined;
                tabColor?: Sheets.Schema.Color | undefined;
                tabColorStyle?: Sheets.Schema.ColorStyle | undefined;
                title?: string | undefined;
            }
            interface Slicer {
                position?: Sheets.Schema.EmbeddedObjectPosition | undefined;
                slicerId?: number | undefined;
                spec?: Sheets.Schema.SlicerSpec | undefined;
            }
            interface SlicerSpec {
                applyToPivotTables?: boolean | undefined;
                backgroundColor?: Sheets.Schema.Color | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                columnIndex?: number | undefined;
                dataRange?: Sheets.Schema.GridRange | undefined;
                filterCriteria?: Sheets.Schema.FilterCriteria | undefined;
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
                title?: string | undefined;
            }
            interface SortRangeRequest {
                range?: Sheets.Schema.GridRange | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | undefined;
            }
            interface SortSpec {
                backgroundColor?: Sheets.Schema.Color | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | undefined;
                dimensionIndex?: number | undefined;
                foregroundColor?: Sheets.Schema.Color | undefined;
                foregroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                sortOrder?: "SORT_ORDER_UNSPECIFIED" | "ASCENDING" | "DESCENDING" | undefined;
            }
            interface SourceAndDestination {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                fillLength?: number | undefined;
                source?: Sheets.Schema.GridRange | undefined;
            }
            interface Spreadsheet {
                comments?: Sheets.Schema.CommentThread[] | undefined;
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | undefined;
                dataSources?: Sheets.Schema.DataSource[] | undefined;
                dataSourceSchedules?: Sheets.Schema.DataSourceRefreshSchedule[] | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | undefined;
                namedRanges?: Sheets.Schema.NamedRange[] | undefined;
                properties?: Sheets.Schema.SpreadsheetProperties | undefined;
                sheets?: Sheets.Schema.Sheet[] | undefined;
                spreadsheetId?: string | undefined;
                spreadsheetUrl?: string | undefined;
            }
            interface SpreadsheetProperties {
                autoRecalc?: "RECALCULATION_INTERVAL_UNSPECIFIED" | "ON_CHANGE" | "MINUTE" | "HOUR" | undefined;
                defaultFormat?: Sheets.Schema.CellFormat | undefined;
                importFunctionsExternalUrlAccessAllowed?: boolean | undefined;
                iterativeCalculationSettings?: Sheets.Schema.IterativeCalculationSettings | undefined;
                locale?: string | undefined;
                spreadsheetTheme?: Sheets.Schema.SpreadsheetTheme | undefined;
                timeZone?: string | undefined;
                title?: string | undefined;
            }
            interface SpreadsheetTheme {
                primaryFontFamily?: string | undefined;
                themeColors?: Sheets.Schema.ThemeColorPair[] | undefined;
            }
            interface Table {
                columnProperties?: Sheets.Schema.TableColumnProperties[] | undefined;
                name?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                rowsProperties?: Sheets.Schema.TableRowsProperties | undefined;
                tableId?: string | undefined;
            }
            interface TableColumnDataValidationRule {
                condition?: Sheets.Schema.BooleanCondition | undefined;
            }
            interface TableColumnProperties {
                columnIndex?: number | undefined;
                columnName?: string | undefined;
                columnType?:
                    | "COLUMN_TYPE_UNSPECIFIED"
                    | "DOUBLE"
                    | "CURRENCY"
                    | "PERCENT"
                    | "DATE"
                    | "TIME"
                    | "DATE_TIME"
                    | "TEXT"
                    | "BOOLEAN"
                    | "DROPDOWN"
                    | "FILES_CHIP"
                    | "PEOPLE_CHIP"
                    | "FINANCE_CHIP"
                    | "PLACE_CHIP"
                    | "RATINGS_CHIP"
                    | undefined;
                dataValidationRule?: Sheets.Schema.TableColumnDataValidationRule | undefined;
            }
            interface TableRowsProperties {
                firstBandColorStyle?: Sheets.Schema.ColorStyle | undefined;
                footerColorStyle?: Sheets.Schema.ColorStyle | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | undefined;
                secondBandColorStyle?: Sheets.Schema.ColorStyle | undefined;
            }
            interface TextFormat {
                bold?: boolean | undefined;
                fontFamily?: string | undefined;
                fontSize?: number | undefined;
                foregroundColor?: Sheets.Schema.Color | undefined;
                foregroundColorStyle?: Sheets.Schema.ColorStyle | undefined;
                italic?: boolean | undefined;
                link?: Sheets.Schema.Link | undefined;
                strikethrough?: boolean | undefined;
                underline?: boolean | undefined;
            }
            interface TextFormatRun {
                format?: Sheets.Schema.TextFormat | undefined;
                startIndex?: number | undefined;
            }
            interface TextPosition {
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | undefined;
            }
            interface TextRotation {
                angle?: number | undefined;
                vertical?: boolean | undefined;
            }
            interface TextToColumnsRequest {
                delimiter?: string | undefined;
                delimiterType?:
                    | "DELIMITER_TYPE_UNSPECIFIED"
                    | "COMMA"
                    | "SEMICOLON"
                    | "PERIOD"
                    | "SPACE"
                    | "CUSTOM"
                    | "AUTODETECT"
                    | undefined;
                source?: Sheets.Schema.GridRange | undefined;
            }
            interface ThemeColorPair {
                color?: Sheets.Schema.ColorStyle | undefined;
                colorType?:
                    | "THEME_COLOR_TYPE_UNSPECIFIED"
                    | "TEXT"
                    | "BACKGROUND"
                    | "ACCENT1"
                    | "ACCENT2"
                    | "ACCENT3"
                    | "ACCENT4"
                    | "ACCENT5"
                    | "ACCENT6"
                    | "LINK"
                    | undefined;
            }
            interface TimeOfDay {
                hours?: number | undefined;
                minutes?: number | undefined;
                nanos?: number | undefined;
                seconds?: number | undefined;
            }
            interface TreemapChartColorScale {
                maxValueColor?: Sheets.Schema.Color | undefined;
                maxValueColorStyle?: Sheets.Schema.ColorStyle | undefined;
                midValueColor?: Sheets.Schema.Color | undefined;
                midValueColorStyle?: Sheets.Schema.ColorStyle | undefined;
                minValueColor?: Sheets.Schema.Color | undefined;
                minValueColorStyle?: Sheets.Schema.ColorStyle | undefined;
                noDataColor?: Sheets.Schema.Color | undefined;
                noDataColorStyle?: Sheets.Schema.ColorStyle | undefined;
            }
            interface TreemapChartSpec {
                colorData?: Sheets.Schema.ChartData | undefined;
                colorScale?: Sheets.Schema.TreemapChartColorScale | undefined;
                headerColor?: Sheets.Schema.Color | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | undefined;
                hideTooltips?: boolean | undefined;
                hintedLevels?: number | undefined;
                labels?: Sheets.Schema.ChartData | undefined;
                levels?: number | undefined;
                maxValue?: number | undefined;
                minValue?: number | undefined;
                parentLabels?: Sheets.Schema.ChartData | undefined;
                sizeData?: Sheets.Schema.ChartData | undefined;
                textFormat?: Sheets.Schema.TextFormat | undefined;
            }
            interface TrimWhitespaceRequest {
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface TrimWhitespaceResponse {
                cellsChangedCount?: number | undefined;
            }
            interface UnmergeCellsRequest {
                range?: Sheets.Schema.GridRange | undefined;
            }
            interface UpdateBandingRequest {
                bandedRange?: Sheets.Schema.BandedRange | undefined;
                fields?: string | undefined;
            }
            interface UpdateBordersRequest {
                bottom?: Sheets.Schema.Border | undefined;
                innerHorizontal?: Sheets.Schema.Border | undefined;
                innerVertical?: Sheets.Schema.Border | undefined;
                left?: Sheets.Schema.Border | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                right?: Sheets.Schema.Border | undefined;
                top?: Sheets.Schema.Border | undefined;
            }
            interface UpdateCellsRequest {
                fields?: string | undefined;
                range?: Sheets.Schema.GridRange | undefined;
                rows?: Sheets.Schema.RowData[] | undefined;
                start?: Sheets.Schema.GridCoordinate | undefined;
            }
            interface UpdateChartSpecRequest {
                chartId?: number | undefined;
                spec?: Sheets.Schema.ChartSpec | undefined;
            }
            interface UpdateCommentPostRequest {
                commentId?: string | undefined;
                content?: string | undefined;
                postId?: string | undefined;
            }
            interface UpdateConditionalFormatRuleRequest {
                index?: number | undefined;
                newIndex?: number | undefined;
                rule?: Sheets.Schema.ConditionalFormatRule | undefined;
                sheetId?: number | undefined;
            }
            interface UpdateConditionalFormatRuleResponse {
                newIndex?: number | undefined;
                newRule?: Sheets.Schema.ConditionalFormatRule | undefined;
                oldIndex?: number | undefined;
                oldRule?: Sheets.Schema.ConditionalFormatRule | undefined;
            }
            interface UpdateDataSourceRequest {
                dataSource?: Sheets.Schema.DataSource | undefined;
                fields?: string | undefined;
            }
            interface UpdateDataSourceResponse {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | undefined;
                dataSource?: Sheets.Schema.DataSource | undefined;
            }
            interface UpdateDeveloperMetadataRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata | undefined;
                fields?: string | undefined;
            }
            interface UpdateDeveloperMetadataResponse {
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | undefined;
            }
            interface UpdateDimensionGroupRequest {
                dimensionGroup?: Sheets.Schema.DimensionGroup | undefined;
                fields?: string | undefined;
            }
            interface UpdateDimensionPropertiesRequest {
                dataSourceSheetRange?: Sheets.Schema.DataSourceSheetDimensionRange | undefined;
                fields?: string | undefined;
                properties?: Sheets.Schema.DimensionProperties | undefined;
                range?: Sheets.Schema.DimensionRange | undefined;
            }
            interface UpdateEmbeddedObjectBorderRequest {
                border?: Sheets.Schema.EmbeddedObjectBorder | undefined;
                fields?: string | undefined;
                objectId?: number | undefined;
            }
            interface UpdateEmbeddedObjectPositionRequest {
                fields?: string | undefined;
                newPosition?: Sheets.Schema.EmbeddedObjectPosition | undefined;
                objectId?: number | undefined;
            }
            interface UpdateEmbeddedObjectPositionResponse {
                position?: Sheets.Schema.EmbeddedObjectPosition | undefined;
            }
            interface UpdateFilterViewRequest {
                fields?: string | undefined;
                filter?: Sheets.Schema.FilterView | undefined;
            }
            interface UpdateNamedRangeRequest {
                fields?: string | undefined;
                namedRange?: Sheets.Schema.NamedRange | undefined;
            }
            interface UpdateProtectedRangeRequest {
                fields?: string | undefined;
                protectedRange?: Sheets.Schema.ProtectedRange | undefined;
            }
            interface UpdateSheetPropertiesRequest {
                fields?: string | undefined;
                properties?: Sheets.Schema.SheetProperties | undefined;
            }
            interface UpdateSlicerSpecRequest {
                fields?: string | undefined;
                slicerId?: number | undefined;
                spec?: Sheets.Schema.SlicerSpec | undefined;
            }
            interface UpdateSpreadsheetPropertiesRequest {
                fields?: string | undefined;
                properties?: Sheets.Schema.SpreadsheetProperties | undefined;
            }
            interface UpdateTableRequest {
                fields?: string | undefined;
                table?: Sheets.Schema.Table | undefined;
            }
            interface UpdateValuesByDataFilterResponse {
                dataFilter?: Sheets.Schema.DataFilter | undefined;
                updatedCells?: number | undefined;
                updatedColumns?: number | undefined;
                updatedData?: Sheets.Schema.ValueRange | undefined;
                updatedRange?: string | undefined;
                updatedRows?: number | undefined;
            }
            interface UpdateValuesResponse {
                spreadsheetId?: string | undefined;
                updatedCells?: number | undefined;
                updatedColumns?: number | undefined;
                updatedData?: Sheets.Schema.ValueRange | undefined;
                updatedRange?: string | undefined;
                updatedRows?: number | undefined;
            }
            interface ValueRange {
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | undefined;
                range?: string | undefined;
                values?: Array<Array<any>> | undefined;
            }
            interface WaterfallChartColumnStyle {
                color?: Sheets.Schema.Color | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | undefined;
                label?: string | undefined;
            }
            interface WaterfallChartCustomSubtotal {
                dataIsSubtotal?: boolean | undefined;
                label?: string | undefined;
                subtotalIndex?: number | undefined;
            }
            interface WaterfallChartDomain {
                data?: Sheets.Schema.ChartData | undefined;
                reversed?: boolean | undefined;
            }
            interface WaterfallChartSeries {
                customSubtotals?: Sheets.Schema.WaterfallChartCustomSubtotal[] | undefined;
                data?: Sheets.Schema.ChartData | undefined;
                dataLabel?: Sheets.Schema.DataLabel | undefined;
                hideTrailingSubtotal?: boolean | undefined;
                negativeColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | undefined;
                positiveColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | undefined;
                subtotalColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | undefined;
            }
            interface WaterfallChartSpec {
                connectorLineStyle?: Sheets.Schema.LineStyle | undefined;
                domain?: Sheets.Schema.WaterfallChartDomain | undefined;
                firstValueIsTotal?: boolean | undefined;
                hideConnectorLines?: boolean | undefined;
                series?: Sheets.Schema.WaterfallChartSeries[] | undefined;
                stackedType?: "WATERFALL_STACKED_TYPE_UNSPECIFIED" | "STACKED" | "SEQUENTIAL" | undefined;
                totalDataLabel?: Sheets.Schema.DataLabel | undefined;
            }
        }
    }
    interface Sheets {
        Spreadsheets: Sheets.Collection.SpreadsheetsCollection;
        // Create a new instance of AddBandingRequest
        newAddBandingRequest(): Sheets.Schema.AddBandingRequest;
        // Create a new instance of AddChartRequest
        newAddChartRequest(): Sheets.Schema.AddChartRequest;
        // Create a new instance of AddCommentReplyRequest
        newAddCommentReplyRequest(): Sheets.Schema.AddCommentReplyRequest;
        // Create a new instance of AddConditionalFormatRuleRequest
        newAddConditionalFormatRuleRequest(): Sheets.Schema.AddConditionalFormatRuleRequest;
        // Create a new instance of AddDataSourceRequest
        newAddDataSourceRequest(): Sheets.Schema.AddDataSourceRequest;
        // Create a new instance of AddDimensionGroupRequest
        newAddDimensionGroupRequest(): Sheets.Schema.AddDimensionGroupRequest;
        // Create a new instance of AddFilterViewRequest
        newAddFilterViewRequest(): Sheets.Schema.AddFilterViewRequest;
        // Create a new instance of AddNamedRangeRequest
        newAddNamedRangeRequest(): Sheets.Schema.AddNamedRangeRequest;
        // Create a new instance of AddProtectedRangeRequest
        newAddProtectedRangeRequest(): Sheets.Schema.AddProtectedRangeRequest;
        // Create a new instance of AddSheetRequest
        newAddSheetRequest(): Sheets.Schema.AddSheetRequest;
        // Create a new instance of AddSlicerRequest
        newAddSlicerRequest(): Sheets.Schema.AddSlicerRequest;
        // Create a new instance of AddTableRequest
        newAddTableRequest(): Sheets.Schema.AddTableRequest;
        // Create a new instance of AppendCellsRequest
        newAppendCellsRequest(): Sheets.Schema.AppendCellsRequest;
        // Create a new instance of AppendDimensionRequest
        newAppendDimensionRequest(): Sheets.Schema.AppendDimensionRequest;
        // Create a new instance of AutoFillRequest
        newAutoFillRequest(): Sheets.Schema.AutoFillRequest;
        // Create a new instance of AutoResizeDimensionsRequest
        newAutoResizeDimensionsRequest(): Sheets.Schema.AutoResizeDimensionsRequest;
        // Create a new instance of BandedRange
        newBandedRange(): Sheets.Schema.BandedRange;
        // Create a new instance of BandingProperties
        newBandingProperties(): Sheets.Schema.BandingProperties;
        // Create a new instance of BaselineValueFormat
        newBaselineValueFormat(): Sheets.Schema.BaselineValueFormat;
        // Create a new instance of BasicChartAxis
        newBasicChartAxis(): Sheets.Schema.BasicChartAxis;
        // Create a new instance of BasicChartDomain
        newBasicChartDomain(): Sheets.Schema.BasicChartDomain;
        // Create a new instance of BasicChartSeries
        newBasicChartSeries(): Sheets.Schema.BasicChartSeries;
        // Create a new instance of BasicChartSpec
        newBasicChartSpec(): Sheets.Schema.BasicChartSpec;
        // Create a new instance of BasicFilter
        newBasicFilter(): Sheets.Schema.BasicFilter;
        // Create a new instance of BasicSeriesDataPointStyleOverride
        newBasicSeriesDataPointStyleOverride(): Sheets.Schema.BasicSeriesDataPointStyleOverride;
        // Create a new instance of BatchClearValuesByDataFilterRequest
        newBatchClearValuesByDataFilterRequest(): Sheets.Schema.BatchClearValuesByDataFilterRequest;
        // Create a new instance of BatchClearValuesRequest
        newBatchClearValuesRequest(): Sheets.Schema.BatchClearValuesRequest;
        // Create a new instance of BatchGetValuesByDataFilterRequest
        newBatchGetValuesByDataFilterRequest(): Sheets.Schema.BatchGetValuesByDataFilterRequest;
        // Create a new instance of BatchUpdateSpreadsheetRequest
        newBatchUpdateSpreadsheetRequest(): Sheets.Schema.BatchUpdateSpreadsheetRequest;
        // Create a new instance of BatchUpdateValuesByDataFilterRequest
        newBatchUpdateValuesByDataFilterRequest(): Sheets.Schema.BatchUpdateValuesByDataFilterRequest;
        // Create a new instance of BatchUpdateValuesRequest
        newBatchUpdateValuesRequest(): Sheets.Schema.BatchUpdateValuesRequest;
        // Create a new instance of BigQueryDataSourceSpec
        newBigQueryDataSourceSpec(): Sheets.Schema.BigQueryDataSourceSpec;
        // Create a new instance of BigQueryQuerySpec
        newBigQueryQuerySpec(): Sheets.Schema.BigQueryQuerySpec;
        // Create a new instance of BigQueryTableSpec
        newBigQueryTableSpec(): Sheets.Schema.BigQueryTableSpec;
        // Create a new instance of BooleanCondition
        newBooleanCondition(): Sheets.Schema.BooleanCondition;
        // Create a new instance of BooleanRule
        newBooleanRule(): Sheets.Schema.BooleanRule;
        // Create a new instance of Border
        newBorder(): Sheets.Schema.Border;
        // Create a new instance of Borders
        newBorders(): Sheets.Schema.Borders;
        // Create a new instance of BubbleChartSpec
        newBubbleChartSpec(): Sheets.Schema.BubbleChartSpec;
        // Create a new instance of CancelDataSourceRefreshRequest
        newCancelDataSourceRefreshRequest(): Sheets.Schema.CancelDataSourceRefreshRequest;
        // Create a new instance of CandlestickChartSpec
        newCandlestickChartSpec(): Sheets.Schema.CandlestickChartSpec;
        // Create a new instance of CandlestickData
        newCandlestickData(): Sheets.Schema.CandlestickData;
        // Create a new instance of CandlestickDomain
        newCandlestickDomain(): Sheets.Schema.CandlestickDomain;
        // Create a new instance of CandlestickSeries
        newCandlestickSeries(): Sheets.Schema.CandlestickSeries;
        // Create a new instance of CellData
        newCellData(): Sheets.Schema.CellData;
        // Create a new instance of CellFormat
        newCellFormat(): Sheets.Schema.CellFormat;
        // Create a new instance of ChartAxisViewWindowOptions
        newChartAxisViewWindowOptions(): Sheets.Schema.ChartAxisViewWindowOptions;
        // Create a new instance of ChartCustomNumberFormatOptions
        newChartCustomNumberFormatOptions(): Sheets.Schema.ChartCustomNumberFormatOptions;
        // Create a new instance of ChartData
        newChartData(): Sheets.Schema.ChartData;
        // Create a new instance of ChartDateTimeRule
        newChartDateTimeRule(): Sheets.Schema.ChartDateTimeRule;
        // Create a new instance of ChartGroupRule
        newChartGroupRule(): Sheets.Schema.ChartGroupRule;
        // Create a new instance of ChartHistogramRule
        newChartHistogramRule(): Sheets.Schema.ChartHistogramRule;
        // Create a new instance of ChartSourceRange
        newChartSourceRange(): Sheets.Schema.ChartSourceRange;
        // Create a new instance of ChartSpec
        newChartSpec(): Sheets.Schema.ChartSpec;
        // Create a new instance of Chip
        newChip(): Sheets.Schema.Chip;
        // Create a new instance of ChipRun
        newChipRun(): Sheets.Schema.ChipRun;
        // Create a new instance of ClearBasicFilterRequest
        newClearBasicFilterRequest(): Sheets.Schema.ClearBasicFilterRequest;
        // Create a new instance of ClearValuesRequest
        newClearValuesRequest(): Sheets.Schema.ClearValuesRequest;
        // Create a new instance of Color
        newColor(): Sheets.Schema.Color;
        // Create a new instance of ColorStyle
        newColorStyle(): Sheets.Schema.ColorStyle;
        // Create a new instance of CommentAnchor
        newCommentAnchor(): Sheets.Schema.CommentAnchor;
        // Create a new instance of CommentThread
        newCommentThread(): Sheets.Schema.CommentThread;
        // Create a new instance of ConditionValue
        newConditionValue(): Sheets.Schema.ConditionValue;
        // Create a new instance of ConditionalFormatRule
        newConditionalFormatRule(): Sheets.Schema.ConditionalFormatRule;
        // Create a new instance of CopyPasteRequest
        newCopyPasteRequest(): Sheets.Schema.CopyPasteRequest;
        // Create a new instance of CopySheetToAnotherSpreadsheetRequest
        newCopySheetToAnotherSpreadsheetRequest(): Sheets.Schema.CopySheetToAnotherSpreadsheetRequest;
        // Create a new instance of CreateDeveloperMetadataRequest
        newCreateDeveloperMetadataRequest(): Sheets.Schema.CreateDeveloperMetadataRequest;
        // Create a new instance of CutPasteRequest
        newCutPasteRequest(): Sheets.Schema.CutPasteRequest;
        // Create a new instance of DataExecutionStatus
        newDataExecutionStatus(): Sheets.Schema.DataExecutionStatus;
        // Create a new instance of DataFilter
        newDataFilter(): Sheets.Schema.DataFilter;
        // Create a new instance of DataFilterValueRange
        newDataFilterValueRange(): Sheets.Schema.DataFilterValueRange;
        // Create a new instance of DataLabel
        newDataLabel(): Sheets.Schema.DataLabel;
        // Create a new instance of DataSource
        newDataSource(): Sheets.Schema.DataSource;
        // Create a new instance of DataSourceChartProperties
        newDataSourceChartProperties(): Sheets.Schema.DataSourceChartProperties;
        // Create a new instance of DataSourceColumn
        newDataSourceColumn(): Sheets.Schema.DataSourceColumn;
        // Create a new instance of DataSourceColumnReference
        newDataSourceColumnReference(): Sheets.Schema.DataSourceColumnReference;
        // Create a new instance of DataSourceFormula
        newDataSourceFormula(): Sheets.Schema.DataSourceFormula;
        // Create a new instance of DataSourceObjectReference
        newDataSourceObjectReference(): Sheets.Schema.DataSourceObjectReference;
        // Create a new instance of DataSourceObjectReferences
        newDataSourceObjectReferences(): Sheets.Schema.DataSourceObjectReferences;
        // Create a new instance of DataSourceParameter
        newDataSourceParameter(): Sheets.Schema.DataSourceParameter;
        // Create a new instance of DataSourceRefreshDailySchedule
        newDataSourceRefreshDailySchedule(): Sheets.Schema.DataSourceRefreshDailySchedule;
        // Create a new instance of DataSourceRefreshMonthlySchedule
        newDataSourceRefreshMonthlySchedule(): Sheets.Schema.DataSourceRefreshMonthlySchedule;
        // Create a new instance of DataSourceRefreshSchedule
        newDataSourceRefreshSchedule(): Sheets.Schema.DataSourceRefreshSchedule;
        // Create a new instance of DataSourceRefreshWeeklySchedule
        newDataSourceRefreshWeeklySchedule(): Sheets.Schema.DataSourceRefreshWeeklySchedule;
        // Create a new instance of DataSourceSheetDimensionRange
        newDataSourceSheetDimensionRange(): Sheets.Schema.DataSourceSheetDimensionRange;
        // Create a new instance of DataSourceSheetProperties
        newDataSourceSheetProperties(): Sheets.Schema.DataSourceSheetProperties;
        // Create a new instance of DataSourceSpec
        newDataSourceSpec(): Sheets.Schema.DataSourceSpec;
        // Create a new instance of DataSourceTable
        newDataSourceTable(): Sheets.Schema.DataSourceTable;
        // Create a new instance of DataValidationRule
        newDataValidationRule(): Sheets.Schema.DataValidationRule;
        // Create a new instance of DateTimeRule
        newDateTimeRule(): Sheets.Schema.DateTimeRule;
        // Create a new instance of DeleteBandingRequest
        newDeleteBandingRequest(): Sheets.Schema.DeleteBandingRequest;
        // Create a new instance of DeleteCommentReplyRequest
        newDeleteCommentReplyRequest(): Sheets.Schema.DeleteCommentReplyRequest;
        // Create a new instance of DeleteCommentRequest
        newDeleteCommentRequest(): Sheets.Schema.DeleteCommentRequest;
        // Create a new instance of DeleteConditionalFormatRuleRequest
        newDeleteConditionalFormatRuleRequest(): Sheets.Schema.DeleteConditionalFormatRuleRequest;
        // Create a new instance of DeleteDataSourceRequest
        newDeleteDataSourceRequest(): Sheets.Schema.DeleteDataSourceRequest;
        // Create a new instance of DeleteDeveloperMetadataRequest
        newDeleteDeveloperMetadataRequest(): Sheets.Schema.DeleteDeveloperMetadataRequest;
        // Create a new instance of DeleteDimensionGroupRequest
        newDeleteDimensionGroupRequest(): Sheets.Schema.DeleteDimensionGroupRequest;
        // Create a new instance of DeleteDimensionRequest
        newDeleteDimensionRequest(): Sheets.Schema.DeleteDimensionRequest;
        // Create a new instance of DeleteDuplicatesRequest
        newDeleteDuplicatesRequest(): Sheets.Schema.DeleteDuplicatesRequest;
        // Create a new instance of DeleteEmbeddedObjectRequest
        newDeleteEmbeddedObjectRequest(): Sheets.Schema.DeleteEmbeddedObjectRequest;
        // Create a new instance of DeleteFilterViewRequest
        newDeleteFilterViewRequest(): Sheets.Schema.DeleteFilterViewRequest;
        // Create a new instance of DeleteNamedRangeRequest
        newDeleteNamedRangeRequest(): Sheets.Schema.DeleteNamedRangeRequest;
        // Create a new instance of DeleteProtectedRangeRequest
        newDeleteProtectedRangeRequest(): Sheets.Schema.DeleteProtectedRangeRequest;
        // Create a new instance of DeleteRangeRequest
        newDeleteRangeRequest(): Sheets.Schema.DeleteRangeRequest;
        // Create a new instance of DeleteSheetRequest
        newDeleteSheetRequest(): Sheets.Schema.DeleteSheetRequest;
        // Create a new instance of DeleteTableRequest
        newDeleteTableRequest(): Sheets.Schema.DeleteTableRequest;
        // Create a new instance of DeveloperMetadata
        newDeveloperMetadata(): Sheets.Schema.DeveloperMetadata;
        // Create a new instance of DeveloperMetadataLocation
        newDeveloperMetadataLocation(): Sheets.Schema.DeveloperMetadataLocation;
        // Create a new instance of DeveloperMetadataLookup
        newDeveloperMetadataLookup(): Sheets.Schema.DeveloperMetadataLookup;
        // Create a new instance of DimensionGroup
        newDimensionGroup(): Sheets.Schema.DimensionGroup;
        // Create a new instance of DimensionProperties
        newDimensionProperties(): Sheets.Schema.DimensionProperties;
        // Create a new instance of DimensionRange
        newDimensionRange(): Sheets.Schema.DimensionRange;
        // Create a new instance of DuplicateFilterViewRequest
        newDuplicateFilterViewRequest(): Sheets.Schema.DuplicateFilterViewRequest;
        // Create a new instance of DuplicateSheetRequest
        newDuplicateSheetRequest(): Sheets.Schema.DuplicateSheetRequest;
        // Create a new instance of Editors
        newEditors(): Sheets.Schema.Editors;
        // Create a new instance of EmbeddedChart
        newEmbeddedChart(): Sheets.Schema.EmbeddedChart;
        // Create a new instance of EmbeddedObjectBorder
        newEmbeddedObjectBorder(): Sheets.Schema.EmbeddedObjectBorder;
        // Create a new instance of EmbeddedObjectPosition
        newEmbeddedObjectPosition(): Sheets.Schema.EmbeddedObjectPosition;
        // Create a new instance of ErrorValue
        newErrorValue(): Sheets.Schema.ErrorValue;
        // Create a new instance of ExtendedValue
        newExtendedValue(): Sheets.Schema.ExtendedValue;
        // Create a new instance of FilterCriteria
        newFilterCriteria(): Sheets.Schema.FilterCriteria;
        // Create a new instance of FilterSpec
        newFilterSpec(): Sheets.Schema.FilterSpec;
        // Create a new instance of FilterView
        newFilterView(): Sheets.Schema.FilterView;
        // Create a new instance of FindReplaceRequest
        newFindReplaceRequest(): Sheets.Schema.FindReplaceRequest;
        // Create a new instance of GetSpreadsheetByDataFilterRequest
        newGetSpreadsheetByDataFilterRequest(): Sheets.Schema.GetSpreadsheetByDataFilterRequest;
        // Create a new instance of GradientRule
        newGradientRule(): Sheets.Schema.GradientRule;
        // Create a new instance of GridCoordinate
        newGridCoordinate(): Sheets.Schema.GridCoordinate;
        // Create a new instance of GridData
        newGridData(): Sheets.Schema.GridData;
        // Create a new instance of GridProperties
        newGridProperties(): Sheets.Schema.GridProperties;
        // Create a new instance of GridRange
        newGridRange(): Sheets.Schema.GridRange;
        // Create a new instance of HistogramChartSpec
        newHistogramChartSpec(): Sheets.Schema.HistogramChartSpec;
        // Create a new instance of HistogramRule
        newHistogramRule(): Sheets.Schema.HistogramRule;
        // Create a new instance of HistogramSeries
        newHistogramSeries(): Sheets.Schema.HistogramSeries;
        // Create a new instance of InsertCommentRequest
        newInsertCommentRequest(): Sheets.Schema.InsertCommentRequest;
        // Create a new instance of InsertDimensionRequest
        newInsertDimensionRequest(): Sheets.Schema.InsertDimensionRequest;
        // Create a new instance of InsertRangeRequest
        newInsertRangeRequest(): Sheets.Schema.InsertRangeRequest;
        // Create a new instance of InterpolationPoint
        newInterpolationPoint(): Sheets.Schema.InterpolationPoint;
        // Create a new instance of Interval
        newInterval(): Sheets.Schema.Interval;
        // Create a new instance of IterativeCalculationSettings
        newIterativeCalculationSettings(): Sheets.Schema.IterativeCalculationSettings;
        // Create a new instance of KeyValueFormat
        newKeyValueFormat(): Sheets.Schema.KeyValueFormat;
        // Create a new instance of LineStyle
        newLineStyle(): Sheets.Schema.LineStyle;
        // Create a new instance of Link
        newLink(): Sheets.Schema.Link;
        // Create a new instance of LookerDataSourceSpec
        newLookerDataSourceSpec(): Sheets.Schema.LookerDataSourceSpec;
        // Create a new instance of ManualRule
        newManualRule(): Sheets.Schema.ManualRule;
        // Create a new instance of ManualRuleGroup
        newManualRuleGroup(): Sheets.Schema.ManualRuleGroup;
        // Create a new instance of MergeCellsRequest
        newMergeCellsRequest(): Sheets.Schema.MergeCellsRequest;
        // Create a new instance of MoveDimensionRequest
        newMoveDimensionRequest(): Sheets.Schema.MoveDimensionRequest;
        // Create a new instance of NamedRange
        newNamedRange(): Sheets.Schema.NamedRange;
        // Create a new instance of NumberFormat
        newNumberFormat(): Sheets.Schema.NumberFormat;
        // Create a new instance of OrgChartSpec
        newOrgChartSpec(): Sheets.Schema.OrgChartSpec;
        // Create a new instance of OverlayPosition
        newOverlayPosition(): Sheets.Schema.OverlayPosition;
        // Create a new instance of Padding
        newPadding(): Sheets.Schema.Padding;
        // Create a new instance of PasteDataRequest
        newPasteDataRequest(): Sheets.Schema.PasteDataRequest;
        // Create a new instance of PersonProperties
        newPersonProperties(): Sheets.Schema.PersonProperties;
        // Create a new instance of PieChartSpec
        newPieChartSpec(): Sheets.Schema.PieChartSpec;
        // Create a new instance of PivotFilterCriteria
        newPivotFilterCriteria(): Sheets.Schema.PivotFilterCriteria;
        // Create a new instance of PivotFilterSpec
        newPivotFilterSpec(): Sheets.Schema.PivotFilterSpec;
        // Create a new instance of PivotGroup
        newPivotGroup(): Sheets.Schema.PivotGroup;
        // Create a new instance of PivotGroupLimit
        newPivotGroupLimit(): Sheets.Schema.PivotGroupLimit;
        // Create a new instance of PivotGroupRule
        newPivotGroupRule(): Sheets.Schema.PivotGroupRule;
        // Create a new instance of PivotGroupSortValueBucket
        newPivotGroupSortValueBucket(): Sheets.Schema.PivotGroupSortValueBucket;
        // Create a new instance of PivotGroupValueMetadata
        newPivotGroupValueMetadata(): Sheets.Schema.PivotGroupValueMetadata;
        // Create a new instance of PivotTable
        newPivotTable(): Sheets.Schema.PivotTable;
        // Create a new instance of PivotValue
        newPivotValue(): Sheets.Schema.PivotValue;
        // Create a new instance of PointStyle
        newPointStyle(): Sheets.Schema.PointStyle;
        // Create a new instance of Post
        newPost(): Sheets.Schema.Post;
        // Create a new instance of PostAuthor
        newPostAuthor(): Sheets.Schema.PostAuthor;
        // Create a new instance of ProtectedRange
        newProtectedRange(): Sheets.Schema.ProtectedRange;
        // Create a new instance of RandomizeRangeRequest
        newRandomizeRangeRequest(): Sheets.Schema.RandomizeRangeRequest;
        // Create a new instance of RefreshDataSourceRequest
        newRefreshDataSourceRequest(): Sheets.Schema.RefreshDataSourceRequest;
        // Create a new instance of RepeatCellRequest
        newRepeatCellRequest(): Sheets.Schema.RepeatCellRequest;
        // Create a new instance of Request
        newRequest(): Sheets.Schema.Request;
        // Create a new instance of RichLinkProperties
        newRichLinkProperties(): Sheets.Schema.RichLinkProperties;
        // Create a new instance of RowData
        newRowData(): Sheets.Schema.RowData;
        // Create a new instance of ScorecardChartSpec
        newScorecardChartSpec(): Sheets.Schema.ScorecardChartSpec;
        // Create a new instance of SearchDeveloperMetadataRequest
        newSearchDeveloperMetadataRequest(): Sheets.Schema.SearchDeveloperMetadataRequest;
        // Create a new instance of SetBasicFilterRequest
        newSetBasicFilterRequest(): Sheets.Schema.SetBasicFilterRequest;
        // Create a new instance of SetDataValidationRequest
        newSetDataValidationRequest(): Sheets.Schema.SetDataValidationRequest;
        // Create a new instance of Sheet
        newSheet(): Sheets.Schema.Sheet;
        // Create a new instance of SheetProperties
        newSheetProperties(): Sheets.Schema.SheetProperties;
        // Create a new instance of Slicer
        newSlicer(): Sheets.Schema.Slicer;
        // Create a new instance of SlicerSpec
        newSlicerSpec(): Sheets.Schema.SlicerSpec;
        // Create a new instance of SortRangeRequest
        newSortRangeRequest(): Sheets.Schema.SortRangeRequest;
        // Create a new instance of SortSpec
        newSortSpec(): Sheets.Schema.SortSpec;
        // Create a new instance of SourceAndDestination
        newSourceAndDestination(): Sheets.Schema.SourceAndDestination;
        // Create a new instance of Spreadsheet
        newSpreadsheet(): Sheets.Schema.Spreadsheet;
        // Create a new instance of SpreadsheetProperties
        newSpreadsheetProperties(): Sheets.Schema.SpreadsheetProperties;
        // Create a new instance of SpreadsheetTheme
        newSpreadsheetTheme(): Sheets.Schema.SpreadsheetTheme;
        // Create a new instance of Table
        newTable(): Sheets.Schema.Table;
        // Create a new instance of TableColumnDataValidationRule
        newTableColumnDataValidationRule(): Sheets.Schema.TableColumnDataValidationRule;
        // Create a new instance of TableColumnProperties
        newTableColumnProperties(): Sheets.Schema.TableColumnProperties;
        // Create a new instance of TableRowsProperties
        newTableRowsProperties(): Sheets.Schema.TableRowsProperties;
        // Create a new instance of TextFormat
        newTextFormat(): Sheets.Schema.TextFormat;
        // Create a new instance of TextFormatRun
        newTextFormatRun(): Sheets.Schema.TextFormatRun;
        // Create a new instance of TextPosition
        newTextPosition(): Sheets.Schema.TextPosition;
        // Create a new instance of TextRotation
        newTextRotation(): Sheets.Schema.TextRotation;
        // Create a new instance of TextToColumnsRequest
        newTextToColumnsRequest(): Sheets.Schema.TextToColumnsRequest;
        // Create a new instance of ThemeColorPair
        newThemeColorPair(): Sheets.Schema.ThemeColorPair;
        // Create a new instance of TimeOfDay
        newTimeOfDay(): Sheets.Schema.TimeOfDay;
        // Create a new instance of TreemapChartColorScale
        newTreemapChartColorScale(): Sheets.Schema.TreemapChartColorScale;
        // Create a new instance of TreemapChartSpec
        newTreemapChartSpec(): Sheets.Schema.TreemapChartSpec;
        // Create a new instance of TrimWhitespaceRequest
        newTrimWhitespaceRequest(): Sheets.Schema.TrimWhitespaceRequest;
        // Create a new instance of UnmergeCellsRequest
        newUnmergeCellsRequest(): Sheets.Schema.UnmergeCellsRequest;
        // Create a new instance of UpdateBandingRequest
        newUpdateBandingRequest(): Sheets.Schema.UpdateBandingRequest;
        // Create a new instance of UpdateBordersRequest
        newUpdateBordersRequest(): Sheets.Schema.UpdateBordersRequest;
        // Create a new instance of UpdateCellsRequest
        newUpdateCellsRequest(): Sheets.Schema.UpdateCellsRequest;
        // Create a new instance of UpdateChartSpecRequest
        newUpdateChartSpecRequest(): Sheets.Schema.UpdateChartSpecRequest;
        // Create a new instance of UpdateCommentPostRequest
        newUpdateCommentPostRequest(): Sheets.Schema.UpdateCommentPostRequest;
        // Create a new instance of UpdateConditionalFormatRuleRequest
        newUpdateConditionalFormatRuleRequest(): Sheets.Schema.UpdateConditionalFormatRuleRequest;
        // Create a new instance of UpdateDataSourceRequest
        newUpdateDataSourceRequest(): Sheets.Schema.UpdateDataSourceRequest;
        // Create a new instance of UpdateDeveloperMetadataRequest
        newUpdateDeveloperMetadataRequest(): Sheets.Schema.UpdateDeveloperMetadataRequest;
        // Create a new instance of UpdateDimensionGroupRequest
        newUpdateDimensionGroupRequest(): Sheets.Schema.UpdateDimensionGroupRequest;
        // Create a new instance of UpdateDimensionPropertiesRequest
        newUpdateDimensionPropertiesRequest(): Sheets.Schema.UpdateDimensionPropertiesRequest;
        // Create a new instance of UpdateEmbeddedObjectBorderRequest
        newUpdateEmbeddedObjectBorderRequest(): Sheets.Schema.UpdateEmbeddedObjectBorderRequest;
        // Create a new instance of UpdateEmbeddedObjectPositionRequest
        newUpdateEmbeddedObjectPositionRequest(): Sheets.Schema.UpdateEmbeddedObjectPositionRequest;
        // Create a new instance of UpdateFilterViewRequest
        newUpdateFilterViewRequest(): Sheets.Schema.UpdateFilterViewRequest;
        // Create a new instance of UpdateNamedRangeRequest
        newUpdateNamedRangeRequest(): Sheets.Schema.UpdateNamedRangeRequest;
        // Create a new instance of UpdateProtectedRangeRequest
        newUpdateProtectedRangeRequest(): Sheets.Schema.UpdateProtectedRangeRequest;
        // Create a new instance of UpdateSheetPropertiesRequest
        newUpdateSheetPropertiesRequest(): Sheets.Schema.UpdateSheetPropertiesRequest;
        // Create a new instance of UpdateSlicerSpecRequest
        newUpdateSlicerSpecRequest(): Sheets.Schema.UpdateSlicerSpecRequest;
        // Create a new instance of UpdateSpreadsheetPropertiesRequest
        newUpdateSpreadsheetPropertiesRequest(): Sheets.Schema.UpdateSpreadsheetPropertiesRequest;
        // Create a new instance of UpdateTableRequest
        newUpdateTableRequest(): Sheets.Schema.UpdateTableRequest;
        // Create a new instance of ValueRange
        newValueRange(): Sheets.Schema.ValueRange;
        // Create a new instance of WaterfallChartColumnStyle
        newWaterfallChartColumnStyle(): Sheets.Schema.WaterfallChartColumnStyle;
        // Create a new instance of WaterfallChartCustomSubtotal
        newWaterfallChartCustomSubtotal(): Sheets.Schema.WaterfallChartCustomSubtotal;
        // Create a new instance of WaterfallChartDomain
        newWaterfallChartDomain(): Sheets.Schema.WaterfallChartDomain;
        // Create a new instance of WaterfallChartSeries
        newWaterfallChartSeries(): Sheets.Schema.WaterfallChartSeries;
        // Create a new instance of WaterfallChartSpec
        newWaterfallChartSpec(): Sheets.Schema.WaterfallChartSpec;
    }
}

/**
 * The `Sheets` advanced service must be enabled.
 */
declare var Sheets: GoogleAppsScript.Sheets | undefined;
