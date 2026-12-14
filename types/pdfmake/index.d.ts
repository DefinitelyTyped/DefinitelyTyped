import {
    BufferOptions,
    CustomTableLayout,
    ProgressCallback,
    TCreatedPdf,
    TDocumentDefinitions,
    TFontContainer,
    TFontDictionary,
    TVirtualFileSystem,
} from "./interfaces";

export type { Alignment, Content, CustomTableLayout, Size, Style, Table, TableCell, TableLayout } from "./interfaces";
export type { TCreatedPdf };

export function createPdf(
    documentDefinitions: TDocumentDefinitions,
    options?: BufferOptions,
): TCreatedPdf;

export function setProgressCallback(callback: ProgressCallback): void;

export function addTableLayouts(tableLayouts: Record<string, CustomTableLayout>): void;
export function setTableLayouts(tableLayouts: Record<string, CustomTableLayout>): void;
export function clearTableLayouts(): void;

export let fonts: TFontDictionary;
export function addFonts(fonts: TFontDictionary): void;
export function setFonts(fonts: TFontDictionary): void;
export function clearFonts(): void;

/**
 * **Note:** Only supported in the browser.
 */
export function addVirtualFileSystem(vfs: TVirtualFileSystem): void;

/**
 * **Note:** Only supported in the browser.
 */
export function addFontContainer(fontContainer: TFontContainer): void;

/**
 * Defines a policy for external URLs before they are downloaded.
 *
 * @param callback returns whether the URL may be accessed, or `undefined` to allow all URLs.
 */
export function setUrlAccessPolicy(callback: ((url: string) => boolean) | undefined): void;

/**
 * Defines a policy for accessing local files.
 *
 * @param callback returns whether the file may be accessed, or `undefined` to allow all files.
 *
 * **Note:** Only supported in Node.js.
 */
export function setLocalAccessPolicy(callback: ((path: string) => boolean) | undefined): void;

/**
 * Controls whether new URL downloads are stored in a cache that is shared across documents.
 *
 * Can be overridden for each resource via its `cache` property.
 *
 * Defaults to `false`.
 */
export function setUrlResourceCaching(enabled: boolean): void;

/**
 * Removes all shared resources of the registered URL protocols from the cache.
 */
export function clearUrlResourceCache(): void;

/**
 * Limits the number of concurrent URL resource downloads per document.
 *
 * @param concurrency positive integer.
 *
 * Defaults to `5`.
 */
export function setUrlResourceConcurrency(concurrency: number): void;

/**
 * Downloads a resource for a custom URL protocol.
 *
 * @param url the requested URL.
 * @param headers the HTTP headers specified for the resource.
 * @param validateUrlAccessPolicy validates a URL against the policy defined via
 *   {@link setUrlAccessPolicy}; throws if access is denied. Call it before following each redirect.
 *
 * @returns the binary content and the final URL after all redirects
 *   (or the original URL if there were none).
 */
export type UrlProtocolHandler = (
    url: string,
    headers: Record<string, string>,
    validateUrlAccessPolicy: (url: string) => void,
) => Promise<{ buffer: ArrayBuffer | Uint8Array; url: string }>;

/**
 * Adds support for a custom URL protocol, or replaces the handler of an existing one.
 *
 * @param protocol the URL scheme, e.g. `asset` or `blob`.
 * @param handler downloads the resource. Defaults to the built-in fetch downloader.
 */
export function registerUrlProtocol(protocol: string, handler?: UrlProtocolHandler): void;

/**
 * Removes a URL protocol handler and clears its shared resource cache.
 *
 * @param protocol the URL scheme, e.g. `asset` or `blob`.
 */
export function unregisterUrlProtocol(protocol: string): void;

export as namespace pdfMake;
