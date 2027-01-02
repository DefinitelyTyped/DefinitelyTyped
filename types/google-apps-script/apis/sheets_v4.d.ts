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
                        args?: GoogleAppsScript.StandardParameters & {
                            includeValuesInResponse?: boolean | null | undefined;
                            insertDataOption?: "OVERWRITE" | "INSERT_ROWS" | null | undefined;
                            responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                            responseValueRenderOption?:
                                | "FORMATTED_VALUE"
                                | "UNFORMATTED_VALUE"
                                | "FORMULA"
                                | null
                                | undefined;
                            valueInputOption?:
                                | "INPUT_VALUE_OPTION_UNSPECIFIED"
                                | "RAW"
                                | "USER_ENTERED"
                                | null
                                | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                            majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                            ranges?: Array<string> | null | undefined;
                            valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | null | undefined;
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
                        args?: GoogleAppsScript.StandardParameters & {
                            dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                            majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                            valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | null | undefined;
                        },
                    ): Sheets.Schema.ValueRange;
                    update(
                        $resource: Sheets.Schema.ValueRange,
                        spreadsheetId: string,
                        range: string,
                        args?: GoogleAppsScript.StandardParameters & {
                            includeValuesInResponse?: boolean | null | undefined;
                            responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                            responseValueRenderOption?:
                                | "FORMATTED_VALUE"
                                | "UNFORMATTED_VALUE"
                                | "FORMULA"
                                | null
                                | undefined;
                            valueInputOption?:
                                | "INPUT_VALUE_OPTION_UNSPECIFIED"
                                | "RAW"
                                | "USER_ENTERED"
                                | null
                                | undefined;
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
                    args?: GoogleAppsScript.StandardParameters & {
                        commentsViewMode?:
                            | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                            | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                            | "COMMENTS_VIEW_MODE_OMITTED"
                            | "COMMENTS_VIEW_MODE_INCLUDED"
                            | null
                            | undefined;
                        excludeTablesInBandedRanges?: boolean | null | undefined;
                        includeGridData?: boolean | null | undefined;
                        ranges?: Array<string> | null | undefined;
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
                bandedRange?: Sheets.Schema.BandedRange | null | undefined;
            }
            interface AddBandingResponse {
                bandedRange?: Sheets.Schema.BandedRange | null | undefined;
            }
            interface AddChartRequest {
                chart?: Sheets.Schema.EmbeddedChart | null | undefined;
            }
            interface AddChartResponse {
                chart?: Sheets.Schema.EmbeddedChart | null | undefined;
            }
            interface AddCommentReplyRequest {
                commentId?: string | null | undefined;
                post?: Sheets.Schema.Post | null | undefined;
            }
            interface AddCommentReplyResponse {
                post?: Sheets.Schema.Post | null | undefined;
            }
            interface AddConditionalFormatRuleRequest {
                index?: number | null | undefined;
                rule?: Sheets.Schema.ConditionalFormatRule | null | undefined;
            }
            interface AddDataSourceRequest {
                dataSource?: Sheets.Schema.DataSource | null | undefined;
            }
            interface AddDataSourceResponse {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSource?: Sheets.Schema.DataSource | null | undefined;
            }
            interface AddDimensionGroupRequest {
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface AddDimensionGroupResponse {
                dimensionGroups?: Sheets.Schema.DimensionGroup[] | null | undefined;
            }
            interface AddFilterViewRequest {
                filter?: Sheets.Schema.FilterView | null | undefined;
            }
            interface AddFilterViewResponse {
                filter?: Sheets.Schema.FilterView | null | undefined;
            }
            interface AddNamedRangeRequest {
                namedRange?: Sheets.Schema.NamedRange | null | undefined;
            }
            interface AddNamedRangeResponse {
                namedRange?: Sheets.Schema.NamedRange | null | undefined;
            }
            interface AddProtectedRangeRequest {
                protectedRange?: Sheets.Schema.ProtectedRange | null | undefined;
            }
            interface AddProtectedRangeResponse {
                protectedRange?: Sheets.Schema.ProtectedRange | null | undefined;
            }
            interface AddSheetRequest {
                properties?: Sheets.Schema.SheetProperties | null | undefined;
            }
            interface AddSheetResponse {
                properties?: Sheets.Schema.SheetProperties | null | undefined;
            }
            interface AddSlicerRequest {
                slicer?: Sheets.Schema.Slicer | null | undefined;
            }
            interface AddSlicerResponse {
                slicer?: Sheets.Schema.Slicer | null | undefined;
            }
            interface AddTableRequest {
                table?: Sheets.Schema.Table | null | undefined;
            }
            interface AddTableResponse {
                table?: Sheets.Schema.Table | null | undefined;
            }
            interface AppendCellsRequest {
                fields?: string | null | undefined;
                rows?: Sheets.Schema.RowData[] | null | undefined;
                sheetId?: number | null | undefined;
                tableId?: string | null | undefined;
            }
            interface AppendDimensionRequest {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                length?: number | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface AppendValuesResponse {
                spreadsheetId?: string | null | undefined;
                tableRange?: string | null | undefined;
                updates?: Sheets.Schema.UpdateValuesResponse | null | undefined;
            }
            interface AutoFillRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
                sourceAndDestination?: Sheets.Schema.SourceAndDestination | null | undefined;
                useAlternateSeries?: boolean | null | undefined;
            }
            interface AutoResizeDimensionsRequest {
                dataSourceSheetDimensions?: Sheets.Schema.DataSourceSheetDimensionRange | null | undefined;
                dimensions?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface BandedRange {
                bandedRangeId?: number | null | undefined;
                bandedRangeReference?: string | null | undefined;
                columnProperties?: Sheets.Schema.BandingProperties | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                rowProperties?: Sheets.Schema.BandingProperties | null | undefined;
            }
            interface BandingProperties {
                firstBandColor?: Sheets.Schema.Color | null | undefined;
                firstBandColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                footerColor?: Sheets.Schema.Color | null | undefined;
                footerColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                headerColor?: Sheets.Schema.Color | null | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                secondBandColor?: Sheets.Schema.Color | null | undefined;
                secondBandColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
            }
            interface BaselineValueFormat {
                comparisonType?:
                    | "COMPARISON_TYPE_UNDEFINED"
                    | "ABSOLUTE_DIFFERENCE"
                    | "PERCENTAGE_DIFFERENCE"
                    | null
                    | undefined;
                description?: string | null | undefined;
                negativeColor?: Sheets.Schema.Color | null | undefined;
                negativeColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                position?: Sheets.Schema.TextPosition | null | undefined;
                positiveColor?: Sheets.Schema.Color | null | undefined;
                positiveColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
            }
            interface BasicChartAxis {
                format?: Sheets.Schema.TextFormat | null | undefined;
                position?:
                    | "BASIC_CHART_AXIS_POSITION_UNSPECIFIED"
                    | "BOTTOM_AXIS"
                    | "LEFT_AXIS"
                    | "RIGHT_AXIS"
                    | null
                    | undefined;
                title?: string | null | undefined;
                titleTextPosition?: Sheets.Schema.TextPosition | null | undefined;
                viewWindowOptions?: Sheets.Schema.ChartAxisViewWindowOptions | null | undefined;
            }
            interface BasicChartDomain {
                domain?: Sheets.Schema.ChartData | null | undefined;
                reversed?: boolean | null | undefined;
            }
            interface BasicChartSeries {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                dataLabel?: Sheets.Schema.DataLabel | null | undefined;
                lineStyle?: Sheets.Schema.LineStyle | null | undefined;
                pointStyle?: Sheets.Schema.PointStyle | null | undefined;
                series?: Sheets.Schema.ChartData | null | undefined;
                styleOverrides?: Sheets.Schema.BasicSeriesDataPointStyleOverride[] | null | undefined;
                targetAxis?:
                    | "BASIC_CHART_AXIS_POSITION_UNSPECIFIED"
                    | "BOTTOM_AXIS"
                    | "LEFT_AXIS"
                    | "RIGHT_AXIS"
                    | null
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
                    | null
                    | undefined;
            }
            interface BasicChartSpec {
                axis?: Sheets.Schema.BasicChartAxis[] | null | undefined;
                chartType?:
                    | "BASIC_CHART_TYPE_UNSPECIFIED"
                    | "BAR"
                    | "LINE"
                    | "AREA"
                    | "COLUMN"
                    | "SCATTER"
                    | "COMBO"
                    | "STEPPED_AREA"
                    | null
                    | undefined;
                compareMode?: "BASIC_CHART_COMPARE_MODE_UNSPECIFIED" | "DATUM" | "CATEGORY" | null | undefined;
                domains?: Sheets.Schema.BasicChartDomain[] | null | undefined;
                headerCount?: number | null | undefined;
                interpolateNulls?: boolean | null | undefined;
                legendPosition?:
                    | "BASIC_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | null
                    | undefined;
                lineSmoothing?: boolean | null | undefined;
                series?: Sheets.Schema.BasicChartSeries[] | null | undefined;
                stackedType?:
                    | "BASIC_CHART_STACKED_TYPE_UNSPECIFIED"
                    | "NOT_STACKED"
                    | "STACKED"
                    | "PERCENT_STACKED"
                    | null
                    | undefined;
                threeDimensional?: boolean | null | undefined;
                totalDataLabel?: Sheets.Schema.DataLabel | null | undefined;
            }
            interface BasicFilter {
                criteria?: Record<string, Sheets.Schema.FilterCriteria> | null | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | null | undefined;
                tableId?: string | null | undefined;
            }
            interface BasicSeriesDataPointStyleOverride {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                index?: number | null | undefined;
                pointStyle?: Sheets.Schema.PointStyle | null | undefined;
            }
            interface BatchClearValuesByDataFilterRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
            }
            interface BatchClearValuesByDataFilterResponse {
                clearedRanges?: Array<string> | null | undefined;
                spreadsheetId?: string | null | undefined;
            }
            interface BatchClearValuesRequest {
                ranges?: Array<string> | null | undefined;
            }
            interface BatchClearValuesResponse {
                clearedRanges?: Array<string> | null | undefined;
                spreadsheetId?: string | null | undefined;
            }
            interface BatchGetValuesByDataFilterRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
                dateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                valueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | null | undefined;
            }
            interface BatchGetValuesByDataFilterResponse {
                spreadsheetId?: string | null | undefined;
                valueRanges?: Sheets.Schema.MatchedValueRange[] | null | undefined;
            }
            interface BatchGetValuesResponse {
                spreadsheetId?: string | null | undefined;
                valueRanges?: Sheets.Schema.ValueRange[] | null | undefined;
            }
            interface BatchUpdateSpreadsheetRequest {
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | null
                    | undefined;
                includeSpreadsheetInResponse?: boolean | null | undefined;
                requests?: Sheets.Schema.Request[] | null | undefined;
                responseIncludeGridData?: boolean | null | undefined;
                responseRanges?: Array<string> | null | undefined;
            }
            interface BatchUpdateSpreadsheetResponse {
                commentUpdateState?:
                    | "COMMENT_UPDATE_STATE_UNSPECIFIED"
                    | "NO_UPDATES_REQUESTED"
                    | "ALL_SAVED"
                    | "ALL_FAILED_UNKNOWN_REASON"
                    | null
                    | undefined;
                replies?: Sheets.Schema.Response[] | null | undefined;
                spreadsheetId?: string | null | undefined;
                updatedSpreadsheet?: Sheets.Schema.Spreadsheet | null | undefined;
            }
            interface BatchUpdateValuesByDataFilterRequest {
                data?: Sheets.Schema.DataFilterValueRange[] | null | undefined;
                includeValuesInResponse?: boolean | null | undefined;
                responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | null | undefined;
                valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | null | undefined;
            }
            interface BatchUpdateValuesByDataFilterResponse {
                responses?: Sheets.Schema.UpdateValuesByDataFilterResponse[] | null | undefined;
                spreadsheetId?: string | null | undefined;
                totalUpdatedCells?: number | null | undefined;
                totalUpdatedColumns?: number | null | undefined;
                totalUpdatedRows?: number | null | undefined;
                totalUpdatedSheets?: number | null | undefined;
            }
            interface BatchUpdateValuesRequest {
                data?: Sheets.Schema.ValueRange[] | null | undefined;
                includeValuesInResponse?: boolean | null | undefined;
                responseDateTimeRenderOption?: "SERIAL_NUMBER" | "FORMATTED_STRING" | null | undefined;
                responseValueRenderOption?: "FORMATTED_VALUE" | "UNFORMATTED_VALUE" | "FORMULA" | null | undefined;
                valueInputOption?: "INPUT_VALUE_OPTION_UNSPECIFIED" | "RAW" | "USER_ENTERED" | null | undefined;
            }
            interface BatchUpdateValuesResponse {
                responses?: Sheets.Schema.UpdateValuesResponse[] | null | undefined;
                spreadsheetId?: string | null | undefined;
                totalUpdatedCells?: number | null | undefined;
                totalUpdatedColumns?: number | null | undefined;
                totalUpdatedRows?: number | null | undefined;
                totalUpdatedSheets?: number | null | undefined;
            }
            interface BigQueryDataSourceSpec {
                projectId?: string | null | undefined;
                querySpec?: Sheets.Schema.BigQueryQuerySpec | null | undefined;
                tableSpec?: Sheets.Schema.BigQueryTableSpec | null | undefined;
            }
            interface BigQueryQuerySpec {
                rawQuery?: string | null | undefined;
            }
            interface BigQueryTableSpec {
                datasetId?: string | null | undefined;
                tableId?: string | null | undefined;
                tableProjectId?: string | null | undefined;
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
                    | null
                    | undefined;
                values?: Sheets.Schema.ConditionValue[] | null | undefined;
            }
            interface BooleanRule {
                condition?: Sheets.Schema.BooleanCondition | null | undefined;
                format?: Sheets.Schema.CellFormat | null | undefined;
            }
            interface Border {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                style?:
                    | "STYLE_UNSPECIFIED"
                    | "DOTTED"
                    | "DASHED"
                    | "SOLID"
                    | "SOLID_MEDIUM"
                    | "SOLID_THICK"
                    | "NONE"
                    | "DOUBLE"
                    | null
                    | undefined;
                width?: number | null | undefined;
            }
            interface Borders {
                bottom?: Sheets.Schema.Border | null | undefined;
                left?: Sheets.Schema.Border | null | undefined;
                right?: Sheets.Schema.Border | null | undefined;
                top?: Sheets.Schema.Border | null | undefined;
            }
            interface BubbleChartSpec {
                bubbleBorderColor?: Sheets.Schema.Color | null | undefined;
                bubbleBorderColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                bubbleLabels?: Sheets.Schema.ChartData | null | undefined;
                bubbleMaxRadiusSize?: number | null | undefined;
                bubbleMinRadiusSize?: number | null | undefined;
                bubbleOpacity?: number | null | undefined;
                bubbleSizes?: Sheets.Schema.ChartData | null | undefined;
                bubbleTextStyle?: Sheets.Schema.TextFormat | null | undefined;
                domain?: Sheets.Schema.ChartData | null | undefined;
                groupIds?: Sheets.Schema.ChartData | null | undefined;
                legendPosition?:
                    | "BUBBLE_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "INSIDE_LEGEND"
                    | null
                    | undefined;
                series?: Sheets.Schema.ChartData | null | undefined;
            }
            interface CancelDataSourceRefreshRequest {
                dataSourceId?: string | null | undefined;
                isAll?: boolean | null | undefined;
                references?: Sheets.Schema.DataSourceObjectReferences | null | undefined;
            }
            interface CancelDataSourceRefreshResponse {
                statuses?: Sheets.Schema.CancelDataSourceRefreshStatus[] | null | undefined;
            }
            interface CancelDataSourceRefreshStatus {
                reference?: Sheets.Schema.DataSourceObjectReference | null | undefined;
                refreshCancellationStatus?: Sheets.Schema.RefreshCancellationStatus | null | undefined;
            }
            interface CandlestickChartSpec {
                data?: Sheets.Schema.CandlestickData[] | null | undefined;
                domain?: Sheets.Schema.CandlestickDomain | null | undefined;
            }
            interface CandlestickData {
                closeSeries?: Sheets.Schema.CandlestickSeries | null | undefined;
                highSeries?: Sheets.Schema.CandlestickSeries | null | undefined;
                lowSeries?: Sheets.Schema.CandlestickSeries | null | undefined;
                openSeries?: Sheets.Schema.CandlestickSeries | null | undefined;
            }
            interface CandlestickDomain {
                data?: Sheets.Schema.ChartData | null | undefined;
                reversed?: boolean | null | undefined;
            }
            interface CandlestickSeries {
                data?: Sheets.Schema.ChartData | null | undefined;
            }
            interface CellData {
                chipRuns?: Sheets.Schema.ChipRun[] | null | undefined;
                dataSourceFormula?: Sheets.Schema.DataSourceFormula | null | undefined;
                dataSourceTable?: Sheets.Schema.DataSourceTable | null | undefined;
                dataValidation?: Sheets.Schema.DataValidationRule | null | undefined;
                effectiveFormat?: Sheets.Schema.CellFormat | null | undefined;
                effectiveValue?: Sheets.Schema.ExtendedValue | null | undefined;
                formattedValue?: string | null | undefined;
                hyperlink?: string | null | undefined;
                note?: string | null | undefined;
                pivotTable?: Sheets.Schema.PivotTable | null | undefined;
                textFormatRuns?: Sheets.Schema.TextFormatRun[] | null | undefined;
                userEnteredFormat?: Sheets.Schema.CellFormat | null | undefined;
                userEnteredValue?: Sheets.Schema.ExtendedValue | null | undefined;
            }
            interface CellFormat {
                backgroundColor?: Sheets.Schema.Color | null | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                borders?: Sheets.Schema.Borders | null | undefined;
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | null | undefined;
                hyperlinkDisplayType?:
                    | "HYPERLINK_DISPLAY_TYPE_UNSPECIFIED"
                    | "LINKED"
                    | "PLAIN_TEXT"
                    | null
                    | undefined;
                numberFormat?: Sheets.Schema.NumberFormat | null | undefined;
                padding?: Sheets.Schema.Padding | null | undefined;
                textDirection?: "TEXT_DIRECTION_UNSPECIFIED" | "LEFT_TO_RIGHT" | "RIGHT_TO_LEFT" | null | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
                textRotation?: Sheets.Schema.TextRotation | null | undefined;
                verticalAlignment?: "VERTICAL_ALIGN_UNSPECIFIED" | "TOP" | "MIDDLE" | "BOTTOM" | null | undefined;
                wrapStrategy?:
                    | "WRAP_STRATEGY_UNSPECIFIED"
                    | "OVERFLOW_CELL"
                    | "LEGACY_WRAP"
                    | "CLIP"
                    | "WRAP"
                    | null
                    | undefined;
            }
            interface ChartAxisViewWindowOptions {
                viewWindowMax?: number | null | undefined;
                viewWindowMin?: number | null | undefined;
                viewWindowMode?:
                    | "DEFAULT_VIEW_WINDOW_MODE"
                    | "VIEW_WINDOW_MODE_UNSUPPORTED"
                    | "EXPLICIT"
                    | "PRETTY"
                    | null
                    | undefined;
            }
            interface ChartCustomNumberFormatOptions {
                prefix?: string | null | undefined;
                suffix?: string | null | undefined;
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
                    | null
                    | undefined;
                columnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                groupRule?: Sheets.Schema.ChartGroupRule | null | undefined;
                sourceRange?: Sheets.Schema.ChartSourceRange | null | undefined;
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
                    | null
                    | undefined;
            }
            interface ChartGroupRule {
                dateTimeRule?: Sheets.Schema.ChartDateTimeRule | null | undefined;
                histogramRule?: Sheets.Schema.ChartHistogramRule | null | undefined;
            }
            interface ChartHistogramRule {
                intervalSize?: number | null | undefined;
                maxValue?: number | null | undefined;
                minValue?: number | null | undefined;
            }
            interface ChartSourceRange {
                sources?: Sheets.Schema.GridRange[] | null | undefined;
            }
            interface ChartSpec {
                altText?: string | null | undefined;
                backgroundColor?: Sheets.Schema.Color | null | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                basicChart?: Sheets.Schema.BasicChartSpec | null | undefined;
                bubbleChart?: Sheets.Schema.BubbleChartSpec | null | undefined;
                candlestickChart?: Sheets.Schema.CandlestickChartSpec | null | undefined;
                dataSourceChartProperties?: Sheets.Schema.DataSourceChartProperties | null | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | null | undefined;
                fontName?: string | null | undefined;
                hiddenDimensionStrategy?:
                    | "CHART_HIDDEN_DIMENSION_STRATEGY_UNSPECIFIED"
                    | "SKIP_HIDDEN_ROWS_AND_COLUMNS"
                    | "SKIP_HIDDEN_ROWS"
                    | "SKIP_HIDDEN_COLUMNS"
                    | "SHOW_ALL"
                    | null
                    | undefined;
                histogramChart?: Sheets.Schema.HistogramChartSpec | null | undefined;
                maximized?: boolean | null | undefined;
                orgChart?: Sheets.Schema.OrgChartSpec | null | undefined;
                pieChart?: Sheets.Schema.PieChartSpec | null | undefined;
                scorecardChart?: Sheets.Schema.ScorecardChartSpec | null | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | null | undefined;
                subtitle?: string | null | undefined;
                subtitleTextFormat?: Sheets.Schema.TextFormat | null | undefined;
                subtitleTextPosition?: Sheets.Schema.TextPosition | null | undefined;
                title?: string | null | undefined;
                titleTextFormat?: Sheets.Schema.TextFormat | null | undefined;
                titleTextPosition?: Sheets.Schema.TextPosition | null | undefined;
                treemapChart?: Sheets.Schema.TreemapChartSpec | null | undefined;
                waterfallChart?: Sheets.Schema.WaterfallChartSpec | null | undefined;
            }
            interface Chip {
                personProperties?: Sheets.Schema.PersonProperties | null | undefined;
                richLinkProperties?: Sheets.Schema.RichLinkProperties | null | undefined;
            }
            interface ChipRun {
                chip?: Sheets.Schema.Chip | null | undefined;
                startIndex?: number | null | undefined;
            }
            interface ClearBasicFilterRequest {
                sheetId?: number | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface ClearValuesRequest {
            }
            interface ClearValuesResponse {
                clearedRange?: string | null | undefined;
                spreadsheetId?: string | null | undefined;
            }
            interface Color {
                alpha?: number | null | undefined;
                blue?: number | null | undefined;
                green?: number | null | undefined;
                red?: number | null | undefined;
            }
            interface ColorStyle {
                rgbColor?: Sheets.Schema.Color | null | undefined;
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
                    | null
                    | undefined;
            }
            interface CommentAnchor {
                anchorId?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface CommentThread {
                anchorId?: string | null | undefined;
                commentId?: string | null | undefined;
                headPost?: Sheets.Schema.Post | null | undefined;
                plainTextQuote?: string | null | undefined;
                replies?: Sheets.Schema.Post[] | null | undefined;
                status?: "STATUS_UNSPECIFIED" | "OPEN" | "RESOLVED" | null | undefined;
            }
            interface ConditionalFormatRule {
                booleanRule?: Sheets.Schema.BooleanRule | null | undefined;
                gradientRule?: Sheets.Schema.GradientRule | null | undefined;
                ranges?: Sheets.Schema.GridRange[] | null | undefined;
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
                    | null
                    | undefined;
                userEnteredValue?: string | null | undefined;
            }
            interface CopyPasteRequest {
                destination?: Sheets.Schema.GridRange | null | undefined;
                pasteOrientation?: "NORMAL" | "TRANSPOSE" | null | undefined;
                pasteType?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | null
                    | undefined;
                source?: Sheets.Schema.GridRange | null | undefined;
            }
            interface CopySheetToAnotherSpreadsheetRequest {
                destinationSpreadsheetId?: string | null | undefined;
            }
            interface CreateDeveloperMetadataRequest {
                developerMetadata?: Sheets.Schema.DeveloperMetadata | null | undefined;
            }
            interface CreateDeveloperMetadataResponse {
                developerMetadata?: Sheets.Schema.DeveloperMetadata | null | undefined;
            }
            interface CutPasteRequest {
                destination?: Sheets.Schema.GridCoordinate | null | undefined;
                pasteType?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | null
                    | undefined;
                source?: Sheets.Schema.GridRange | null | undefined;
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
                    | null
                    | undefined;
                errorMessage?: string | null | undefined;
                lastRefreshTime?: string | null | undefined;
                state?:
                    | "DATA_EXECUTION_STATE_UNSPECIFIED"
                    | "NOT_STARTED"
                    | "RUNNING"
                    | "CANCELLING"
                    | "SUCCEEDED"
                    | "FAILED"
                    | null
                    | undefined;
            }
            interface DataFilter {
                a1Range?: string | null | undefined;
                developerMetadataLookup?: Sheets.Schema.DeveloperMetadataLookup | null | undefined;
                gridRange?: Sheets.Schema.GridRange | null | undefined;
            }
            interface DataFilterValueRange {
                dataFilter?: Sheets.Schema.DataFilter | null | undefined;
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                values?: Array<Array<any>> | null | undefined;
            }
            interface DataLabel {
                customLabelData?: Sheets.Schema.ChartData | null | undefined;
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
                    | null
                    | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
                type?: "DATA_LABEL_TYPE_UNSPECIFIED" | "NONE" | "DATA" | "CUSTOM" | null | undefined;
            }
            interface DataSource {
                calculatedColumns?: Sheets.Schema.DataSourceColumn[] | null | undefined;
                dataSourceId?: string | null | undefined;
                sheetId?: number | null | undefined;
                spec?: Sheets.Schema.DataSourceSpec | null | undefined;
            }
            interface DataSourceChartProperties {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSourceId?: string | null | undefined;
            }
            interface DataSourceColumn {
                formula?: string | null | undefined;
                reference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
            }
            interface DataSourceColumnReference {
                name?: string | null | undefined;
            }
            interface DataSourceFormula {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSourceId?: string | null | undefined;
            }
            interface DataSourceObjectReference {
                chartId?: number | null | undefined;
                dataSourceFormulaCell?: Sheets.Schema.GridCoordinate | null | undefined;
                dataSourcePivotTableAnchorCell?: Sheets.Schema.GridCoordinate | null | undefined;
                dataSourceTableAnchorCell?: Sheets.Schema.GridCoordinate | null | undefined;
                sheetId?: string | null | undefined;
            }
            interface DataSourceObjectReferences {
                references?: Sheets.Schema.DataSourceObjectReference[] | null | undefined;
            }
            interface DataSourceParameter {
                name?: string | null | undefined;
                namedRangeId?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface DataSourceRefreshDailySchedule {
                startTime?: Sheets.Schema.TimeOfDay | null | undefined;
            }
            interface DataSourceRefreshMonthlySchedule {
                daysOfMonth?: Array<number> | null | undefined;
                startTime?: Sheets.Schema.TimeOfDay | null | undefined;
            }
            interface DataSourceRefreshSchedule {
                dailySchedule?: Sheets.Schema.DataSourceRefreshDailySchedule | null | undefined;
                enabled?: boolean | null | undefined;
                monthlySchedule?: Sheets.Schema.DataSourceRefreshMonthlySchedule | null | undefined;
                nextRun?: Sheets.Schema.Interval | null | undefined;
                refreshScope?: "DATA_SOURCE_REFRESH_SCOPE_UNSPECIFIED" | "ALL_DATA_SOURCES" | null | undefined;
                weeklySchedule?: Sheets.Schema.DataSourceRefreshWeeklySchedule | null | undefined;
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
                    | null
                    | undefined;
                startTime?: Sheets.Schema.TimeOfDay | null | undefined;
            }
            interface DataSourceSheetDimensionRange {
                columnReferences?: Sheets.Schema.DataSourceColumnReference[] | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface DataSourceSheetProperties {
                columns?: Sheets.Schema.DataSourceColumn[] | null | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSourceId?: string | null | undefined;
            }
            interface DataSourceSpec {
                bigQuery?: Sheets.Schema.BigQueryDataSourceSpec | null | undefined;
                looker?: Sheets.Schema.LookerDataSourceSpec | null | undefined;
                parameters?: Sheets.Schema.DataSourceParameter[] | null | undefined;
            }
            interface DataSourceTable {
                columns?: Sheets.Schema.DataSourceColumnReference[] | null | undefined;
                columnSelectionType?:
                    | "DATA_SOURCE_TABLE_COLUMN_SELECTION_TYPE_UNSPECIFIED"
                    | "SELECTED"
                    | "SYNC_ALL"
                    | null
                    | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSourceId?: string | null | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | null | undefined;
                rowLimit?: number | null | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | null | undefined;
            }
            interface DataValidationRule {
                condition?: Sheets.Schema.BooleanCondition | null | undefined;
                inputMessage?: string | null | undefined;
                showCustomUi?: boolean | null | undefined;
                strict?: boolean | null | undefined;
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
                    | null
                    | undefined;
            }
            interface DeleteBandingRequest {
                bandedRangeId?: number | null | undefined;
            }
            interface DeleteCommentReplyRequest {
                commentId?: string | null | undefined;
                postId?: string | null | undefined;
            }
            interface DeleteCommentRequest {
                commentId?: string | null | undefined;
            }
            interface DeleteConditionalFormatRuleRequest {
                index?: number | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface DeleteConditionalFormatRuleResponse {
                rule?: Sheets.Schema.ConditionalFormatRule | null | undefined;
            }
            interface DeleteDataSourceRequest {
                dataSourceId?: string | null | undefined;
            }
            interface DeleteDeveloperMetadataRequest {
                dataFilter?: Sheets.Schema.DataFilter | null | undefined;
            }
            interface DeleteDeveloperMetadataResponse {
                deletedDeveloperMetadata?: Sheets.Schema.DeveloperMetadata[] | null | undefined;
            }
            interface DeleteDimensionGroupRequest {
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface DeleteDimensionGroupResponse {
                dimensionGroups?: Sheets.Schema.DimensionGroup[] | null | undefined;
            }
            interface DeleteDimensionRequest {
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface DeleteDuplicatesRequest {
                comparisonColumns?: Sheets.Schema.DimensionRange[] | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface DeleteDuplicatesResponse {
                duplicatesRemovedCount?: number | null | undefined;
            }
            interface DeleteEmbeddedObjectRequest {
                objectId?: number | null | undefined;
            }
            interface DeleteFilterViewRequest {
                filterId?: number | null | undefined;
            }
            interface DeleteNamedRangeRequest {
                namedRangeId?: string | null | undefined;
            }
            interface DeleteProtectedRangeRequest {
                protectedRangeId?: number | null | undefined;
            }
            interface DeleteRangeRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
                shiftDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
            }
            interface DeleteSheetRequest {
                sheetId?: number | null | undefined;
            }
            interface DeleteTableRequest {
                tableId?: string | null | undefined;
            }
            interface DeveloperMetadata {
                location?: Sheets.Schema.DeveloperMetadataLocation | null | undefined;
                metadataId?: number | null | undefined;
                metadataKey?: string | null | undefined;
                metadataValue?: string | null | undefined;
                visibility?: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED" | "DOCUMENT" | "PROJECT" | null | undefined;
            }
            interface DeveloperMetadataLocation {
                dimensionRange?: Sheets.Schema.DimensionRange | null | undefined;
                locationType?:
                    | "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED"
                    | "ROW"
                    | "COLUMN"
                    | "SHEET"
                    | "SPREADSHEET"
                    | null
                    | undefined;
                sheetId?: number | null | undefined;
                spreadsheet?: boolean | null | undefined;
            }
            interface DeveloperMetadataLookup {
                locationMatchingStrategy?:
                    | "DEVELOPER_METADATA_LOCATION_MATCHING_STRATEGY_UNSPECIFIED"
                    | "EXACT_LOCATION"
                    | "INTERSECTING_LOCATION"
                    | null
                    | undefined;
                locationType?:
                    | "DEVELOPER_METADATA_LOCATION_TYPE_UNSPECIFIED"
                    | "ROW"
                    | "COLUMN"
                    | "SHEET"
                    | "SPREADSHEET"
                    | null
                    | undefined;
                metadataId?: number | null | undefined;
                metadataKey?: string | null | undefined;
                metadataLocation?: Sheets.Schema.DeveloperMetadataLocation | null | undefined;
                metadataValue?: string | null | undefined;
                visibility?: "DEVELOPER_METADATA_VISIBILITY_UNSPECIFIED" | "DOCUMENT" | "PROJECT" | null | undefined;
            }
            interface DimensionGroup {
                collapsed?: boolean | null | undefined;
                depth?: number | null | undefined;
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface DimensionProperties {
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | null | undefined;
                hiddenByFilter?: boolean | null | undefined;
                hiddenByUser?: boolean | null | undefined;
                pixelSize?: number | null | undefined;
            }
            interface DimensionRange {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                endIndex?: number | null | undefined;
                sheetId?: number | null | undefined;
                startIndex?: number | null | undefined;
            }
            interface Drawing {
                drawingId?: number | null | undefined;
                position?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
            }
            interface DuplicateFilterViewRequest {
                filterId?: number | null | undefined;
            }
            interface DuplicateFilterViewResponse {
                filter?: Sheets.Schema.FilterView | null | undefined;
            }
            interface DuplicateSheetRequest {
                insertSheetIndex?: number | null | undefined;
                newSheetId?: number | null | undefined;
                newSheetName?: string | null | undefined;
                sourceSheetId?: number | null | undefined;
            }
            interface DuplicateSheetResponse {
                properties?: Sheets.Schema.SheetProperties | null | undefined;
            }
            interface Editors {
                domainUsersCanEdit?: boolean | null | undefined;
                groups?: Array<string> | null | undefined;
                users?: Array<string> | null | undefined;
            }
            interface EmbeddedChart {
                border?: Sheets.Schema.EmbeddedObjectBorder | null | undefined;
                chartId?: number | null | undefined;
                position?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
                spec?: Sheets.Schema.ChartSpec | null | undefined;
            }
            interface EmbeddedImage {
                embeddedImageId?: number | null | undefined;
                position?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
            }
            interface EmbeddedObjectBorder {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
            }
            interface EmbeddedObjectPosition {
                newSheet?: boolean | null | undefined;
                overlayPosition?: Sheets.Schema.OverlayPosition | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface ErrorValue {
                message?: string | null | undefined;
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
                    | null
                    | undefined;
            }
            interface ExtendedValue {
                boolValue?: boolean | null | undefined;
                errorValue?: Sheets.Schema.ErrorValue | null | undefined;
                formulaValue?: string | null | undefined;
                numberValue?: number | null | undefined;
                stringValue?: string | null | undefined;
            }
            interface FilterCriteria {
                condition?: Sheets.Schema.BooleanCondition | null | undefined;
                hiddenValues?: Array<string> | null | undefined;
                visibleBackgroundColor?: Sheets.Schema.Color | null | undefined;
                visibleBackgroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                visibleForegroundColor?: Sheets.Schema.Color | null | undefined;
                visibleForegroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
            }
            interface FilterSpec {
                columnIndex?: number | null | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                filterCriteria?: Sheets.Schema.FilterCriteria | null | undefined;
            }
            interface FilterView {
                criteria?: Record<string, Sheets.Schema.FilterCriteria> | null | undefined;
                filterSpecs?: Sheets.Schema.FilterSpec[] | null | undefined;
                filterViewId?: number | null | undefined;
                namedRangeId?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | null | undefined;
                tableId?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface FindReplaceRequest {
                allSheets?: boolean | null | undefined;
                find?: string | null | undefined;
                includeFormulas?: boolean | null | undefined;
                matchCase?: boolean | null | undefined;
                matchEntireCell?: boolean | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                replacement?: string | null | undefined;
                searchByRegex?: boolean | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface FindReplaceResponse {
                formulasChanged?: number | null | undefined;
                occurrencesChanged?: number | null | undefined;
                rowsChanged?: number | null | undefined;
                sheetsChanged?: number | null | undefined;
                valuesChanged?: number | null | undefined;
            }
            interface GetSpreadsheetByDataFilterRequest {
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | null
                    | undefined;
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
                excludeTablesInBandedRanges?: boolean | null | undefined;
                includeGridData?: boolean | null | undefined;
            }
            interface GradientRule {
                maxpoint?: Sheets.Schema.InterpolationPoint | null | undefined;
                midpoint?: Sheets.Schema.InterpolationPoint | null | undefined;
                minpoint?: Sheets.Schema.InterpolationPoint | null | undefined;
            }
            interface GridCoordinate {
                columnIndex?: number | null | undefined;
                rowIndex?: number | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface GridData {
                columnMetadata?: Sheets.Schema.DimensionProperties[] | null | undefined;
                rowData?: Sheets.Schema.RowData[] | null | undefined;
                rowMetadata?: Sheets.Schema.DimensionProperties[] | null | undefined;
                startColumn?: number | null | undefined;
                startRow?: number | null | undefined;
            }
            interface GridProperties {
                columnCount?: number | null | undefined;
                columnGroupControlAfter?: boolean | null | undefined;
                frozenColumnCount?: number | null | undefined;
                frozenRowCount?: number | null | undefined;
                hideGridlines?: boolean | null | undefined;
                rowCount?: number | null | undefined;
                rowGroupControlAfter?: boolean | null | undefined;
            }
            interface GridRange {
                endColumnIndex?: number | null | undefined;
                endRowIndex?: number | null | undefined;
                sheetId?: number | null | undefined;
                startColumnIndex?: number | null | undefined;
                startRowIndex?: number | null | undefined;
            }
            interface HistogramChartSpec {
                bucketSize?: number | null | undefined;
                legendPosition?:
                    | "HISTOGRAM_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "INSIDE_LEGEND"
                    | null
                    | undefined;
                outlierPercentile?: number | null | undefined;
                series?: Sheets.Schema.HistogramSeries[] | null | undefined;
                showItemDividers?: boolean | null | undefined;
            }
            interface HistogramRule {
                end?: number | null | undefined;
                interval?: number | null | undefined;
                start?: number | null | undefined;
            }
            interface HistogramSeries {
                barColor?: Sheets.Schema.Color | null | undefined;
                barColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                data?: Sheets.Schema.ChartData | null | undefined;
            }
            interface InsertCommentRequest {
                assigneeEmailAddress?: string | null | undefined;
                content?: string | null | undefined;
                coordinate?: Sheets.Schema.GridCoordinate | null | undefined;
            }
            interface InsertCommentResponse {
                commentThread?: Sheets.Schema.CommentThread | null | undefined;
            }
            interface InsertDimensionRequest {
                inheritFromBefore?: boolean | null | undefined;
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface InsertRangeRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
                shiftDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
            }
            interface InterpolationPoint {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                type?:
                    | "INTERPOLATION_POINT_TYPE_UNSPECIFIED"
                    | "MIN"
                    | "MAX"
                    | "NUMBER"
                    | "PERCENT"
                    | "PERCENTILE"
                    | null
                    | undefined;
                value?: string | null | undefined;
            }
            interface Interval {
                endTime?: string | null | undefined;
                startTime?: string | null | undefined;
            }
            interface IterativeCalculationSettings {
                convergenceThreshold?: number | null | undefined;
                maxIterations?: number | null | undefined;
            }
            interface KeyValueFormat {
                position?: Sheets.Schema.TextPosition | null | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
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
                    | null
                    | undefined;
                width?: number | null | undefined;
            }
            interface Link {
                uri?: string | null | undefined;
            }
            interface LookerDataSourceSpec {
                explore?: string | null | undefined;
                instanceUri?: string | null | undefined;
                model?: string | null | undefined;
            }
            interface ManualRule {
                groups?: Sheets.Schema.ManualRuleGroup[] | null | undefined;
            }
            interface ManualRuleGroup {
                groupName?: Sheets.Schema.ExtendedValue | null | undefined;
                items?: Sheets.Schema.ExtendedValue[] | null | undefined;
            }
            interface MatchedDeveloperMetadata {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata | null | undefined;
            }
            interface MatchedValueRange {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
                valueRange?: Sheets.Schema.ValueRange | null | undefined;
            }
            interface MergeCellsRequest {
                mergeType?: "MERGE_ALL" | "MERGE_COLUMNS" | "MERGE_ROWS" | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface MoveDimensionRequest {
                destinationIndex?: number | null | undefined;
                source?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface NamedRange {
                name?: string | null | undefined;
                namedRangeId?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface NumberFormat {
                pattern?: string | null | undefined;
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
                    | null
                    | undefined;
            }
            interface OrgChartSpec {
                labels?: Sheets.Schema.ChartData | null | undefined;
                nodeColor?: Sheets.Schema.Color | null | undefined;
                nodeColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                nodeSize?: "ORG_CHART_LABEL_SIZE_UNSPECIFIED" | "SMALL" | "MEDIUM" | "LARGE" | null | undefined;
                parentLabels?: Sheets.Schema.ChartData | null | undefined;
                selectedNodeColor?: Sheets.Schema.Color | null | undefined;
                selectedNodeColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                tooltips?: Sheets.Schema.ChartData | null | undefined;
            }
            interface OverlayPosition {
                anchorCell?: Sheets.Schema.GridCoordinate | null | undefined;
                heightPixels?: number | null | undefined;
                offsetXPixels?: number | null | undefined;
                offsetYPixels?: number | null | undefined;
                widthPixels?: number | null | undefined;
            }
            interface Padding {
                bottom?: number | null | undefined;
                left?: number | null | undefined;
                right?: number | null | undefined;
                top?: number | null | undefined;
            }
            interface PasteDataRequest {
                coordinate?: Sheets.Schema.GridCoordinate | null | undefined;
                data?: string | null | undefined;
                delimiter?: string | null | undefined;
                html?: boolean | null | undefined;
                type?:
                    | "PASTE_NORMAL"
                    | "PASTE_VALUES"
                    | "PASTE_FORMAT"
                    | "PASTE_NO_BORDERS"
                    | "PASTE_FORMULA"
                    | "PASTE_DATA_VALIDATION"
                    | "PASTE_CONDITIONAL_FORMATTING"
                    | null
                    | undefined;
            }
            interface PersonProperties {
                displayFormat?:
                    | "DISPLAY_FORMAT_UNSPECIFIED"
                    | "DEFAULT"
                    | "LAST_NAME_COMMA_FIRST_NAME"
                    | "EMAIL"
                    | null
                    | undefined;
                email?: string | null | undefined;
            }
            interface PieChartSpec {
                domain?: Sheets.Schema.ChartData | null | undefined;
                legendPosition?:
                    | "PIE_CHART_LEGEND_POSITION_UNSPECIFIED"
                    | "BOTTOM_LEGEND"
                    | "LEFT_LEGEND"
                    | "RIGHT_LEGEND"
                    | "TOP_LEGEND"
                    | "NO_LEGEND"
                    | "LABELED_LEGEND"
                    | null
                    | undefined;
                pieHole?: number | null | undefined;
                series?: Sheets.Schema.ChartData | null | undefined;
                threeDimensional?: boolean | null | undefined;
            }
            interface PivotFilterCriteria {
                condition?: Sheets.Schema.BooleanCondition | null | undefined;
                visibleByDefault?: boolean | null | undefined;
                visibleValues?: Array<string> | null | undefined;
            }
            interface PivotFilterSpec {
                columnOffsetIndex?: number | null | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                filterCriteria?: Sheets.Schema.PivotFilterCriteria | null | undefined;
            }
            interface PivotGroup {
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                groupLimit?: Sheets.Schema.PivotGroupLimit | null | undefined;
                groupRule?: Sheets.Schema.PivotGroupRule | null | undefined;
                label?: string | null | undefined;
                repeatHeadings?: boolean | null | undefined;
                showTotals?: boolean | null | undefined;
                sortOrder?: "SORT_ORDER_UNSPECIFIED" | "ASCENDING" | "DESCENDING" | null | undefined;
                sourceColumnOffset?: number | null | undefined;
                valueBucket?: Sheets.Schema.PivotGroupSortValueBucket | null | undefined;
                valueMetadata?: Sheets.Schema.PivotGroupValueMetadata[] | null | undefined;
            }
            interface PivotGroupLimit {
                applyOrder?: number | null | undefined;
                countLimit?: number | null | undefined;
            }
            interface PivotGroupRule {
                dateTimeRule?: Sheets.Schema.DateTimeRule | null | undefined;
                histogramRule?: Sheets.Schema.HistogramRule | null | undefined;
                manualRule?: Sheets.Schema.ManualRule | null | undefined;
            }
            interface PivotGroupSortValueBucket {
                buckets?: Sheets.Schema.ExtendedValue[] | null | undefined;
                valuesIndex?: number | null | undefined;
            }
            interface PivotGroupValueMetadata {
                collapsed?: boolean | null | undefined;
                value?: Sheets.Schema.ExtendedValue | null | undefined;
            }
            interface PivotTable {
                columns?: Sheets.Schema.PivotGroup[] | null | undefined;
                criteria?: Record<string, Sheets.Schema.PivotFilterCriteria> | null | undefined;
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSourceId?: string | null | undefined;
                filterSpecs?: Sheets.Schema.PivotFilterSpec[] | null | undefined;
                rows?: Sheets.Schema.PivotGroup[] | null | undefined;
                source?: Sheets.Schema.GridRange | null | undefined;
                valueLayout?: "HORIZONTAL" | "VERTICAL" | null | undefined;
                values?: Sheets.Schema.PivotValue[] | null | undefined;
            }
            interface PivotValue {
                calculatedDisplayType?:
                    | "PIVOT_VALUE_CALCULATED_DISPLAY_TYPE_UNSPECIFIED"
                    | "PERCENT_OF_ROW_TOTAL"
                    | "PERCENT_OF_COLUMN_TOTAL"
                    | "PERCENT_OF_GRAND_TOTAL"
                    | null
                    | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                formula?: string | null | undefined;
                name?: string | null | undefined;
                sourceColumnOffset?: number | null | undefined;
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
                    | null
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
                    | null
                    | undefined;
                size?: number | null | undefined;
            }
            interface Post {
                assigneeEmail?: string | null | undefined;
                author?: Sheets.Schema.PostAuthor | null | undefined;
                commentAction?:
                    | "COMMENT_ACTION_TYPE_UNSPECIFIED"
                    | "NO_COMMENT_ACTION_CHANGE"
                    | "RESOLVE"
                    | "REOPEN"
                    | null
                    | undefined;
                content?: string | null | undefined;
                contentHtml?: string | null | undefined;
                createTime?: string | null | undefined;
                deleted?: boolean | null | undefined;
                fromCopiedSpreadsheet?: boolean | null | undefined;
                fromImportedSpreadsheet?: boolean | null | undefined;
                postId?: string | null | undefined;
                updateTime?: string | null | undefined;
            }
            interface PostAuthor {
                anonymous?: boolean | null | undefined;
                displayName?: string | null | undefined;
                me?: boolean | null | undefined;
                user?: string | null | undefined;
            }
            interface ProtectedRange {
                description?: string | null | undefined;
                editors?: Sheets.Schema.Editors | null | undefined;
                namedRangeId?: string | null | undefined;
                protectedRangeId?: number | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                requestingUserCanEdit?: boolean | null | undefined;
                tableId?: string | null | undefined;
                unprotectedRanges?: Sheets.Schema.GridRange[] | null | undefined;
                warningOnly?: boolean | null | undefined;
            }
            interface RandomizeRangeRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface RefreshCancellationStatus {
                errorCode?:
                    | "REFRESH_CANCELLATION_ERROR_CODE_UNSPECIFIED"
                    | "EXECUTION_NOT_FOUND"
                    | "CANCEL_PERMISSION_DENIED"
                    | "QUERY_EXECUTION_COMPLETED"
                    | "CONCURRENT_CANCELLATION"
                    | "CANCEL_OTHER_ERROR"
                    | null
                    | undefined;
                state?:
                    | "REFRESH_CANCELLATION_STATE_UNSPECIFIED"
                    | "CANCEL_SUCCEEDED"
                    | "CANCEL_FAILED"
                    | null
                    | undefined;
            }
            interface RefreshDataSourceObjectExecutionStatus {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                reference?: Sheets.Schema.DataSourceObjectReference | null | undefined;
            }
            interface RefreshDataSourceRequest {
                dataSourceId?: string | null | undefined;
                force?: boolean | null | undefined;
                isAll?: boolean | null | undefined;
                references?: Sheets.Schema.DataSourceObjectReferences | null | undefined;
            }
            interface RefreshDataSourceResponse {
                statuses?: Sheets.Schema.RefreshDataSourceObjectExecutionStatus[] | null | undefined;
            }
            interface RepeatCellRequest {
                cell?: Sheets.Schema.CellData | null | undefined;
                fields?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface Request {
                addBanding?: Sheets.Schema.AddBandingRequest | null | undefined;
                addChart?: Sheets.Schema.AddChartRequest | null | undefined;
                addCommentReply?: Sheets.Schema.AddCommentReplyRequest | null | undefined;
                addConditionalFormatRule?: Sheets.Schema.AddConditionalFormatRuleRequest | null | undefined;
                addDataSource?: Sheets.Schema.AddDataSourceRequest | null | undefined;
                addDimensionGroup?: Sheets.Schema.AddDimensionGroupRequest | null | undefined;
                addFilterView?: Sheets.Schema.AddFilterViewRequest | null | undefined;
                addNamedRange?: Sheets.Schema.AddNamedRangeRequest | null | undefined;
                addProtectedRange?: Sheets.Schema.AddProtectedRangeRequest | null | undefined;
                addSheet?: Sheets.Schema.AddSheetRequest | null | undefined;
                addSlicer?: Sheets.Schema.AddSlicerRequest | null | undefined;
                addTable?: Sheets.Schema.AddTableRequest | null | undefined;
                appendCells?: Sheets.Schema.AppendCellsRequest | null | undefined;
                appendDimension?: Sheets.Schema.AppendDimensionRequest | null | undefined;
                autoFill?: Sheets.Schema.AutoFillRequest | null | undefined;
                autoResizeDimensions?: Sheets.Schema.AutoResizeDimensionsRequest | null | undefined;
                cancelDataSourceRefresh?: Sheets.Schema.CancelDataSourceRefreshRequest | null | undefined;
                clearBasicFilter?: Sheets.Schema.ClearBasicFilterRequest | null | undefined;
                copyPaste?: Sheets.Schema.CopyPasteRequest | null | undefined;
                createDeveloperMetadata?: Sheets.Schema.CreateDeveloperMetadataRequest | null | undefined;
                cutPaste?: Sheets.Schema.CutPasteRequest | null | undefined;
                deleteBanding?: Sheets.Schema.DeleteBandingRequest | null | undefined;
                deleteComment?: Sheets.Schema.DeleteCommentRequest | null | undefined;
                deleteCommentReply?: Sheets.Schema.DeleteCommentReplyRequest | null | undefined;
                deleteConditionalFormatRule?:
                    | Sheets.Schema.DeleteConditionalFormatRuleRequest
                    | null
                    | undefined;
                deleteDataSource?: Sheets.Schema.DeleteDataSourceRequest | null | undefined;
                deleteDeveloperMetadata?: Sheets.Schema.DeleteDeveloperMetadataRequest | null | undefined;
                deleteDimension?: Sheets.Schema.DeleteDimensionRequest | null | undefined;
                deleteDimensionGroup?: Sheets.Schema.DeleteDimensionGroupRequest | null | undefined;
                deleteDuplicates?: Sheets.Schema.DeleteDuplicatesRequest | null | undefined;
                deleteEmbeddedObject?: Sheets.Schema.DeleteEmbeddedObjectRequest | null | undefined;
                deleteFilterView?: Sheets.Schema.DeleteFilterViewRequest | null | undefined;
                deleteNamedRange?: Sheets.Schema.DeleteNamedRangeRequest | null | undefined;
                deleteProtectedRange?: Sheets.Schema.DeleteProtectedRangeRequest | null | undefined;
                deleteRange?: Sheets.Schema.DeleteRangeRequest | null | undefined;
                deleteSheet?: Sheets.Schema.DeleteSheetRequest | null | undefined;
                deleteTable?: Sheets.Schema.DeleteTableRequest | null | undefined;
                duplicateFilterView?: Sheets.Schema.DuplicateFilterViewRequest | null | undefined;
                duplicateSheet?: Sheets.Schema.DuplicateSheetRequest | null | undefined;
                findReplace?: Sheets.Schema.FindReplaceRequest | null | undefined;
                insertComment?: Sheets.Schema.InsertCommentRequest | null | undefined;
                insertDimension?: Sheets.Schema.InsertDimensionRequest | null | undefined;
                insertRange?: Sheets.Schema.InsertRangeRequest | null | undefined;
                mergeCells?: Sheets.Schema.MergeCellsRequest | null | undefined;
                moveDimension?: Sheets.Schema.MoveDimensionRequest | null | undefined;
                pasteData?: Sheets.Schema.PasteDataRequest | null | undefined;
                randomizeRange?: Sheets.Schema.RandomizeRangeRequest | null | undefined;
                refreshDataSource?: Sheets.Schema.RefreshDataSourceRequest | null | undefined;
                repeatCell?: Sheets.Schema.RepeatCellRequest | null | undefined;
                setBasicFilter?: Sheets.Schema.SetBasicFilterRequest | null | undefined;
                setDataValidation?: Sheets.Schema.SetDataValidationRequest | null | undefined;
                sortRange?: Sheets.Schema.SortRangeRequest | null | undefined;
                textToColumns?: Sheets.Schema.TextToColumnsRequest | null | undefined;
                trimWhitespace?: Sheets.Schema.TrimWhitespaceRequest | null | undefined;
                unmergeCells?: Sheets.Schema.UnmergeCellsRequest | null | undefined;
                updateBanding?: Sheets.Schema.UpdateBandingRequest | null | undefined;
                updateBorders?: Sheets.Schema.UpdateBordersRequest | null | undefined;
                updateCells?: Sheets.Schema.UpdateCellsRequest | null | undefined;
                updateChartSpec?: Sheets.Schema.UpdateChartSpecRequest | null | undefined;
                updateCommentPost?: Sheets.Schema.UpdateCommentPostRequest | null | undefined;
                updateConditionalFormatRule?:
                    | Sheets.Schema.UpdateConditionalFormatRuleRequest
                    | null
                    | undefined;
                updateDataSource?: Sheets.Schema.UpdateDataSourceRequest | null | undefined;
                updateDeveloperMetadata?: Sheets.Schema.UpdateDeveloperMetadataRequest | null | undefined;
                updateDimensionGroup?: Sheets.Schema.UpdateDimensionGroupRequest | null | undefined;
                updateDimensionProperties?:
                    | Sheets.Schema.UpdateDimensionPropertiesRequest
                    | null
                    | undefined;
                updateEmbeddedObjectBorder?:
                    | Sheets.Schema.UpdateEmbeddedObjectBorderRequest
                    | null
                    | undefined;
                updateEmbeddedObjectPosition?:
                    | Sheets.Schema.UpdateEmbeddedObjectPositionRequest
                    | null
                    | undefined;
                updateFilterView?: Sheets.Schema.UpdateFilterViewRequest | null | undefined;
                updateNamedRange?: Sheets.Schema.UpdateNamedRangeRequest | null | undefined;
                updateProtectedRange?: Sheets.Schema.UpdateProtectedRangeRequest | null | undefined;
                updateSheetProperties?: Sheets.Schema.UpdateSheetPropertiesRequest | null | undefined;
                updateSlicerSpec?: Sheets.Schema.UpdateSlicerSpecRequest | null | undefined;
                updateSpreadsheetProperties?:
                    | Sheets.Schema.UpdateSpreadsheetPropertiesRequest
                    | null
                    | undefined;
                updateTable?: Sheets.Schema.UpdateTableRequest | null | undefined;
            }
            interface Response {
                addBanding?: Sheets.Schema.AddBandingResponse | null | undefined;
                addChart?: Sheets.Schema.AddChartResponse | null | undefined;
                addCommentReply?: Sheets.Schema.AddCommentReplyResponse | null | undefined;
                addDataSource?: Sheets.Schema.AddDataSourceResponse | null | undefined;
                addDimensionGroup?: Sheets.Schema.AddDimensionGroupResponse | null | undefined;
                addFilterView?: Sheets.Schema.AddFilterViewResponse | null | undefined;
                addNamedRange?: Sheets.Schema.AddNamedRangeResponse | null | undefined;
                addProtectedRange?: Sheets.Schema.AddProtectedRangeResponse | null | undefined;
                addSheet?: Sheets.Schema.AddSheetResponse | null | undefined;
                addSlicer?: Sheets.Schema.AddSlicerResponse | null | undefined;
                addTable?: Sheets.Schema.AddTableResponse | null | undefined;
                cancelDataSourceRefresh?: Sheets.Schema.CancelDataSourceRefreshResponse | null | undefined;
                createDeveloperMetadata?: Sheets.Schema.CreateDeveloperMetadataResponse | null | undefined;
                deleteConditionalFormatRule?:
                    | Sheets.Schema.DeleteConditionalFormatRuleResponse
                    | null
                    | undefined;
                deleteDeveloperMetadata?: Sheets.Schema.DeleteDeveloperMetadataResponse | null | undefined;
                deleteDimensionGroup?: Sheets.Schema.DeleteDimensionGroupResponse | null | undefined;
                deleteDuplicates?: Sheets.Schema.DeleteDuplicatesResponse | null | undefined;
                duplicateFilterView?: Sheets.Schema.DuplicateFilterViewResponse | null | undefined;
                duplicateSheet?: Sheets.Schema.DuplicateSheetResponse | null | undefined;
                findReplace?: Sheets.Schema.FindReplaceResponse | null | undefined;
                insertComment?: Sheets.Schema.InsertCommentResponse | null | undefined;
                refreshDataSource?: Sheets.Schema.RefreshDataSourceResponse | null | undefined;
                trimWhitespace?: Sheets.Schema.TrimWhitespaceResponse | null | undefined;
                updateConditionalFormatRule?:
                    | Sheets.Schema.UpdateConditionalFormatRuleResponse
                    | null
                    | undefined;
                updateDataSource?: Sheets.Schema.UpdateDataSourceResponse | null | undefined;
                updateDeveloperMetadata?: Sheets.Schema.UpdateDeveloperMetadataResponse | null | undefined;
                updateEmbeddedObjectPosition?:
                    | Sheets.Schema.UpdateEmbeddedObjectPositionResponse
                    | null
                    | undefined;
            }
            interface RichLinkProperties {
                mimeType?: string | null | undefined;
                uri?: string | null | undefined;
            }
            interface RowData {
                values?: Sheets.Schema.CellData[] | null | undefined;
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
                    | null
                    | undefined;
                baselineValueData?: Sheets.Schema.ChartData | null | undefined;
                baselineValueFormat?: Sheets.Schema.BaselineValueFormat | null | undefined;
                customFormatOptions?: Sheets.Schema.ChartCustomNumberFormatOptions | null | undefined;
                keyValueData?: Sheets.Schema.ChartData | null | undefined;
                keyValueFormat?: Sheets.Schema.KeyValueFormat | null | undefined;
                numberFormatSource?: "CHART_NUMBER_FORMAT_SOURCE_UNDEFINED" | "FROM_DATA" | "CUSTOM" | null | undefined;
                scaleFactor?: number | null | undefined;
            }
            interface SearchDeveloperMetadataRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
            }
            interface SearchDeveloperMetadataResponse {
                matchedDeveloperMetadata?: Sheets.Schema.MatchedDeveloperMetadata[] | null | undefined;
            }
            interface SetBasicFilterRequest {
                filter?: Sheets.Schema.BasicFilter | null | undefined;
            }
            interface SetDataValidationRequest {
                filteredRowsIncluded?: boolean | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                rule?: Sheets.Schema.DataValidationRule | null | undefined;
            }
            interface Sheet {
                bandedRanges?: Sheets.Schema.BandedRange[] | null | undefined;
                basicFilter?: Sheets.Schema.BasicFilter | null | undefined;
                charts?: Sheets.Schema.EmbeddedChart[] | null | undefined;
                columnGroups?: Sheets.Schema.DimensionGroup[] | null | undefined;
                commentAnchors?: Sheets.Schema.CommentAnchor[] | null | undefined;
                conditionalFormats?: Sheets.Schema.ConditionalFormatRule[] | null | undefined;
                data?: Sheets.Schema.GridData[] | null | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | null | undefined;
                drawings?: Sheets.Schema.Drawing[] | null | undefined;
                embeddedImages?: Sheets.Schema.EmbeddedImage[] | null | undefined;
                filterViews?: Sheets.Schema.FilterView[] | null | undefined;
                merges?: Sheets.Schema.GridRange[] | null | undefined;
                properties?: Sheets.Schema.SheetProperties | null | undefined;
                protectedRanges?: Sheets.Schema.ProtectedRange[] | null | undefined;
                rowGroups?: Sheets.Schema.DimensionGroup[] | null | undefined;
                slicers?: Sheets.Schema.Slicer[] | null | undefined;
                tables?: Sheets.Schema.Table[] | null | undefined;
            }
            interface SheetProperties {
                dataSourceSheetProperties?: Sheets.Schema.DataSourceSheetProperties | null | undefined;
                gridProperties?: Sheets.Schema.GridProperties | null | undefined;
                hidden?: boolean | null | undefined;
                index?: number | null | undefined;
                rightToLeft?: boolean | null | undefined;
                sheetId?: number | null | undefined;
                sheetType?: "SHEET_TYPE_UNSPECIFIED" | "GRID" | "OBJECT" | "DATA_SOURCE" | null | undefined;
                tabColor?: Sheets.Schema.Color | null | undefined;
                tabColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                title?: string | null | undefined;
            }
            interface Slicer {
                position?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
                slicerId?: number | null | undefined;
                spec?: Sheets.Schema.SlicerSpec | null | undefined;
            }
            interface SlicerSpec {
                applyToPivotTables?: boolean | null | undefined;
                backgroundColor?: Sheets.Schema.Color | null | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                columnIndex?: number | null | undefined;
                dataRange?: Sheets.Schema.GridRange | null | undefined;
                filterCriteria?: Sheets.Schema.FilterCriteria | null | undefined;
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | null | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
                title?: string | null | undefined;
            }
            interface SortRangeRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
                sortSpecs?: Sheets.Schema.SortSpec[] | null | undefined;
            }
            interface SortSpec {
                backgroundColor?: Sheets.Schema.Color | null | undefined;
                backgroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                dataSourceColumnReference?: Sheets.Schema.DataSourceColumnReference | null | undefined;
                dimensionIndex?: number | null | undefined;
                foregroundColor?: Sheets.Schema.Color | null | undefined;
                foregroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                sortOrder?: "SORT_ORDER_UNSPECIFIED" | "ASCENDING" | "DESCENDING" | null | undefined;
            }
            interface SourceAndDestination {
                dimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                fillLength?: number | null | undefined;
                source?: Sheets.Schema.GridRange | null | undefined;
            }
            interface Spreadsheet {
                comments?: Sheets.Schema.CommentThread[] | null | undefined;
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | null
                    | undefined;
                dataSources?: Sheets.Schema.DataSource[] | null | undefined;
                dataSourceSchedules?: Sheets.Schema.DataSourceRefreshSchedule[] | null | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | null | undefined;
                namedRanges?: Sheets.Schema.NamedRange[] | null | undefined;
                properties?: Sheets.Schema.SpreadsheetProperties | null | undefined;
                sheets?: Sheets.Schema.Sheet[] | null | undefined;
                spreadsheetId?: string | null | undefined;
                spreadsheetUrl?: string | null | undefined;
            }
            interface SpreadsheetProperties {
                autoRecalc?: "RECALCULATION_INTERVAL_UNSPECIFIED" | "ON_CHANGE" | "MINUTE" | "HOUR" | null | undefined;
                defaultFormat?: Sheets.Schema.CellFormat | null | undefined;
                importFunctionsExternalUrlAccessAllowed?: boolean | null | undefined;
                iterativeCalculationSettings?:
                    | Sheets.Schema.IterativeCalculationSettings
                    | null
                    | undefined;
                locale?: string | null | undefined;
                spreadsheetTheme?: Sheets.Schema.SpreadsheetTheme | null | undefined;
                timeZone?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface SpreadsheetTheme {
                primaryFontFamily?: string | null | undefined;
                themeColors?: Sheets.Schema.ThemeColorPair[] | null | undefined;
            }
            interface Table {
                columnProperties?: Sheets.Schema.TableColumnProperties[] | null | undefined;
                name?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                rowsProperties?: Sheets.Schema.TableRowsProperties | null | undefined;
                tableId?: string | null | undefined;
            }
            interface TableColumnDataValidationRule {
                condition?: Sheets.Schema.BooleanCondition | null | undefined;
            }
            interface TableColumnProperties {
                columnIndex?: number | null | undefined;
                columnName?: string | null | undefined;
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
                    | null
                    | undefined;
                dataValidationRule?: Sheets.Schema.TableColumnDataValidationRule | null | undefined;
            }
            interface TableRowsProperties {
                firstBandColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                footerColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                secondBandColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
            }
            interface TextFormat {
                bold?: boolean | null | undefined;
                fontFamily?: string | null | undefined;
                fontSize?: number | null | undefined;
                foregroundColor?: Sheets.Schema.Color | null | undefined;
                foregroundColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                italic?: boolean | null | undefined;
                link?: Sheets.Schema.Link | null | undefined;
                strikethrough?: boolean | null | undefined;
                underline?: boolean | null | undefined;
            }
            interface TextFormatRun {
                format?: Sheets.Schema.TextFormat | null | undefined;
                startIndex?: number | null | undefined;
            }
            interface TextPosition {
                horizontalAlignment?: "HORIZONTAL_ALIGN_UNSPECIFIED" | "LEFT" | "CENTER" | "RIGHT" | null | undefined;
            }
            interface TextRotation {
                angle?: number | null | undefined;
                vertical?: boolean | null | undefined;
            }
            interface TextToColumnsRequest {
                delimiter?: string | null | undefined;
                delimiterType?:
                    | "DELIMITER_TYPE_UNSPECIFIED"
                    | "COMMA"
                    | "SEMICOLON"
                    | "PERIOD"
                    | "SPACE"
                    | "CUSTOM"
                    | "AUTODETECT"
                    | null
                    | undefined;
                source?: Sheets.Schema.GridRange | null | undefined;
            }
            interface ThemeColorPair {
                color?: Sheets.Schema.ColorStyle | null | undefined;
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
                    | null
                    | undefined;
            }
            interface TimeOfDay {
                hours?: number | null | undefined;
                minutes?: number | null | undefined;
                nanos?: number | null | undefined;
                seconds?: number | null | undefined;
            }
            interface TreemapChartColorScale {
                maxValueColor?: Sheets.Schema.Color | null | undefined;
                maxValueColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                midValueColor?: Sheets.Schema.Color | null | undefined;
                midValueColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                minValueColor?: Sheets.Schema.Color | null | undefined;
                minValueColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                noDataColor?: Sheets.Schema.Color | null | undefined;
                noDataColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
            }
            interface TreemapChartSpec {
                colorData?: Sheets.Schema.ChartData | null | undefined;
                colorScale?: Sheets.Schema.TreemapChartColorScale | null | undefined;
                headerColor?: Sheets.Schema.Color | null | undefined;
                headerColorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                hideTooltips?: boolean | null | undefined;
                hintedLevels?: number | null | undefined;
                labels?: Sheets.Schema.ChartData | null | undefined;
                levels?: number | null | undefined;
                maxValue?: number | null | undefined;
                minValue?: number | null | undefined;
                parentLabels?: Sheets.Schema.ChartData | null | undefined;
                sizeData?: Sheets.Schema.ChartData | null | undefined;
                textFormat?: Sheets.Schema.TextFormat | null | undefined;
            }
            interface TrimWhitespaceRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface TrimWhitespaceResponse {
                cellsChangedCount?: number | null | undefined;
            }
            interface UnmergeCellsRequest {
                range?: Sheets.Schema.GridRange | null | undefined;
            }
            interface UpdateBandingRequest {
                bandedRange?: Sheets.Schema.BandedRange | null | undefined;
                fields?: string | null | undefined;
            }
            interface UpdateBordersRequest {
                bottom?: Sheets.Schema.Border | null | undefined;
                innerHorizontal?: Sheets.Schema.Border | null | undefined;
                innerVertical?: Sheets.Schema.Border | null | undefined;
                left?: Sheets.Schema.Border | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                right?: Sheets.Schema.Border | null | undefined;
                top?: Sheets.Schema.Border | null | undefined;
            }
            interface UpdateCellsRequest {
                fields?: string | null | undefined;
                range?: Sheets.Schema.GridRange | null | undefined;
                rows?: Sheets.Schema.RowData[] | null | undefined;
                start?: Sheets.Schema.GridCoordinate | null | undefined;
            }
            interface UpdateChartSpecRequest {
                chartId?: number | null | undefined;
                spec?: Sheets.Schema.ChartSpec | null | undefined;
            }
            interface UpdateCommentPostRequest {
                commentId?: string | null | undefined;
                content?: string | null | undefined;
                postId?: string | null | undefined;
            }
            interface UpdateConditionalFormatRuleRequest {
                index?: number | null | undefined;
                newIndex?: number | null | undefined;
                rule?: Sheets.Schema.ConditionalFormatRule | null | undefined;
                sheetId?: number | null | undefined;
            }
            interface UpdateConditionalFormatRuleResponse {
                newIndex?: number | null | undefined;
                newRule?: Sheets.Schema.ConditionalFormatRule | null | undefined;
                oldIndex?: number | null | undefined;
                oldRule?: Sheets.Schema.ConditionalFormatRule | null | undefined;
            }
            interface UpdateDataSourceRequest {
                dataSource?: Sheets.Schema.DataSource | null | undefined;
                fields?: string | null | undefined;
            }
            interface UpdateDataSourceResponse {
                dataExecutionStatus?: Sheets.Schema.DataExecutionStatus | null | undefined;
                dataSource?: Sheets.Schema.DataSource | null | undefined;
            }
            interface UpdateDeveloperMetadataRequest {
                dataFilters?: Sheets.Schema.DataFilter[] | null | undefined;
                developerMetadata?: Sheets.Schema.DeveloperMetadata | null | undefined;
                fields?: string | null | undefined;
            }
            interface UpdateDeveloperMetadataResponse {
                developerMetadata?: Sheets.Schema.DeveloperMetadata[] | null | undefined;
            }
            interface UpdateDimensionGroupRequest {
                dimensionGroup?: Sheets.Schema.DimensionGroup | null | undefined;
                fields?: string | null | undefined;
            }
            interface UpdateDimensionPropertiesRequest {
                dataSourceSheetRange?: Sheets.Schema.DataSourceSheetDimensionRange | null | undefined;
                fields?: string | null | undefined;
                properties?: Sheets.Schema.DimensionProperties | null | undefined;
                range?: Sheets.Schema.DimensionRange | null | undefined;
            }
            interface UpdateEmbeddedObjectBorderRequest {
                border?: Sheets.Schema.EmbeddedObjectBorder | null | undefined;
                fields?: string | null | undefined;
                objectId?: number | null | undefined;
            }
            interface UpdateEmbeddedObjectPositionRequest {
                fields?: string | null | undefined;
                newPosition?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
                objectId?: number | null | undefined;
            }
            interface UpdateEmbeddedObjectPositionResponse {
                position?: Sheets.Schema.EmbeddedObjectPosition | null | undefined;
            }
            interface UpdateFilterViewRequest {
                fields?: string | null | undefined;
                filter?: Sheets.Schema.FilterView | null | undefined;
            }
            interface UpdateNamedRangeRequest {
                fields?: string | null | undefined;
                namedRange?: Sheets.Schema.NamedRange | null | undefined;
            }
            interface UpdateProtectedRangeRequest {
                fields?: string | null | undefined;
                protectedRange?: Sheets.Schema.ProtectedRange | null | undefined;
            }
            interface UpdateSheetPropertiesRequest {
                fields?: string | null | undefined;
                properties?: Sheets.Schema.SheetProperties | null | undefined;
            }
            interface UpdateSlicerSpecRequest {
                fields?: string | null | undefined;
                slicerId?: number | null | undefined;
                spec?: Sheets.Schema.SlicerSpec | null | undefined;
            }
            interface UpdateSpreadsheetPropertiesRequest {
                fields?: string | null | undefined;
                properties?: Sheets.Schema.SpreadsheetProperties | null | undefined;
            }
            interface UpdateTableRequest {
                fields?: string | null | undefined;
                table?: Sheets.Schema.Table | null | undefined;
            }
            interface UpdateValuesByDataFilterResponse {
                dataFilter?: Sheets.Schema.DataFilter | null | undefined;
                updatedCells?: number | null | undefined;
                updatedColumns?: number | null | undefined;
                updatedData?: Sheets.Schema.ValueRange | null | undefined;
                updatedRange?: string | null | undefined;
                updatedRows?: number | null | undefined;
            }
            interface UpdateValuesResponse {
                spreadsheetId?: string | null | undefined;
                updatedCells?: number | null | undefined;
                updatedColumns?: number | null | undefined;
                updatedData?: Sheets.Schema.ValueRange | null | undefined;
                updatedRange?: string | null | undefined;
                updatedRows?: number | null | undefined;
            }
            interface ValueRange {
                majorDimension?: "DIMENSION_UNSPECIFIED" | "ROWS" | "COLUMNS" | null | undefined;
                range?: string | null | undefined;
                values?: Array<Array<any>> | null | undefined;
            }
            interface WaterfallChartColumnStyle {
                color?: Sheets.Schema.Color | null | undefined;
                colorStyle?: Sheets.Schema.ColorStyle | null | undefined;
                label?: string | null | undefined;
            }
            interface WaterfallChartCustomSubtotal {
                dataIsSubtotal?: boolean | null | undefined;
                label?: string | null | undefined;
                subtotalIndex?: number | null | undefined;
            }
            interface WaterfallChartDomain {
                data?: Sheets.Schema.ChartData | null | undefined;
                reversed?: boolean | null | undefined;
            }
            interface WaterfallChartSeries {
                customSubtotals?: Sheets.Schema.WaterfallChartCustomSubtotal[] | null | undefined;
                data?: Sheets.Schema.ChartData | null | undefined;
                dataLabel?: Sheets.Schema.DataLabel | null | undefined;
                hideTrailingSubtotal?: boolean | null | undefined;
                negativeColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | null | undefined;
                positiveColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | null | undefined;
                subtotalColumnsStyle?: Sheets.Schema.WaterfallChartColumnStyle | null | undefined;
            }
            interface WaterfallChartSpec {
                connectorLineStyle?: Sheets.Schema.LineStyle | null | undefined;
                domain?: Sheets.Schema.WaterfallChartDomain | null | undefined;
                firstValueIsTotal?: boolean | null | undefined;
                hideConnectorLines?: boolean | null | undefined;
                series?: Sheets.Schema.WaterfallChartSeries[] | null | undefined;
                stackedType?: "WATERFALL_STACKED_TYPE_UNSPECIFIED" | "STACKED" | "SEQUENTIAL" | null | undefined;
                totalDataLabel?: Sheets.Schema.DataLabel | null | undefined;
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
