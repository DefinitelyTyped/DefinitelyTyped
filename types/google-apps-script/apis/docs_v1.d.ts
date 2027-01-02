declare namespace GoogleAppsScript {
    namespace Docs {
        namespace Collection {
            interface DocumentsCollection {
                batchUpdate(
                    $resource: Docs.Schema.BatchUpdateDocumentRequest,
                    documentId: string,
                ): Docs.Schema.BatchUpdateDocumentResponse;
                create(
                    $resource: Docs.Schema.Document,
                ): Docs.Schema.Document;
                get(
                    documentId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        commentsViewMode?:
                            | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                            | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                            | "COMMENTS_VIEW_MODE_OMITTED"
                            | "COMMENTS_VIEW_MODE_INCLUDED"
                            | null
                            | undefined;
                        includeTabsContent?: boolean | null | undefined;
                        suggestionsViewMode?:
                            | "DEFAULT_FOR_CURRENT_ACCESS"
                            | "SUGGESTIONS_INLINE"
                            | "PREVIEW_SUGGESTIONS_ACCEPTED"
                            | "PREVIEW_WITHOUT_SUGGESTIONS"
                            | null
                            | undefined;
                    },
                ): Docs.Schema.Document;
            }
        }
        namespace Schema {
            interface AcceptSuggestionRequest {
                suggestionId?: string | null | undefined;
            }
            interface AddCommentReplyRequest {
                commentId?: string | null | undefined;
                post?: Docs.Schema.Post | null | undefined;
                suggestionId?: string | null | undefined;
            }
            interface AddCommentReplyResponse {
                post?: Docs.Schema.Post | null | undefined;
            }
            interface AddDocumentTabRequest {
                tabProperties?: Docs.Schema.TabProperties | null | undefined;
            }
            interface AddDocumentTabResponse {
                tabProperties?: Docs.Schema.TabProperties | null | undefined;
            }
            interface AutoText {
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
                type?: "TYPE_UNSPECIFIED" | "PAGE_NUMBER" | "PAGE_COUNT" | null | undefined;
            }
            interface Background {
                color?: Docs.Schema.OptionalColor | null | undefined;
            }
            interface BackgroundSuggestionState {
                backgroundColorSuggested?: boolean | null | undefined;
            }
            interface BatchUpdateDocumentRequest {
                requests?: Docs.Schema.Request[] | null | undefined;
                writeControl?: Docs.Schema.WriteControl | null | undefined;
            }
            interface BatchUpdateDocumentResponse {
                commentUpdateState?:
                    | "COMMENT_UPDATE_STATE_UNSPECIFIED"
                    | "NO_UPDATES_REQUESTED"
                    | "ALL_SAVED"
                    | "ALL_FAILED_UNKNOWN_REASON"
                    | null
                    | undefined;
                documentId?: string | null | undefined;
                replies?: Docs.Schema.Response[] | null | undefined;
                suggestionResponses?: Docs.Schema.SuggestionResponse[] | null | undefined;
                writeControl?: Docs.Schema.WriteControl | null | undefined;
            }
            interface Body {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
            }
            interface BookmarkLink {
                id?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface Bullet {
                listId?: string | null | undefined;
                nestingLevel?: number | null | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface BulletSuggestionState {
                listIdSuggested?: boolean | null | undefined;
                nestingLevelSuggested?: boolean | null | undefined;
                textStyleSuggestionState?: Docs.Schema.TextStyleSuggestionState | null | undefined;
            }
            interface Color {
                rgbColor?: Docs.Schema.RgbColor | null | undefined;
            }
            interface ColumnBreak {
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface CommentAnchor {
                anchorId?: string | null | undefined;
                ranges?: Docs.Schema.Range[] | null | undefined;
            }
            interface CommentThread {
                anchorId?: string | null | undefined;
                commentId?: string | null | undefined;
                headPost?: Docs.Schema.Post | null | undefined;
                plainTextQuote?: string | null | undefined;
                replies?: Docs.Schema.Post[] | null | undefined;
                status?: "STATUS_UNSPECIFIED" | "OPEN" | "RESOLVED" | null | undefined;
            }
            interface CreateDropdownDefinitionRequest {
                dropdownDefinition?: Docs.Schema.DropdownDefinition | null | undefined;
                tabId?: string | null | undefined;
            }
            interface CreateDropdownDefinitionResponse {
                dropdownDefinition?: Docs.Schema.DropdownDefinition | null | undefined;
            }
            interface CreateFooterRequest {
                sectionBreakLocation?: Docs.Schema.Location | null | undefined;
                type?: "HEADER_FOOTER_TYPE_UNSPECIFIED" | "DEFAULT" | null | undefined;
            }
            interface CreateFooterResponse {
                footerId?: string | null | undefined;
            }
            interface CreateFootnoteRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
            }
            interface CreateFootnoteResponse {
                footnoteId?: string | null | undefined;
            }
            interface CreateHeaderRequest {
                sectionBreakLocation?: Docs.Schema.Location | null | undefined;
                type?: "HEADER_FOOTER_TYPE_UNSPECIFIED" | "DEFAULT" | null | undefined;
            }
            interface CreateHeaderResponse {
                headerId?: string | null | undefined;
            }
            interface CreateNamedRangeRequest {
                name?: string | null | undefined;
                range?: Docs.Schema.Range | null | undefined;
            }
            interface CreateNamedRangeResponse {
                namedRangeId?: string | null | undefined;
            }
            interface CreateParagraphBulletsRequest {
                bulletPreset?:
                    | "BULLET_GLYPH_PRESET_UNSPECIFIED"
                    | "BULLET_DISC_CIRCLE_SQUARE"
                    | "BULLET_DIAMONDX_ARROW3D_SQUARE"
                    | "BULLET_CHECKBOX"
                    | "BULLET_ARROW_DIAMOND_DISC"
                    | "BULLET_STAR_CIRCLE_SQUARE"
                    | "BULLET_ARROW3D_CIRCLE_SQUARE"
                    | "BULLET_LEFTTRIANGLE_DIAMOND_DISC"
                    | "BULLET_DIAMONDX_HOLLOWDIAMOND_SQUARE"
                    | "BULLET_DIAMOND_CIRCLE_SQUARE"
                    | "NUMBERED_DECIMAL_ALPHA_ROMAN"
                    | "NUMBERED_DECIMAL_ALPHA_ROMAN_PARENS"
                    | "NUMBERED_DECIMAL_NESTED"
                    | "NUMBERED_UPPERALPHA_ALPHA_ROMAN"
                    | "NUMBERED_UPPERROMAN_UPPERALPHA_DECIMAL"
                    | "NUMBERED_ZERODECIMAL_ALPHA_ROMAN"
                    | null
                    | undefined;
                range?: Docs.Schema.Range | null | undefined;
            }
            interface CropProperties {
                angle?: number | null | undefined;
                offsetBottom?: number | null | undefined;
                offsetLeft?: number | null | undefined;
                offsetRight?: number | null | undefined;
                offsetTop?: number | null | undefined;
            }
            interface CropPropertiesSuggestionState {
                angleSuggested?: boolean | null | undefined;
                offsetBottomSuggested?: boolean | null | undefined;
                offsetLeftSuggested?: boolean | null | undefined;
                offsetRightSuggested?: boolean | null | undefined;
                offsetTopSuggested?: boolean | null | undefined;
            }
            interface DateElement {
                dateElementProperties?: Docs.Schema.DateElementProperties | null | undefined;
                dateId?: string | null | undefined;
                suggestedDateElementPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedDateElementProperties>
                    | null
                    | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface DateElementProperties {
                dateFormat?:
                    | "DATE_FORMAT_UNSPECIFIED"
                    | "DATE_FORMAT_CUSTOM"
                    | "DATE_FORMAT_MONTH_DAY_ABBREVIATED"
                    | "DATE_FORMAT_MONTH_DAY_FULL"
                    | "DATE_FORMAT_MONTH_DAY_YEAR_ABBREVIATED"
                    | "DATE_FORMAT_ISO8601"
                    | null
                    | undefined;
                displayText?: string | null | undefined;
                locale?: string | null | undefined;
                timeFormat?:
                    | "TIME_FORMAT_UNSPECIFIED"
                    | "TIME_FORMAT_DISABLED"
                    | "TIME_FORMAT_HOUR_MINUTE"
                    | "TIME_FORMAT_HOUR_MINUTE_TIMEZONE"
                    | null
                    | undefined;
                timestamp?: string | null | undefined;
                timeZoneId?: string | null | undefined;
            }
            interface DateElementPropertiesSuggestionState {
                dateFormatSuggested?: boolean | null | undefined;
                localeSuggested?: boolean | null | undefined;
                timeFormatSuggested?: boolean | null | undefined;
                timestampSuggested?: boolean | null | undefined;
                timeZoneIdSuggested?: boolean | null | undefined;
            }
            interface DeleteCommentReplyRequest {
                commentId?: string | null | undefined;
                postId?: string | null | undefined;
                suggestionId?: string | null | undefined;
            }
            interface DeleteCommentRequest {
                commentId?: string | null | undefined;
            }
            interface DeleteContentRangeRequest {
                range?: Docs.Schema.Range | null | undefined;
            }
            interface DeleteDropdownDefinitionRequest {
                dropdownDefinitionId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface DeleteFooterRequest {
                footerId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface DeleteHeaderRequest {
                headerId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface DeleteNamedRangeRequest {
                name?: string | null | undefined;
                namedRangeId?: string | null | undefined;
                tabsCriteria?: Docs.Schema.TabsCriteria | null | undefined;
            }
            interface DeleteParagraphBulletsRequest {
                range?: Docs.Schema.Range | null | undefined;
            }
            interface DeletePositionedObjectRequest {
                objectId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface DeleteSuggestionRequest {
                suggestionId?: string | null | undefined;
            }
            interface DeleteTableColumnRequest {
                tableCellLocation?: Docs.Schema.TableCellLocation | null | undefined;
            }
            interface DeleteTableRowRequest {
                tableCellLocation?: Docs.Schema.TableCellLocation | null | undefined;
            }
            interface DeleteTabRequest {
                tabId?: string | null | undefined;
            }
            interface Dimension {
                magnitude?: number | null | undefined;
                unit?: "UNIT_UNSPECIFIED" | "PT" | null | undefined;
            }
            interface Document {
                body?: Docs.Schema.Body | null | undefined;
                comments?: Docs.Schema.CommentThread[] | null | undefined;
                commentsViewMode?:
                    | "COMMENTS_VIEW_MODE_UNSPECIFIED"
                    | "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS"
                    | "COMMENTS_VIEW_MODE_OMITTED"
                    | "COMMENTS_VIEW_MODE_INCLUDED"
                    | null
                    | undefined;
                documentId?: string | null | undefined;
                documentStyle?: Docs.Schema.DocumentStyle | null | undefined;
                footers?: Record<string, Docs.Schema.Footer> | null | undefined;
                footnotes?: Record<string, Docs.Schema.Footnote> | null | undefined;
                headers?: Record<string, Docs.Schema.Header> | null | undefined;
                inlineObjects?: Record<string, Docs.Schema.InlineObject> | null | undefined;
                lists?: Record<string, Docs.Schema.List> | null | undefined;
                namedRanges?: Record<string, Docs.Schema.NamedRanges> | null | undefined;
                namedStyles?: Docs.Schema.NamedStyles | null | undefined;
                positionedObjects?: Record<string, Docs.Schema.PositionedObject> | null | undefined;
                revisionId?: string | null | undefined;
                suggestedDocumentStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedDocumentStyle>
                    | null
                    | undefined;
                suggestedNamedStylesChanges?:
                    | Record<string, Docs.Schema.SuggestedNamedStyles>
                    | null
                    | undefined;
                suggestions?: Docs.Schema.SuggestionThread[] | null | undefined;
                suggestionsViewMode?:
                    | "DEFAULT_FOR_CURRENT_ACCESS"
                    | "SUGGESTIONS_INLINE"
                    | "PREVIEW_SUGGESTIONS_ACCEPTED"
                    | "PREVIEW_WITHOUT_SUGGESTIONS"
                    | null
                    | undefined;
                tabs?: Docs.Schema.Tab[] | null | undefined;
                title?: string | null | undefined;
            }
            interface DocumentFormat {
                documentMode?: "DOCUMENT_MODE_UNSPECIFIED" | "PAGES" | "PAGELESS" | null | undefined;
            }
            interface DocumentStyle {
                background?: Docs.Schema.Background | null | undefined;
                defaultFooterId?: string | null | undefined;
                defaultHeaderId?: string | null | undefined;
                documentFormat?: Docs.Schema.DocumentFormat | null | undefined;
                evenPageFooterId?: string | null | undefined;
                evenPageHeaderId?: string | null | undefined;
                firstPageFooterId?: string | null | undefined;
                firstPageHeaderId?: string | null | undefined;
                flipPageOrientation?: boolean | null | undefined;
                marginBottom?: Docs.Schema.Dimension | null | undefined;
                marginFooter?: Docs.Schema.Dimension | null | undefined;
                marginHeader?: Docs.Schema.Dimension | null | undefined;
                marginLeft?: Docs.Schema.Dimension | null | undefined;
                marginRight?: Docs.Schema.Dimension | null | undefined;
                marginTop?: Docs.Schema.Dimension | null | undefined;
                pageNumberStart?: number | null | undefined;
                pageSize?: Docs.Schema.Size | null | undefined;
                useCustomHeaderFooterMargins?: boolean | null | undefined;
                useEvenPageHeaderFooter?: boolean | null | undefined;
                useFirstPageHeaderFooter?: boolean | null | undefined;
            }
            interface DocumentStyleSuggestionState {
                backgroundSuggestionState?: Docs.Schema.BackgroundSuggestionState | null | undefined;
                defaultFooterIdSuggested?: boolean | null | undefined;
                defaultHeaderIdSuggested?: boolean | null | undefined;
                evenPageFooterIdSuggested?: boolean | null | undefined;
                evenPageHeaderIdSuggested?: boolean | null | undefined;
                firstPageFooterIdSuggested?: boolean | null | undefined;
                firstPageHeaderIdSuggested?: boolean | null | undefined;
                flipPageOrientationSuggested?: boolean | null | undefined;
                marginBottomSuggested?: boolean | null | undefined;
                marginFooterSuggested?: boolean | null | undefined;
                marginHeaderSuggested?: boolean | null | undefined;
                marginLeftSuggested?: boolean | null | undefined;
                marginRightSuggested?: boolean | null | undefined;
                marginTopSuggested?: boolean | null | undefined;
                pageNumberStartSuggested?: boolean | null | undefined;
                pageSizeSuggestionState?: Docs.Schema.SizeSuggestionState | null | undefined;
                useCustomHeaderFooterMarginsSuggested?: boolean | null | undefined;
                useEvenPageHeaderFooterSuggested?: boolean | null | undefined;
                useFirstPageHeaderFooterSuggested?: boolean | null | undefined;
            }
            interface DocumentTab {
                body?: Docs.Schema.Body | null | undefined;
                commentAnchors?: Record<string, Docs.Schema.CommentAnchor> | null | undefined;
                documentStyle?: Docs.Schema.DocumentStyle | null | undefined;
                dropdownDefinitions?: Record<string, Docs.Schema.DropdownDefinition> | null | undefined;
                footers?: Record<string, Docs.Schema.Footer> | null | undefined;
                footnotes?: Record<string, Docs.Schema.Footnote> | null | undefined;
                headers?: Record<string, Docs.Schema.Header> | null | undefined;
                inlineObjects?: Record<string, Docs.Schema.InlineObject> | null | undefined;
                lists?: Record<string, Docs.Schema.List> | null | undefined;
                namedRanges?: Record<string, Docs.Schema.NamedRanges> | null | undefined;
                namedStyles?: Docs.Schema.NamedStyles | null | undefined;
                positionedObjects?: Record<string, Docs.Schema.PositionedObject> | null | undefined;
                suggestedDocumentStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedDocumentStyle>
                    | null
                    | undefined;
                suggestedNamedStylesChanges?:
                    | Record<string, Docs.Schema.SuggestedNamedStyles>
                    | null
                    | undefined;
            }
            interface Dropdown {
                dropdownId?: string | null | undefined;
                dropdownProperties?: Docs.Schema.DropdownProperties | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedDropdownPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedDropdownProperties>
                    | null
                    | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface DropdownDefinition {
                dropdownDefinitionId?: string | null | undefined;
                dropdownDefinitionProperties?: Docs.Schema.DropdownDefinitionProperties | null | undefined;
                suggestedDeletionId?: string | null | undefined;
                suggestedDropdownDefinitionPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedDropdownDefinitionProperties>
                    | null
                    | undefined;
                suggestedInsertionId?: string | null | undefined;
            }
            interface DropdownDefinitionProperties {
                options?: Docs.Schema.DropdownOption[] | null | undefined;
                title?: string | null | undefined;
            }
            interface DropdownDefinitionPropertiesSuggestionState {
                optionsSuggested?: boolean | null | undefined;
                titleSuggested?: boolean | null | undefined;
            }
            interface DropdownOption {
                displayValue?: string | null | undefined;
                optionId?: string | null | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface DropdownProperties {
                displayValue?: string | null | undefined;
                dropdownDefinitionId?: string | null | undefined;
                selectedOptionId?: string | null | undefined;
            }
            interface DropdownPropertiesSuggestionState {
                selectedOptionIdSuggested?: boolean | null | undefined;
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface EmbeddedDrawingProperties {
            }
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface EmbeddedDrawingPropertiesSuggestionState {
            }
            interface EmbeddedObject {
                description?: string | null | undefined;
                embeddedDrawingProperties?: Docs.Schema.EmbeddedDrawingProperties | null | undefined;
                embeddedObjectBorder?: Docs.Schema.EmbeddedObjectBorder | null | undefined;
                imageProperties?: Docs.Schema.ImageProperties | null | undefined;
                linkedContentReference?: Docs.Schema.LinkedContentReference | null | undefined;
                marginBottom?: Docs.Schema.Dimension | null | undefined;
                marginLeft?: Docs.Schema.Dimension | null | undefined;
                marginRight?: Docs.Schema.Dimension | null | undefined;
                marginTop?: Docs.Schema.Dimension | null | undefined;
                size?: Docs.Schema.Size | null | undefined;
                title?: string | null | undefined;
            }
            interface EmbeddedObjectBorder {
                color?: Docs.Schema.OptionalColor | null | undefined;
                dashStyle?: "DASH_STYLE_UNSPECIFIED" | "SOLID" | "DOT" | "DASH" | null | undefined;
                propertyState?: "RENDERED" | "NOT_RENDERED" | null | undefined;
                width?: Docs.Schema.Dimension | null | undefined;
            }
            interface EmbeddedObjectBorderSuggestionState {
                colorSuggested?: boolean | null | undefined;
                dashStyleSuggested?: boolean | null | undefined;
                propertyStateSuggested?: boolean | null | undefined;
                widthSuggested?: boolean | null | undefined;
            }
            interface EmbeddedObjectSuggestionState {
                descriptionSuggested?: boolean | null | undefined;
                embeddedDrawingPropertiesSuggestionState?:
                    | Docs.Schema.EmbeddedDrawingPropertiesSuggestionState
                    | null
                    | undefined;
                embeddedObjectBorderSuggestionState?:
                    | Docs.Schema.EmbeddedObjectBorderSuggestionState
                    | null
                    | undefined;
                imagePropertiesSuggestionState?:
                    | Docs.Schema.ImagePropertiesSuggestionState
                    | null
                    | undefined;
                linkedContentReferenceSuggestionState?:
                    | Docs.Schema.LinkedContentReferenceSuggestionState
                    | null
                    | undefined;
                marginBottomSuggested?: boolean | null | undefined;
                marginLeftSuggested?: boolean | null | undefined;
                marginRightSuggested?: boolean | null | undefined;
                marginTopSuggested?: boolean | null | undefined;
                sizeSuggestionState?: Docs.Schema.SizeSuggestionState | null | undefined;
                titleSuggested?: boolean | null | undefined;
            }
            interface EndOfSegmentLocation {
                segmentId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface Equation {
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
            }
            interface Footer {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
                footerId?: string | null | undefined;
            }
            interface Footnote {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
                footnoteId?: string | null | undefined;
            }
            interface FootnoteReference {
                footnoteId?: string | null | undefined;
                footnoteNumber?: string | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface Header {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
                headerId?: string | null | undefined;
            }
            interface HeadingLink {
                id?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface HorizontalRule {
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface ImageProperties {
                angle?: number | null | undefined;
                brightness?: number | null | undefined;
                contentUri?: string | null | undefined;
                contrast?: number | null | undefined;
                cropProperties?: Docs.Schema.CropProperties | null | undefined;
                sourceUri?: string | null | undefined;
                transparency?: number | null | undefined;
            }
            interface ImagePropertiesSuggestionState {
                angleSuggested?: boolean | null | undefined;
                brightnessSuggested?: boolean | null | undefined;
                contentUriSuggested?: boolean | null | undefined;
                contrastSuggested?: boolean | null | undefined;
                cropPropertiesSuggestionState?:
                    | Docs.Schema.CropPropertiesSuggestionState
                    | null
                    | undefined;
                sourceUriSuggested?: boolean | null | undefined;
                transparencySuggested?: boolean | null | undefined;
            }
            interface InlineObject {
                inlineObjectProperties?: Docs.Schema.InlineObjectProperties | null | undefined;
                objectId?: string | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInlineObjectPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedInlineObjectProperties>
                    | null
                    | undefined;
                suggestedInsertionId?: string | null | undefined;
            }
            interface InlineObjectElement {
                inlineObjectId?: string | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface InlineObjectProperties {
                embeddedObject?: Docs.Schema.EmbeddedObject | null | undefined;
            }
            interface InlineObjectPropertiesSuggestionState {
                embeddedObjectSuggestionState?:
                    | Docs.Schema.EmbeddedObjectSuggestionState
                    | null
                    | undefined;
            }
            interface InsertCommentRequest {
                assigneeEmailAddress?: string | null | undefined;
                content?: string | null | undefined;
                range?: Docs.Schema.Range | null | undefined;
            }
            interface InsertCommentResponse {
                commentThread?: Docs.Schema.CommentThread | null | undefined;
            }
            interface InsertDateRequest {
                dateElementProperties?: Docs.Schema.DateElementProperties | null | undefined;
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
            }
            interface InsertDropdownRequest {
                dropdownDefinitionId?: string | null | undefined;
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                selectedOptionId?: string | null | undefined;
            }
            interface InsertDropdownResponse {
                dropdown?: Docs.Schema.Dropdown | null | undefined;
            }
            interface InsertInlineImageRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                objectSize?: Docs.Schema.Size | null | undefined;
                uri?: string | null | undefined;
            }
            interface InsertInlineImageResponse {
                objectId?: string | null | undefined;
            }
            interface InsertInlineSheetsChartResponse {
                objectId?: string | null | undefined;
            }
            interface InsertPageBreakRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
            }
            interface InsertPersonRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                personProperties?: Docs.Schema.PersonProperties | null | undefined;
            }
            interface InsertRichLinkRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                richLinkProperties?: Docs.Schema.RichLinkProperties | null | undefined;
            }
            interface InsertSectionBreakRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                sectionType?: "SECTION_TYPE_UNSPECIFIED" | "CONTINUOUS" | "NEXT_PAGE" | null | undefined;
            }
            interface InsertTableColumnRequest {
                insertRight?: boolean | null | undefined;
                tableCellLocation?: Docs.Schema.TableCellLocation | null | undefined;
            }
            interface InsertTableRequest {
                columns?: number | null | undefined;
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                rows?: number | null | undefined;
            }
            interface InsertTableRowRequest {
                insertBelow?: boolean | null | undefined;
                tableCellLocation?: Docs.Schema.TableCellLocation | null | undefined;
            }
            interface InsertTextRequest {
                endOfSegmentLocation?: Docs.Schema.EndOfSegmentLocation | null | undefined;
                location?: Docs.Schema.Location | null | undefined;
                text?: string | null | undefined;
            }
            interface Link {
                bookmark?: Docs.Schema.BookmarkLink | null | undefined;
                bookmarkId?: string | null | undefined;
                heading?: Docs.Schema.HeadingLink | null | undefined;
                headingId?: string | null | undefined;
                tabId?: string | null | undefined;
                url?: string | null | undefined;
            }
            interface LinkedContentReference {
                sheetsChartReference?: Docs.Schema.SheetsChartReference | null | undefined;
            }
            interface LinkedContentReferenceSuggestionState {
                sheetsChartReferenceSuggestionState?:
                    | Docs.Schema.SheetsChartReferenceSuggestionState
                    | null
                    | undefined;
            }
            interface List {
                listProperties?: Docs.Schema.ListProperties | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionId?: string | null | undefined;
                suggestedListPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedListProperties>
                    | null
                    | undefined;
            }
            interface ListProperties {
                nestingLevels?: Docs.Schema.NestingLevel[] | null | undefined;
            }
            interface ListPropertiesSuggestionState {
                nestingLevelsSuggestionStates?:
                    | Docs.Schema.NestingLevelSuggestionState[]
                    | null
                    | undefined;
            }
            interface Location {
                index?: number | null | undefined;
                segmentId?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface MergeTableCellsRequest {
                tableRange?: Docs.Schema.TableRange | null | undefined;
            }
            interface NamedRange {
                name?: string | null | undefined;
                namedRangeId?: string | null | undefined;
                ranges?: Docs.Schema.Range[] | null | undefined;
            }
            interface NamedRanges {
                name?: string | null | undefined;
                namedRanges?: Docs.Schema.NamedRange[] | null | undefined;
            }
            interface NamedStyle {
                namedStyleType?:
                    | "NAMED_STYLE_TYPE_UNSPECIFIED"
                    | "NORMAL_TEXT"
                    | "TITLE"
                    | "SUBTITLE"
                    | "HEADING_1"
                    | "HEADING_2"
                    | "HEADING_3"
                    | "HEADING_4"
                    | "HEADING_5"
                    | "HEADING_6"
                    | null
                    | undefined;
                paragraphStyle?: Docs.Schema.ParagraphStyle | null | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface NamedStyles {
                styles?: Docs.Schema.NamedStyle[] | null | undefined;
            }
            interface NamedStylesSuggestionState {
                stylesSuggestionStates?: Docs.Schema.NamedStyleSuggestionState[] | null | undefined;
            }
            interface NamedStyleSuggestionState {
                namedStyleType?:
                    | "NAMED_STYLE_TYPE_UNSPECIFIED"
                    | "NORMAL_TEXT"
                    | "TITLE"
                    | "SUBTITLE"
                    | "HEADING_1"
                    | "HEADING_2"
                    | "HEADING_3"
                    | "HEADING_4"
                    | "HEADING_5"
                    | "HEADING_6"
                    | null
                    | undefined;
                paragraphStyleSuggestionState?:
                    | Docs.Schema.ParagraphStyleSuggestionState
                    | null
                    | undefined;
                textStyleSuggestionState?: Docs.Schema.TextStyleSuggestionState | null | undefined;
            }
            interface NestingLevel {
                bulletAlignment?: "BULLET_ALIGNMENT_UNSPECIFIED" | "START" | "CENTER" | "END" | null | undefined;
                glyphFormat?: string | null | undefined;
                glyphSymbol?: string | null | undefined;
                glyphType?:
                    | "GLYPH_TYPE_UNSPECIFIED"
                    | "NONE"
                    | "DECIMAL"
                    | "ZERO_DECIMAL"
                    | "UPPER_ALPHA"
                    | "ALPHA"
                    | "UPPER_ROMAN"
                    | "ROMAN"
                    | null
                    | undefined;
                indentFirstLine?: Docs.Schema.Dimension | null | undefined;
                indentStart?: Docs.Schema.Dimension | null | undefined;
                startNumber?: number | null | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface NestingLevelSuggestionState {
                bulletAlignmentSuggested?: boolean | null | undefined;
                glyphFormatSuggested?: boolean | null | undefined;
                glyphSymbolSuggested?: boolean | null | undefined;
                glyphTypeSuggested?: boolean | null | undefined;
                indentFirstLineSuggested?: boolean | null | undefined;
                indentStartSuggested?: boolean | null | undefined;
                startNumberSuggested?: boolean | null | undefined;
                textStyleSuggestionState?: Docs.Schema.TextStyleSuggestionState | null | undefined;
            }
            interface ObjectReferences {
                objectIds?: Array<string> | null | undefined;
            }
            interface OptionalColor {
                color?: Docs.Schema.Color | null | undefined;
            }
            interface PageBreak {
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface Paragraph {
                bullet?: Docs.Schema.Bullet | null | undefined;
                elements?: Docs.Schema.ParagraphElement[] | null | undefined;
                paragraphStyle?: Docs.Schema.ParagraphStyle | null | undefined;
                positionedObjectIds?: Array<string> | null | undefined;
                suggestedBulletChanges?: Record<string, Docs.Schema.SuggestedBullet> | null | undefined;
                suggestedParagraphStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedParagraphStyle>
                    | null
                    | undefined;
                suggestedPositionedObjectIds?:
                    | Record<string, Docs.Schema.ObjectReferences>
                    | null
                    | undefined;
            }
            interface ParagraphBorder {
                color?: Docs.Schema.OptionalColor | null | undefined;
                dashStyle?: "DASH_STYLE_UNSPECIFIED" | "SOLID" | "DOT" | "DASH" | null | undefined;
                padding?: Docs.Schema.Dimension | null | undefined;
                width?: Docs.Schema.Dimension | null | undefined;
            }
            interface ParagraphElement {
                autoText?: Docs.Schema.AutoText | null | undefined;
                columnBreak?: Docs.Schema.ColumnBreak | null | undefined;
                dateElement?: Docs.Schema.DateElement | null | undefined;
                dropdown?: Docs.Schema.Dropdown | null | undefined;
                endIndex?: number | null | undefined;
                equation?: Docs.Schema.Equation | null | undefined;
                footnoteReference?: Docs.Schema.FootnoteReference | null | undefined;
                horizontalRule?: Docs.Schema.HorizontalRule | null | undefined;
                inlineObjectElement?: Docs.Schema.InlineObjectElement | null | undefined;
                pageBreak?: Docs.Schema.PageBreak | null | undefined;
                person?: Docs.Schema.Person | null | undefined;
                richLink?: Docs.Schema.RichLink | null | undefined;
                startIndex?: number | null | undefined;
                textRun?: Docs.Schema.TextRun | null | undefined;
            }
            interface ParagraphStyle {
                alignment?: "ALIGNMENT_UNSPECIFIED" | "START" | "CENTER" | "END" | "JUSTIFIED" | null | undefined;
                avoidWidowAndOrphan?: boolean | null | undefined;
                borderBetween?: Docs.Schema.ParagraphBorder | null | undefined;
                borderBottom?: Docs.Schema.ParagraphBorder | null | undefined;
                borderLeft?: Docs.Schema.ParagraphBorder | null | undefined;
                borderRight?: Docs.Schema.ParagraphBorder | null | undefined;
                borderTop?: Docs.Schema.ParagraphBorder | null | undefined;
                direction?: "CONTENT_DIRECTION_UNSPECIFIED" | "LEFT_TO_RIGHT" | "RIGHT_TO_LEFT" | null | undefined;
                headingId?: string | null | undefined;
                indentEnd?: Docs.Schema.Dimension | null | undefined;
                indentFirstLine?: Docs.Schema.Dimension | null | undefined;
                indentStart?: Docs.Schema.Dimension | null | undefined;
                keepLinesTogether?: boolean | null | undefined;
                keepWithNext?: boolean | null | undefined;
                lineSpacing?: number | null | undefined;
                namedStyleType?:
                    | "NAMED_STYLE_TYPE_UNSPECIFIED"
                    | "NORMAL_TEXT"
                    | "TITLE"
                    | "SUBTITLE"
                    | "HEADING_1"
                    | "HEADING_2"
                    | "HEADING_3"
                    | "HEADING_4"
                    | "HEADING_5"
                    | "HEADING_6"
                    | null
                    | undefined;
                pageBreakBefore?: boolean | null | undefined;
                shading?: Docs.Schema.Shading | null | undefined;
                spaceAbove?: Docs.Schema.Dimension | null | undefined;
                spaceBelow?: Docs.Schema.Dimension | null | undefined;
                spacingMode?: "SPACING_MODE_UNSPECIFIED" | "NEVER_COLLAPSE" | "COLLAPSE_LISTS" | null | undefined;
                tabStops?: Docs.Schema.TabStop[] | null | undefined;
            }
            interface ParagraphStyleSuggestionState {
                alignmentSuggested?: boolean | null | undefined;
                avoidWidowAndOrphanSuggested?: boolean | null | undefined;
                borderBetweenSuggested?: boolean | null | undefined;
                borderBottomSuggested?: boolean | null | undefined;
                borderLeftSuggested?: boolean | null | undefined;
                borderRightSuggested?: boolean | null | undefined;
                borderTopSuggested?: boolean | null | undefined;
                directionSuggested?: boolean | null | undefined;
                headingIdSuggested?: boolean | null | undefined;
                indentEndSuggested?: boolean | null | undefined;
                indentFirstLineSuggested?: boolean | null | undefined;
                indentStartSuggested?: boolean | null | undefined;
                keepLinesTogetherSuggested?: boolean | null | undefined;
                keepWithNextSuggested?: boolean | null | undefined;
                lineSpacingSuggested?: boolean | null | undefined;
                namedStyleTypeSuggested?: boolean | null | undefined;
                pageBreakBeforeSuggested?: boolean | null | undefined;
                shadingSuggestionState?: Docs.Schema.ShadingSuggestionState | null | undefined;
                spaceAboveSuggested?: boolean | null | undefined;
                spaceBelowSuggested?: boolean | null | undefined;
                spacingModeSuggested?: boolean | null | undefined;
            }
            interface Person {
                personId?: string | null | undefined;
                personProperties?: Docs.Schema.PersonProperties | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface PersonProperties {
                email?: string | null | undefined;
                name?: string | null | undefined;
            }
            interface PinTableHeaderRowsRequest {
                pinnedHeaderRowsCount?: number | null | undefined;
                tableStartLocation?: Docs.Schema.Location | null | undefined;
            }
            interface PositionedObject {
                objectId?: string | null | undefined;
                positionedObjectProperties?: Docs.Schema.PositionedObjectProperties | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionId?: string | null | undefined;
                suggestedPositionedObjectPropertiesChanges?:
                    | Record<string, Docs.Schema.SuggestedPositionedObjectProperties>
                    | null
                    | undefined;
            }
            interface PositionedObjectPositioning {
                layout?:
                    | "POSITIONED_OBJECT_LAYOUT_UNSPECIFIED"
                    | "WRAP_TEXT"
                    | "BREAK_LEFT"
                    | "BREAK_RIGHT"
                    | "BREAK_LEFT_RIGHT"
                    | "IN_FRONT_OF_TEXT"
                    | "BEHIND_TEXT"
                    | null
                    | undefined;
                leftOffset?: Docs.Schema.Dimension | null | undefined;
                topOffset?: Docs.Schema.Dimension | null | undefined;
            }
            interface PositionedObjectPositioningSuggestionState {
                layoutSuggested?: boolean | null | undefined;
                leftOffsetSuggested?: boolean | null | undefined;
                topOffsetSuggested?: boolean | null | undefined;
            }
            interface PositionedObjectProperties {
                embeddedObject?: Docs.Schema.EmbeddedObject | null | undefined;
                positioning?: Docs.Schema.PositionedObjectPositioning | null | undefined;
            }
            interface PositionedObjectPropertiesSuggestionState {
                embeddedObjectSuggestionState?:
                    | Docs.Schema.EmbeddedObjectSuggestionState
                    | null
                    | undefined;
                positioningSuggestionState?:
                    | Docs.Schema.PositionedObjectPositioningSuggestionState
                    | null
                    | undefined;
            }
            interface Post {
                assigneeEmail?: string | null | undefined;
                author?: Docs.Schema.PostAuthor | null | undefined;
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
                fromCopiedDocument?: boolean | null | undefined;
                fromDocumentComparison?: boolean | null | undefined;
                fromImportedDocument?: boolean | null | undefined;
                postId?: string | null | undefined;
                suggestionAction?:
                    | "SUGGESTION_ACTION_TYPE_UNSPECIFIED"
                    | "NO_SUGGESTION_ACTION_CHANGE"
                    | "ACCEPT"
                    | "REJECT"
                    | null
                    | undefined;
                updateTime?: string | null | undefined;
            }
            interface PostAuthor {
                anonymous?: boolean | null | undefined;
                displayName?: string | null | undefined;
                me?: boolean | null | undefined;
                user?: string | null | undefined;
            }
            interface Range {
                endIndex?: number | null | undefined;
                segmentId?: string | null | undefined;
                startIndex?: number | null | undefined;
                tabId?: string | null | undefined;
            }
            interface RejectSuggestionRequest {
                suggestionId?: string | null | undefined;
            }
            interface ReplaceAllTextRequest {
                containsText?: Docs.Schema.SubstringMatchCriteria | null | undefined;
                replaceText?: string | null | undefined;
                tabsCriteria?: Docs.Schema.TabsCriteria | null | undefined;
            }
            interface ReplaceAllTextResponse {
                occurrencesChanged?: number | null | undefined;
            }
            interface ReplaceImageRequest {
                imageObjectId?: string | null | undefined;
                imageReplaceMethod?: "IMAGE_REPLACE_METHOD_UNSPECIFIED" | "CENTER_CROP" | null | undefined;
                tabId?: string | null | undefined;
                uri?: string | null | undefined;
            }
            interface ReplaceNamedRangeContentRequest {
                namedRangeId?: string | null | undefined;
                namedRangeName?: string | null | undefined;
                tabsCriteria?: Docs.Schema.TabsCriteria | null | undefined;
                text?: string | null | undefined;
            }
            interface Request {
                acceptSuggestion?: Docs.Schema.AcceptSuggestionRequest | null | undefined;
                addCommentReply?: Docs.Schema.AddCommentReplyRequest | null | undefined;
                addDocumentTab?: Docs.Schema.AddDocumentTabRequest | null | undefined;
                createDropdownDefinition?: Docs.Schema.CreateDropdownDefinitionRequest | null | undefined;
                createFooter?: Docs.Schema.CreateFooterRequest | null | undefined;
                createFootnote?: Docs.Schema.CreateFootnoteRequest | null | undefined;
                createHeader?: Docs.Schema.CreateHeaderRequest | null | undefined;
                createNamedRange?: Docs.Schema.CreateNamedRangeRequest | null | undefined;
                createParagraphBullets?: Docs.Schema.CreateParagraphBulletsRequest | null | undefined;
                deleteComment?: Docs.Schema.DeleteCommentRequest | null | undefined;
                deleteCommentReply?: Docs.Schema.DeleteCommentReplyRequest | null | undefined;
                deleteContentRange?: Docs.Schema.DeleteContentRangeRequest | null | undefined;
                deleteDropdownDefinition?: Docs.Schema.DeleteDropdownDefinitionRequest | null | undefined;
                deleteFooter?: Docs.Schema.DeleteFooterRequest | null | undefined;
                deleteHeader?: Docs.Schema.DeleteHeaderRequest | null | undefined;
                deleteNamedRange?: Docs.Schema.DeleteNamedRangeRequest | null | undefined;
                deleteParagraphBullets?: Docs.Schema.DeleteParagraphBulletsRequest | null | undefined;
                deletePositionedObject?: Docs.Schema.DeletePositionedObjectRequest | null | undefined;
                deleteSuggestion?: Docs.Schema.DeleteSuggestionRequest | null | undefined;
                deleteTab?: Docs.Schema.DeleteTabRequest | null | undefined;
                deleteTableColumn?: Docs.Schema.DeleteTableColumnRequest | null | undefined;
                deleteTableRow?: Docs.Schema.DeleteTableRowRequest | null | undefined;
                insertComment?: Docs.Schema.InsertCommentRequest | null | undefined;
                insertDate?: Docs.Schema.InsertDateRequest | null | undefined;
                insertDropdown?: Docs.Schema.InsertDropdownRequest | null | undefined;
                insertInlineImage?: Docs.Schema.InsertInlineImageRequest | null | undefined;
                insertPageBreak?: Docs.Schema.InsertPageBreakRequest | null | undefined;
                insertPerson?: Docs.Schema.InsertPersonRequest | null | undefined;
                insertRichLink?: Docs.Schema.InsertRichLinkRequest | null | undefined;
                insertSectionBreak?: Docs.Schema.InsertSectionBreakRequest | null | undefined;
                insertTable?: Docs.Schema.InsertTableRequest | null | undefined;
                insertTableColumn?: Docs.Schema.InsertTableColumnRequest | null | undefined;
                insertTableRow?: Docs.Schema.InsertTableRowRequest | null | undefined;
                insertText?: Docs.Schema.InsertTextRequest | null | undefined;
                mergeTableCells?: Docs.Schema.MergeTableCellsRequest | null | undefined;
                pinTableHeaderRows?: Docs.Schema.PinTableHeaderRowsRequest | null | undefined;
                rejectSuggestion?: Docs.Schema.RejectSuggestionRequest | null | undefined;
                replaceAllText?: Docs.Schema.ReplaceAllTextRequest | null | undefined;
                replaceImage?: Docs.Schema.ReplaceImageRequest | null | undefined;
                replaceNamedRangeContent?: Docs.Schema.ReplaceNamedRangeContentRequest | null | undefined;
                unmergeTableCells?: Docs.Schema.UnmergeTableCellsRequest | null | undefined;
                updateCommentPost?: Docs.Schema.UpdateCommentPostRequest | null | undefined;
                updateDocumentStyle?: Docs.Schema.UpdateDocumentStyleRequest | null | undefined;
                updateDocumentTabProperties?:
                    | Docs.Schema.UpdateDocumentTabPropertiesRequest
                    | null
                    | undefined;
                updateDropdownDefinitionProperties?:
                    | Docs.Schema.UpdateDropdownDefinitionPropertiesRequest
                    | null
                    | undefined;
                updateDropdownProperties?: Docs.Schema.UpdateDropdownPropertiesRequest | null | undefined;
                updateNamedStyle?: Docs.Schema.UpdateNamedStyleRequest | null | undefined;
                updateParagraphStyle?: Docs.Schema.UpdateParagraphStyleRequest | null | undefined;
                updateSectionStyle?: Docs.Schema.UpdateSectionStyleRequest | null | undefined;
                updateTableCellStyle?: Docs.Schema.UpdateTableCellStyleRequest | null | undefined;
                updateTableColumnProperties?:
                    | Docs.Schema.UpdateTableColumnPropertiesRequest
                    | null
                    | undefined;
                updateTableRowStyle?: Docs.Schema.UpdateTableRowStyleRequest | null | undefined;
                updateTextStyle?: Docs.Schema.UpdateTextStyleRequest | null | undefined;
            }
            interface Response {
                addCommentReply?: Docs.Schema.AddCommentReplyResponse | null | undefined;
                addDocumentTab?: Docs.Schema.AddDocumentTabResponse | null | undefined;
                createDropdownDefinition?: Docs.Schema.CreateDropdownDefinitionResponse | null | undefined;
                createFooter?: Docs.Schema.CreateFooterResponse | null | undefined;
                createFootnote?: Docs.Schema.CreateFootnoteResponse | null | undefined;
                createHeader?: Docs.Schema.CreateHeaderResponse | null | undefined;
                createNamedRange?: Docs.Schema.CreateNamedRangeResponse | null | undefined;
                insertComment?: Docs.Schema.InsertCommentResponse | null | undefined;
                insertDropdown?: Docs.Schema.InsertDropdownResponse | null | undefined;
                insertInlineImage?: Docs.Schema.InsertInlineImageResponse | null | undefined;
                insertInlineSheetsChart?: Docs.Schema.InsertInlineSheetsChartResponse | null | undefined;
                replaceAllText?: Docs.Schema.ReplaceAllTextResponse | null | undefined;
            }
            interface RgbColor {
                blue?: number | null | undefined;
                green?: number | null | undefined;
                red?: number | null | undefined;
            }
            interface RichLink {
                richLinkId?: string | null | undefined;
                richLinkProperties?: Docs.Schema.RichLinkProperties | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface RichLinkProperties {
                mimeType?: string | null | undefined;
                title?: string | null | undefined;
                uri?: string | null | undefined;
            }
            interface SectionBreak {
                sectionStyle?: Docs.Schema.SectionStyle | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
            }
            interface SectionColumnProperties {
                paddingEnd?: Docs.Schema.Dimension | null | undefined;
                width?: Docs.Schema.Dimension | null | undefined;
            }
            interface SectionStyle {
                columnProperties?: Docs.Schema.SectionColumnProperties[] | null | undefined;
                columnSeparatorStyle?:
                    | "COLUMN_SEPARATOR_STYLE_UNSPECIFIED"
                    | "NONE"
                    | "BETWEEN_EACH_COLUMN"
                    | null
                    | undefined;
                contentDirection?:
                    | "CONTENT_DIRECTION_UNSPECIFIED"
                    | "LEFT_TO_RIGHT"
                    | "RIGHT_TO_LEFT"
                    | null
                    | undefined;
                defaultFooterId?: string | null | undefined;
                defaultHeaderId?: string | null | undefined;
                evenPageFooterId?: string | null | undefined;
                evenPageHeaderId?: string | null | undefined;
                firstPageFooterId?: string | null | undefined;
                firstPageHeaderId?: string | null | undefined;
                flipPageOrientation?: boolean | null | undefined;
                marginBottom?: Docs.Schema.Dimension | null | undefined;
                marginFooter?: Docs.Schema.Dimension | null | undefined;
                marginHeader?: Docs.Schema.Dimension | null | undefined;
                marginLeft?: Docs.Schema.Dimension | null | undefined;
                marginRight?: Docs.Schema.Dimension | null | undefined;
                marginTop?: Docs.Schema.Dimension | null | undefined;
                pageNumberStart?: number | null | undefined;
                sectionType?: "SECTION_TYPE_UNSPECIFIED" | "CONTINUOUS" | "NEXT_PAGE" | null | undefined;
                useFirstPageHeaderFooter?: boolean | null | undefined;
            }
            interface Shading {
                backgroundColor?: Docs.Schema.OptionalColor | null | undefined;
            }
            interface ShadingSuggestionState {
                backgroundColorSuggested?: boolean | null | undefined;
            }
            interface SheetsChartReference {
                chartId?: number | null | undefined;
                spreadsheetId?: string | null | undefined;
            }
            interface SheetsChartReferenceSuggestionState {
                chartIdSuggested?: boolean | null | undefined;
                spreadsheetIdSuggested?: boolean | null | undefined;
            }
            interface Size {
                height?: Docs.Schema.Dimension | null | undefined;
                width?: Docs.Schema.Dimension | null | undefined;
            }
            interface SizeSuggestionState {
                heightSuggested?: boolean | null | undefined;
                widthSuggested?: boolean | null | undefined;
            }
            interface StructuralElement {
                endIndex?: number | null | undefined;
                paragraph?: Docs.Schema.Paragraph | null | undefined;
                sectionBreak?: Docs.Schema.SectionBreak | null | undefined;
                startIndex?: number | null | undefined;
                table?: Docs.Schema.Table | null | undefined;
                tableOfContents?: Docs.Schema.TableOfContents | null | undefined;
            }
            interface SubstringMatchCriteria {
                matchCase?: boolean | null | undefined;
                searchByRegex?: boolean | null | undefined;
                text?: string | null | undefined;
            }
            interface SuggestedBullet {
                bullet?: Docs.Schema.Bullet | null | undefined;
                bulletSuggestionState?: Docs.Schema.BulletSuggestionState | null | undefined;
            }
            interface SuggestedDateElementProperties {
                dateElementProperties?: Docs.Schema.DateElementProperties | null | undefined;
                dateElementPropertiesSuggestionState?:
                    | Docs.Schema.DateElementPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedDocumentStyle {
                documentStyle?: Docs.Schema.DocumentStyle | null | undefined;
                documentStyleSuggestionState?: Docs.Schema.DocumentStyleSuggestionState | null | undefined;
            }
            interface SuggestedDropdownDefinitionProperties {
                dropdownDefinitionProperties?: Docs.Schema.DropdownDefinitionProperties | null | undefined;
                dropdownDefinitionPropertiesSuggestionState?:
                    | Docs.Schema.DropdownDefinitionPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedDropdownProperties {
                dropdownProperties?: Docs.Schema.DropdownProperties | null | undefined;
                dropdownPropertiesSuggestionState?:
                    | Docs.Schema.DropdownPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedInlineObjectProperties {
                inlineObjectProperties?: Docs.Schema.InlineObjectProperties | null | undefined;
                inlineObjectPropertiesSuggestionState?:
                    | Docs.Schema.InlineObjectPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedListProperties {
                listProperties?: Docs.Schema.ListProperties | null | undefined;
                listPropertiesSuggestionState?:
                    | Docs.Schema.ListPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedNamedStyles {
                namedStyles?: Docs.Schema.NamedStyles | null | undefined;
                namedStylesSuggestionState?: Docs.Schema.NamedStylesSuggestionState | null | undefined;
            }
            interface SuggestedParagraphStyle {
                paragraphStyle?: Docs.Schema.ParagraphStyle | null | undefined;
                paragraphStyleSuggestionState?:
                    | Docs.Schema.ParagraphStyleSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedPositionedObjectProperties {
                positionedObjectProperties?: Docs.Schema.PositionedObjectProperties | null | undefined;
                positionedObjectPropertiesSuggestionState?:
                    | Docs.Schema.PositionedObjectPropertiesSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedTableCellStyle {
                tableCellStyle?: Docs.Schema.TableCellStyle | null | undefined;
                tableCellStyleSuggestionState?:
                    | Docs.Schema.TableCellStyleSuggestionState
                    | null
                    | undefined;
            }
            interface SuggestedTableRowStyle {
                tableRowStyle?: Docs.Schema.TableRowStyle | null | undefined;
                tableRowStyleSuggestionState?: Docs.Schema.TableRowStyleSuggestionState | null | undefined;
            }
            interface SuggestedTextStyle {
                textStyle?: Docs.Schema.TextStyle | null | undefined;
                textStyleSuggestionState?: Docs.Schema.TextStyleSuggestionState | null | undefined;
            }
            interface SuggestionResponse {
                acceptedSuggestionIds?: Array<string> | null | undefined;
                createdSuggestionIds?: Array<string> | null | undefined;
                deletedSuggestionIds?: Array<string> | null | undefined;
                rejectedSuggestionIds?: Array<string> | null | undefined;
                updatedSummarySuggestionIds?: Array<string> | null | undefined;
            }
            interface SuggestionThread {
                headPost?: Docs.Schema.Post | null | undefined;
                replies?: Docs.Schema.Post[] | null | undefined;
                status?: "STATUS_UNSPECIFIED" | "OPEN" | "ACCEPTED" | "REJECTED" | null | undefined;
                suggestionId?: string | null | undefined;
                summaryHtml?: string | null | undefined;
                summaryText?: string | null | undefined;
            }
            interface Tab {
                childTabs?: Docs.Schema.Tab[] | null | undefined;
                documentTab?: Docs.Schema.DocumentTab | null | undefined;
                tabProperties?: Docs.Schema.TabProperties | null | undefined;
            }
            interface Table {
                columns?: number | null | undefined;
                rows?: number | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                tableRows?: Docs.Schema.TableRow[] | null | undefined;
                tableStyle?: Docs.Schema.TableStyle | null | undefined;
            }
            interface TableCell {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
                endIndex?: number | null | undefined;
                startIndex?: number | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTableCellStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTableCellStyle>
                    | null
                    | undefined;
                tableCellStyle?: Docs.Schema.TableCellStyle | null | undefined;
            }
            interface TableCellBorder {
                color?: Docs.Schema.OptionalColor | null | undefined;
                dashStyle?: "DASH_STYLE_UNSPECIFIED" | "SOLID" | "DOT" | "DASH" | null | undefined;
                width?: Docs.Schema.Dimension | null | undefined;
            }
            interface TableCellLocation {
                columnIndex?: number | null | undefined;
                rowIndex?: number | null | undefined;
                tableStartLocation?: Docs.Schema.Location | null | undefined;
            }
            interface TableCellStyle {
                backgroundColor?: Docs.Schema.OptionalColor | null | undefined;
                borderBottom?: Docs.Schema.TableCellBorder | null | undefined;
                borderLeft?: Docs.Schema.TableCellBorder | null | undefined;
                borderRight?: Docs.Schema.TableCellBorder | null | undefined;
                borderTop?: Docs.Schema.TableCellBorder | null | undefined;
                columnSpan?: number | null | undefined;
                contentAlignment?:
                    | "CONTENT_ALIGNMENT_UNSPECIFIED"
                    | "CONTENT_ALIGNMENT_UNSUPPORTED"
                    | "TOP"
                    | "MIDDLE"
                    | "BOTTOM"
                    | null
                    | undefined;
                paddingBottom?: Docs.Schema.Dimension | null | undefined;
                paddingLeft?: Docs.Schema.Dimension | null | undefined;
                paddingRight?: Docs.Schema.Dimension | null | undefined;
                paddingTop?: Docs.Schema.Dimension | null | undefined;
                rowSpan?: number | null | undefined;
            }
            interface TableCellStyleSuggestionState {
                backgroundColorSuggested?: boolean | null | undefined;
                borderBottomSuggested?: boolean | null | undefined;
                borderLeftSuggested?: boolean | null | undefined;
                borderRightSuggested?: boolean | null | undefined;
                borderTopSuggested?: boolean | null | undefined;
                columnSpanSuggested?: boolean | null | undefined;
                contentAlignmentSuggested?: boolean | null | undefined;
                paddingBottomSuggested?: boolean | null | undefined;
                paddingLeftSuggested?: boolean | null | undefined;
                paddingRightSuggested?: boolean | null | undefined;
                paddingTopSuggested?: boolean | null | undefined;
                rowSpanSuggested?: boolean | null | undefined;
            }
            interface TableColumnProperties {
                width?: Docs.Schema.Dimension | null | undefined;
                widthType?: "WIDTH_TYPE_UNSPECIFIED" | "EVENLY_DISTRIBUTED" | "FIXED_WIDTH" | null | undefined;
            }
            interface TableOfContents {
                content?: Docs.Schema.StructuralElement[] | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
            }
            interface TableRange {
                columnSpan?: number | null | undefined;
                rowSpan?: number | null | undefined;
                tableCellLocation?: Docs.Schema.TableCellLocation | null | undefined;
            }
            interface TableRow {
                endIndex?: number | null | undefined;
                startIndex?: number | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTableRowStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTableRowStyle>
                    | null
                    | undefined;
                tableCells?: Docs.Schema.TableCell[] | null | undefined;
                tableRowStyle?: Docs.Schema.TableRowStyle | null | undefined;
            }
            interface TableRowStyle {
                minRowHeight?: Docs.Schema.Dimension | null | undefined;
                preventOverflow?: boolean | null | undefined;
                tableHeader?: boolean | null | undefined;
            }
            interface TableRowStyleSuggestionState {
                minRowHeightSuggested?: boolean | null | undefined;
            }
            interface TableStyle {
                tableColumnProperties?: Docs.Schema.TableColumnProperties[] | null | undefined;
            }
            interface TabProperties {
                iconEmoji?: string | null | undefined;
                index?: number | null | undefined;
                nestingLevel?: number | null | undefined;
                parentTabId?: string | null | undefined;
                tabId?: string | null | undefined;
                title?: string | null | undefined;
            }
            interface TabsCriteria {
                tabIds?: Array<string> | null | undefined;
            }
            interface TabStop {
                alignment?: "TAB_STOP_ALIGNMENT_UNSPECIFIED" | "START" | "CENTER" | "END" | null | undefined;
                offset?: Docs.Schema.Dimension | null | undefined;
            }
            interface TextRun {
                content?: string | null | undefined;
                suggestedDeletionIds?: Array<string> | null | undefined;
                suggestedInsertionIds?: Array<string> | null | undefined;
                suggestedTextStyleChanges?:
                    | Record<string, Docs.Schema.SuggestedTextStyle>
                    | null
                    | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface TextStyle {
                backgroundColor?: Docs.Schema.OptionalColor | null | undefined;
                baselineOffset?:
                    | "BASELINE_OFFSET_UNSPECIFIED"
                    | "NONE"
                    | "SUPERSCRIPT"
                    | "SUBSCRIPT"
                    | null
                    | undefined;
                bold?: boolean | null | undefined;
                fontSize?: Docs.Schema.Dimension | null | undefined;
                foregroundColor?: Docs.Schema.OptionalColor | null | undefined;
                italic?: boolean | null | undefined;
                link?: Docs.Schema.Link | null | undefined;
                smallCaps?: boolean | null | undefined;
                strikethrough?: boolean | null | undefined;
                underline?: boolean | null | undefined;
                weightedFontFamily?: Docs.Schema.WeightedFontFamily | null | undefined;
            }
            interface TextStyleSuggestionState {
                backgroundColorSuggested?: boolean | null | undefined;
                baselineOffsetSuggested?: boolean | null | undefined;
                boldSuggested?: boolean | null | undefined;
                fontSizeSuggested?: boolean | null | undefined;
                foregroundColorSuggested?: boolean | null | undefined;
                italicSuggested?: boolean | null | undefined;
                linkSuggested?: boolean | null | undefined;
                smallCapsSuggested?: boolean | null | undefined;
                strikethroughSuggested?: boolean | null | undefined;
                underlineSuggested?: boolean | null | undefined;
                weightedFontFamilySuggested?: boolean | null | undefined;
            }
            interface UnmergeTableCellsRequest {
                tableRange?: Docs.Schema.TableRange | null | undefined;
            }
            interface UpdateCommentPostRequest {
                commentId?: string | null | undefined;
                content?: string | null | undefined;
                postId?: string | null | undefined;
                suggestionId?: string | null | undefined;
            }
            interface UpdateDocumentStyleRequest {
                documentStyle?: Docs.Schema.DocumentStyle | null | undefined;
                fields?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface UpdateDocumentTabPropertiesRequest {
                fields?: string | null | undefined;
                tabProperties?: Docs.Schema.TabProperties | null | undefined;
            }
            interface UpdateDropdownDefinitionPropertiesRequest {
                dropdownDefinitionId?: string | null | undefined;
                dropdownDefinitionProperties?: Docs.Schema.DropdownDefinitionProperties | null | undefined;
                fields?: string | null | undefined;
                selectedOptionIdReplacements?: Record<string, string> | null | undefined;
                tabId?: string | null | undefined;
            }
            interface UpdateDropdownPropertiesRequest {
                dropdownId?: string | null | undefined;
                dropdownProperties?: Docs.Schema.DropdownProperties | null | undefined;
                fields?: string | null | undefined;
                tabId?: string | null | undefined;
            }
            interface UpdateNamedStyleRequest {
                fields?: string | null | undefined;
                namedStyle?: Docs.Schema.NamedStyle | null | undefined;
                tabId?: string | null | undefined;
            }
            interface UpdateParagraphStyleRequest {
                fields?: string | null | undefined;
                paragraphStyle?: Docs.Schema.ParagraphStyle | null | undefined;
                range?: Docs.Schema.Range | null | undefined;
            }
            interface UpdateSectionStyleRequest {
                fields?: string | null | undefined;
                range?: Docs.Schema.Range | null | undefined;
                sectionStyle?: Docs.Schema.SectionStyle | null | undefined;
            }
            interface UpdateTableCellStyleRequest {
                fields?: string | null | undefined;
                tableCellStyle?: Docs.Schema.TableCellStyle | null | undefined;
                tableRange?: Docs.Schema.TableRange | null | undefined;
                tableStartLocation?: Docs.Schema.Location | null | undefined;
            }
            interface UpdateTableColumnPropertiesRequest {
                columnIndices?: Array<number> | null | undefined;
                fields?: string | null | undefined;
                tableColumnProperties?: Docs.Schema.TableColumnProperties | null | undefined;
                tableStartLocation?: Docs.Schema.Location | null | undefined;
            }
            interface UpdateTableRowStyleRequest {
                fields?: string | null | undefined;
                rowIndices?: Array<number> | null | undefined;
                tableRowStyle?: Docs.Schema.TableRowStyle | null | undefined;
                tableStartLocation?: Docs.Schema.Location | null | undefined;
            }
            interface UpdateTextStyleRequest {
                fields?: string | null | undefined;
                range?: Docs.Schema.Range | null | undefined;
                textStyle?: Docs.Schema.TextStyle | null | undefined;
            }
            interface WeightedFontFamily {
                fontFamily?: string | null | undefined;
                weight?: number | null | undefined;
            }
            interface WriteControl {
                requiredRevisionId?: string | null | undefined;
                targetRevisionId?: string | null | undefined;
                writeMode?: "WRITE_MODE_UNSPECIFIED" | "EDIT" | "SUGGEST" | null | undefined;
            }
        }
    }
    interface Docs {
        Documents: Docs.Collection.DocumentsCollection;
        // Create a new instance of AcceptSuggestionRequest
        newAcceptSuggestionRequest(): Docs.Schema.AcceptSuggestionRequest;
        // Create a new instance of AddCommentReplyRequest
        newAddCommentReplyRequest(): Docs.Schema.AddCommentReplyRequest;
        // Create a new instance of AddDocumentTabRequest
        newAddDocumentTabRequest(): Docs.Schema.AddDocumentTabRequest;
        // Create a new instance of AutoText
        newAutoText(): Docs.Schema.AutoText;
        // Create a new instance of Background
        newBackground(): Docs.Schema.Background;
        // Create a new instance of BatchUpdateDocumentRequest
        newBatchUpdateDocumentRequest(): Docs.Schema.BatchUpdateDocumentRequest;
        // Create a new instance of Body
        newBody(): Docs.Schema.Body;
        // Create a new instance of BookmarkLink
        newBookmarkLink(): Docs.Schema.BookmarkLink;
        // Create a new instance of Bullet
        newBullet(): Docs.Schema.Bullet;
        // Create a new instance of Color
        newColor(): Docs.Schema.Color;
        // Create a new instance of ColumnBreak
        newColumnBreak(): Docs.Schema.ColumnBreak;
        // Create a new instance of CommentThread
        newCommentThread(): Docs.Schema.CommentThread;
        // Create a new instance of CreateDropdownDefinitionRequest
        newCreateDropdownDefinitionRequest(): Docs.Schema.CreateDropdownDefinitionRequest;
        // Create a new instance of CreateFooterRequest
        newCreateFooterRequest(): Docs.Schema.CreateFooterRequest;
        // Create a new instance of CreateFootnoteRequest
        newCreateFootnoteRequest(): Docs.Schema.CreateFootnoteRequest;
        // Create a new instance of CreateHeaderRequest
        newCreateHeaderRequest(): Docs.Schema.CreateHeaderRequest;
        // Create a new instance of CreateNamedRangeRequest
        newCreateNamedRangeRequest(): Docs.Schema.CreateNamedRangeRequest;
        // Create a new instance of CreateParagraphBulletsRequest
        newCreateParagraphBulletsRequest(): Docs.Schema.CreateParagraphBulletsRequest;
        // Create a new instance of DateElement
        newDateElement(): Docs.Schema.DateElement;
        // Create a new instance of DateElementProperties
        newDateElementProperties(): Docs.Schema.DateElementProperties;
        // Create a new instance of DeleteCommentReplyRequest
        newDeleteCommentReplyRequest(): Docs.Schema.DeleteCommentReplyRequest;
        // Create a new instance of DeleteCommentRequest
        newDeleteCommentRequest(): Docs.Schema.DeleteCommentRequest;
        // Create a new instance of DeleteContentRangeRequest
        newDeleteContentRangeRequest(): Docs.Schema.DeleteContentRangeRequest;
        // Create a new instance of DeleteDropdownDefinitionRequest
        newDeleteDropdownDefinitionRequest(): Docs.Schema.DeleteDropdownDefinitionRequest;
        // Create a new instance of DeleteFooterRequest
        newDeleteFooterRequest(): Docs.Schema.DeleteFooterRequest;
        // Create a new instance of DeleteHeaderRequest
        newDeleteHeaderRequest(): Docs.Schema.DeleteHeaderRequest;
        // Create a new instance of DeleteNamedRangeRequest
        newDeleteNamedRangeRequest(): Docs.Schema.DeleteNamedRangeRequest;
        // Create a new instance of DeleteParagraphBulletsRequest
        newDeleteParagraphBulletsRequest(): Docs.Schema.DeleteParagraphBulletsRequest;
        // Create a new instance of DeletePositionedObjectRequest
        newDeletePositionedObjectRequest(): Docs.Schema.DeletePositionedObjectRequest;
        // Create a new instance of DeleteSuggestionRequest
        newDeleteSuggestionRequest(): Docs.Schema.DeleteSuggestionRequest;
        // Create a new instance of DeleteTabRequest
        newDeleteTabRequest(): Docs.Schema.DeleteTabRequest;
        // Create a new instance of DeleteTableColumnRequest
        newDeleteTableColumnRequest(): Docs.Schema.DeleteTableColumnRequest;
        // Create a new instance of DeleteTableRowRequest
        newDeleteTableRowRequest(): Docs.Schema.DeleteTableRowRequest;
        // Create a new instance of Dimension
        newDimension(): Docs.Schema.Dimension;
        // Create a new instance of Document
        newDocument(): Docs.Schema.Document;
        // Create a new instance of DocumentFormat
        newDocumentFormat(): Docs.Schema.DocumentFormat;
        // Create a new instance of DocumentStyle
        newDocumentStyle(): Docs.Schema.DocumentStyle;
        // Create a new instance of DocumentTab
        newDocumentTab(): Docs.Schema.DocumentTab;
        // Create a new instance of Dropdown
        newDropdown(): Docs.Schema.Dropdown;
        // Create a new instance of DropdownDefinition
        newDropdownDefinition(): Docs.Schema.DropdownDefinition;
        // Create a new instance of DropdownDefinitionProperties
        newDropdownDefinitionProperties(): Docs.Schema.DropdownDefinitionProperties;
        // Create a new instance of DropdownOption
        newDropdownOption(): Docs.Schema.DropdownOption;
        // Create a new instance of DropdownProperties
        newDropdownProperties(): Docs.Schema.DropdownProperties;
        // Create a new instance of EndOfSegmentLocation
        newEndOfSegmentLocation(): Docs.Schema.EndOfSegmentLocation;
        // Create a new instance of Equation
        newEquation(): Docs.Schema.Equation;
        // Create a new instance of FootnoteReference
        newFootnoteReference(): Docs.Schema.FootnoteReference;
        // Create a new instance of HeadingLink
        newHeadingLink(): Docs.Schema.HeadingLink;
        // Create a new instance of HorizontalRule
        newHorizontalRule(): Docs.Schema.HorizontalRule;
        // Create a new instance of InlineObjectElement
        newInlineObjectElement(): Docs.Schema.InlineObjectElement;
        // Create a new instance of InsertCommentRequest
        newInsertCommentRequest(): Docs.Schema.InsertCommentRequest;
        // Create a new instance of InsertDateRequest
        newInsertDateRequest(): Docs.Schema.InsertDateRequest;
        // Create a new instance of InsertDropdownRequest
        newInsertDropdownRequest(): Docs.Schema.InsertDropdownRequest;
        // Create a new instance of InsertInlineImageRequest
        newInsertInlineImageRequest(): Docs.Schema.InsertInlineImageRequest;
        // Create a new instance of InsertPageBreakRequest
        newInsertPageBreakRequest(): Docs.Schema.InsertPageBreakRequest;
        // Create a new instance of InsertPersonRequest
        newInsertPersonRequest(): Docs.Schema.InsertPersonRequest;
        // Create a new instance of InsertRichLinkRequest
        newInsertRichLinkRequest(): Docs.Schema.InsertRichLinkRequest;
        // Create a new instance of InsertSectionBreakRequest
        newInsertSectionBreakRequest(): Docs.Schema.InsertSectionBreakRequest;
        // Create a new instance of InsertTableColumnRequest
        newInsertTableColumnRequest(): Docs.Schema.InsertTableColumnRequest;
        // Create a new instance of InsertTableRequest
        newInsertTableRequest(): Docs.Schema.InsertTableRequest;
        // Create a new instance of InsertTableRowRequest
        newInsertTableRowRequest(): Docs.Schema.InsertTableRowRequest;
        // Create a new instance of InsertTextRequest
        newInsertTextRequest(): Docs.Schema.InsertTextRequest;
        // Create a new instance of Link
        newLink(): Docs.Schema.Link;
        // Create a new instance of Location
        newLocation(): Docs.Schema.Location;
        // Create a new instance of MergeTableCellsRequest
        newMergeTableCellsRequest(): Docs.Schema.MergeTableCellsRequest;
        // Create a new instance of NamedStyle
        newNamedStyle(): Docs.Schema.NamedStyle;
        // Create a new instance of NamedStyles
        newNamedStyles(): Docs.Schema.NamedStyles;
        // Create a new instance of OptionalColor
        newOptionalColor(): Docs.Schema.OptionalColor;
        // Create a new instance of PageBreak
        newPageBreak(): Docs.Schema.PageBreak;
        // Create a new instance of Paragraph
        newParagraph(): Docs.Schema.Paragraph;
        // Create a new instance of ParagraphBorder
        newParagraphBorder(): Docs.Schema.ParagraphBorder;
        // Create a new instance of ParagraphElement
        newParagraphElement(): Docs.Schema.ParagraphElement;
        // Create a new instance of ParagraphStyle
        newParagraphStyle(): Docs.Schema.ParagraphStyle;
        // Create a new instance of Person
        newPerson(): Docs.Schema.Person;
        // Create a new instance of PersonProperties
        newPersonProperties(): Docs.Schema.PersonProperties;
        // Create a new instance of PinTableHeaderRowsRequest
        newPinTableHeaderRowsRequest(): Docs.Schema.PinTableHeaderRowsRequest;
        // Create a new instance of Post
        newPost(): Docs.Schema.Post;
        // Create a new instance of PostAuthor
        newPostAuthor(): Docs.Schema.PostAuthor;
        // Create a new instance of Range
        newRange(): Docs.Schema.Range;
        // Create a new instance of RejectSuggestionRequest
        newRejectSuggestionRequest(): Docs.Schema.RejectSuggestionRequest;
        // Create a new instance of ReplaceAllTextRequest
        newReplaceAllTextRequest(): Docs.Schema.ReplaceAllTextRequest;
        // Create a new instance of ReplaceImageRequest
        newReplaceImageRequest(): Docs.Schema.ReplaceImageRequest;
        // Create a new instance of ReplaceNamedRangeContentRequest
        newReplaceNamedRangeContentRequest(): Docs.Schema.ReplaceNamedRangeContentRequest;
        // Create a new instance of Request
        newRequest(): Docs.Schema.Request;
        // Create a new instance of RgbColor
        newRgbColor(): Docs.Schema.RgbColor;
        // Create a new instance of RichLink
        newRichLink(): Docs.Schema.RichLink;
        // Create a new instance of RichLinkProperties
        newRichLinkProperties(): Docs.Schema.RichLinkProperties;
        // Create a new instance of SectionBreak
        newSectionBreak(): Docs.Schema.SectionBreak;
        // Create a new instance of SectionColumnProperties
        newSectionColumnProperties(): Docs.Schema.SectionColumnProperties;
        // Create a new instance of SectionStyle
        newSectionStyle(): Docs.Schema.SectionStyle;
        // Create a new instance of Shading
        newShading(): Docs.Schema.Shading;
        // Create a new instance of Size
        newSize(): Docs.Schema.Size;
        // Create a new instance of StructuralElement
        newStructuralElement(): Docs.Schema.StructuralElement;
        // Create a new instance of SubstringMatchCriteria
        newSubstringMatchCriteria(): Docs.Schema.SubstringMatchCriteria;
        // Create a new instance of SuggestionThread
        newSuggestionThread(): Docs.Schema.SuggestionThread;
        // Create a new instance of Tab
        newTab(): Docs.Schema.Tab;
        // Create a new instance of TabProperties
        newTabProperties(): Docs.Schema.TabProperties;
        // Create a new instance of TabStop
        newTabStop(): Docs.Schema.TabStop;
        // Create a new instance of Table
        newTable(): Docs.Schema.Table;
        // Create a new instance of TableCell
        newTableCell(): Docs.Schema.TableCell;
        // Create a new instance of TableCellBorder
        newTableCellBorder(): Docs.Schema.TableCellBorder;
        // Create a new instance of TableCellLocation
        newTableCellLocation(): Docs.Schema.TableCellLocation;
        // Create a new instance of TableCellStyle
        newTableCellStyle(): Docs.Schema.TableCellStyle;
        // Create a new instance of TableColumnProperties
        newTableColumnProperties(): Docs.Schema.TableColumnProperties;
        // Create a new instance of TableOfContents
        newTableOfContents(): Docs.Schema.TableOfContents;
        // Create a new instance of TableRange
        newTableRange(): Docs.Schema.TableRange;
        // Create a new instance of TableRow
        newTableRow(): Docs.Schema.TableRow;
        // Create a new instance of TableRowStyle
        newTableRowStyle(): Docs.Schema.TableRowStyle;
        // Create a new instance of TableStyle
        newTableStyle(): Docs.Schema.TableStyle;
        // Create a new instance of TabsCriteria
        newTabsCriteria(): Docs.Schema.TabsCriteria;
        // Create a new instance of TextRun
        newTextRun(): Docs.Schema.TextRun;
        // Create a new instance of TextStyle
        newTextStyle(): Docs.Schema.TextStyle;
        // Create a new instance of UnmergeTableCellsRequest
        newUnmergeTableCellsRequest(): Docs.Schema.UnmergeTableCellsRequest;
        // Create a new instance of UpdateCommentPostRequest
        newUpdateCommentPostRequest(): Docs.Schema.UpdateCommentPostRequest;
        // Create a new instance of UpdateDocumentStyleRequest
        newUpdateDocumentStyleRequest(): Docs.Schema.UpdateDocumentStyleRequest;
        // Create a new instance of UpdateDocumentTabPropertiesRequest
        newUpdateDocumentTabPropertiesRequest(): Docs.Schema.UpdateDocumentTabPropertiesRequest;
        // Create a new instance of UpdateDropdownDefinitionPropertiesRequest
        newUpdateDropdownDefinitionPropertiesRequest(): Docs.Schema.UpdateDropdownDefinitionPropertiesRequest;
        // Create a new instance of UpdateDropdownPropertiesRequest
        newUpdateDropdownPropertiesRequest(): Docs.Schema.UpdateDropdownPropertiesRequest;
        // Create a new instance of UpdateNamedStyleRequest
        newUpdateNamedStyleRequest(): Docs.Schema.UpdateNamedStyleRequest;
        // Create a new instance of UpdateParagraphStyleRequest
        newUpdateParagraphStyleRequest(): Docs.Schema.UpdateParagraphStyleRequest;
        // Create a new instance of UpdateSectionStyleRequest
        newUpdateSectionStyleRequest(): Docs.Schema.UpdateSectionStyleRequest;
        // Create a new instance of UpdateTableCellStyleRequest
        newUpdateTableCellStyleRequest(): Docs.Schema.UpdateTableCellStyleRequest;
        // Create a new instance of UpdateTableColumnPropertiesRequest
        newUpdateTableColumnPropertiesRequest(): Docs.Schema.UpdateTableColumnPropertiesRequest;
        // Create a new instance of UpdateTableRowStyleRequest
        newUpdateTableRowStyleRequest(): Docs.Schema.UpdateTableRowStyleRequest;
        // Create a new instance of UpdateTextStyleRequest
        newUpdateTextStyleRequest(): Docs.Schema.UpdateTextStyleRequest;
        // Create a new instance of WeightedFontFamily
        newWeightedFontFamily(): Docs.Schema.WeightedFontFamily;
        // Create a new instance of WriteControl
        newWriteControl(): Docs.Schema.WriteControl;
    }
}

/**
 * The `Docs` advanced service must be enabled.
 */
declare var Docs: GoogleAppsScript.Docs | undefined;
