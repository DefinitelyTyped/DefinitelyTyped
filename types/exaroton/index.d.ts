import { Connection } from "mc-server-management";
import { EventEmitter } from "node:events";
import { Readable, Writable } from "node:stream";
import { WebSocket } from "ws";

export { Client, ConfigOptionType, Pool, PoolMember, Request, RequestError, Response, Server, ServerStatus, Software };

declare enum ServerStatus {
    OFFLINE = 0,
    ONLINE = 1,
    STARTING = 2,
    STOPPING = 3,
    RESTARTING = 4,
    SAVING = 5,
    LOADING = 6,
    CRASHED = 7,
    PENDING = 8,
    TRANSFERRING = 9,
    PREPARING = 10,
}

declare class Client {
    /**
     * The protocol type used for request
     *
     * Can be http, https, ws or wss
     * @defaultValue https
     */
    protocol: string;

    /**
     * The hostname the client uses to retrieve all data
     *
     * @defaultValue api.exaroton.com
     */
    host: string;

    /**
     * Represents the api version
     *
     * @defaultValue /v1/
     */
    basePath: string;

    /**
     * API base URL used for all requests
     */
    get baseUrl(): string;

    #apiToken: string | null;

    #userAgent: string;

    /**
     * Client constructor
     *
     * @param {string} apiToken string API token, create one here: https://exaroton.com/account/
     */
    constructor(apiToken: string);

    /**
     * Set the API token
     *
     * @param {string} apiToken
     */
    setAPIToken(apiToken: string): this;

    /**
     * Returns the currently set api token used for requests
     */
    getAPIToken(): string;

    /**
     * Set the user agent
     *
     * @param {string} userAgent
     */
    setUserAgent(userAgent: string): this;

    /**
     * Send a {Request} to the API and get a {Response}
     *
     * @param {Request} request
     * @throws {RequestError} if the request was unsuccessful
     */
    request<T extends Request>(request: T): Promise<Response>;

    /**
     * Get a list of all servers
     *
     * @return {Promise<Server[]>}
     * @throws {RequestError} if the request was unsuccessful
     */
    getServers(): Promise<Server[]>;

    /**
     * Create a new server owned by the current account
     *
     * Fails with status code 413 if the account has reached its server limit (see Account.maxServers)
     *
     * @param {CreateServerOptions} options
     * @return {Promise<Server>}
     * @throws {RequestError}
     */
    createServer(options: CreateServerOptions): Promise<Server>;

    /**
     * Get a list of all available software
     *
     * @param {string|null} type only list software of this type (e.g. "vanilla")
     * @param {string|null} launcher only list modpacks of this launcher (e.g. "CurseForge")
     * @return {Promise<Software[]>}
     * @throws {RequestError}
     */
    getSoftware(type?: string, launcher?: string): Promise<Software[]>;

    /**
     * Get a list of all regions servers can be located in
     *
     * @return {Promise<Region[]>}
     * @throws {RequestError}
     */
    getRegions(): Promise<Region[]>;

    /**
     * Get a list of all credit pools
     *
     * @return {Promise<Pool[]>}
     * @throws {RequestError} if the request was unsuccessful
     */
    getPools(): Promise<Pool[]>;

    /**
     * Get account info for the current account
     *
     * @throws {RequestError} if the request was unsuccessful
     * @returns {Promise<Account>}
     */
    getAccount(): Promise<Account>;

    /**
     * Retrieve a specific server via its ID
     *
     * @param {string} id
     * @return {Server}
     */
    server(id: string): Server;

    /**
     * Retrieve a specific credit pool via its ID
     *
     * @param {string} id
     * @return {Pool}
     */
    pool(id: string): Pool;
}

declare class Request {
    /**
     * Request method, e.g. "GET" or "POST"
     */
    method: HttpMethod;

    /**
     * Endpoint URL, without base, version or starting /
     */
    endpoint: string;

    /**
     * URL parameters, which are replaced in the endpoint string
     */
    parameters: Record<string, any>;

    /**
     * URL query parameters, appended to the endpoint URL
     *
     */
    query: Record<string, any>;

    /**
     * HTTP request headers
     */
    headers: Record<string, any>;

    /**
     * POST-body data
     */
    data: null | Record<string, any> | string;

    /**
     * Response class used to create/parse responses to this request
     *
     * @defaultValue {Response}
     */
    responseClass: Response;

    /**
     * Response type (text|json|buffer)
     *
     * @link https://github.com/sindresorhus/got/blob/main/documentation/2-options.md#responsetype
     */
    responseType: ResponseType;

    /**
     * Optional path to write the response body to
     */
    outputPath?: string;

    /**
     * Optional stream to stream the response body to
     */
    outputStream?: Writable | null;

    /**
     * Optional path to read the request body from
     */
    inputPath?: string;

    /**
     * Optional stream to read the request body from
     */
    inputStream?: Readable | null;

    /**
     * Client that has executed this request
     */
    client: Client;

    /**
     * Set a URL parameter
     *
     * URL parameters replace key variables in the endpoint URL
     *
     * @param {string} key
     * @param {string} value
     */
    setParameter(key: string, value: string): void;

    /**
     * Set a URL query parameter
     *
     * @param {string} key
     * @param {string} value
     */
    setQueryParameter(key: string, value: string): void;

    /**
     * Set request headers
     *
     * @param {string} key
     * @param {string} value
     */
    setHeader(key: string, value: string): void;

    /**
     * Get endpoint with replaced parameters
     */
    getEndpoint(): string;

    /**
     * Check if the request has a body
     */
    hasBody(): boolean;

    /**
     * Get body for request
     */
    getBody(): BodyInit;

    /**
     * Create a response object for this request
     *
     * @param {Record<string, any>|string|null} body
     * @return {Response}
     */
    createResponse(body: Record<string, any> | string | null): Response;

    /**
     * @return {boolean}
     */
    expectsJsonResponse(): boolean;

    /**
     * @return {null|WriteStream}
     */
    getOutputStream(): Writable | null;

    /**
     * @return {boolean}
     */
    hasOutputStream(): boolean;

    /**
     * @return {null|ReadStream}
     */
    getInputStream(): Readable | null;

    /**
     * @return {boolean}
     */
    hasInputStream(): boolean;

    /**
     * Set the data to put as string
     *
     * @param {string|Record<string, any>} data
     * @return {this}
     */
    setData(data: string | Record<string, any>): this;

    /**
     * Set a file as an input file for the request body
     *
     * @param {string} inputPath
     * @return {this}
     */
    setInputPath(inputPath: string): Request;

    /**
     * Set a file as an output file for the response body
     *
     * @param {string} outputPath
     * @return {this}
     */
    setOutputPath(outputPath: string): Request;

    /**
     * Set a stream as input stream for the request body
     *
     * @param {ReadStream} inputStream
     * @return {this}
     */
    setInputStream(inputStream: Readable): this;

    /**
     * Set a stream as output stream for the response body
     *
     * @param {WriteStream} outputStream
     * @return {this}
     */
    setOutputStream(outputStream: Writable): this;
}

declare class Response {
    readonly request: Request;

    /**
     * (raw/parsed) response body
     */
    readonly body: Record<string, any> | string;

    /**
     * Response constructor
     *
     * @param {Request} request
     */
    constructor(request: Request);

    /**
     * Get the data from the response
     */
    getData(): Record<string, any> | null;

    /**
     * Set the body to this.body and maybe parse content
     */
    setBody(body: Record<string, any> | string): void;
}

declare class File {
    /**
     * The file path relative to server root
     */
    path: string;

    /**
     * File name
     */
    name: string;

    readonly isTextFile: boolean;

    readonly isConfigFile: boolean;

    readonly isDirectory: boolean;

    readonly isLog: boolean;

    readonly isReadable: boolean;

    readonly isWritable: boolean;

    readonly size: number;

    readonly children: File[] | null;

    #server: Server;

    #client: Client;

    constructor(path: string | null);

    setPath(path: string): void;

    /**
     * Apply data from the API response
     *
     * @param {Record<string, any>} object
     * @return {File}
     */
    applyData(object: Record<string, any>): File;

    /**
     * Set the server
     *
     * @param {Server} server
     * @returns {this}
     */
    setServer(server: Server): File;

    /**
     * Set the client to be used for further requests
     *
     * @param {Client} client
     * @returns {this}
     */
    setClient(client: Client): File;

    getClient(): Client;

    getServer(): Server;

    /**
     * Get file information from the API
     *
     * @returns {Promise<File>}
     */
    getInfo(): Promise<File>;

    /**
     * Get the data/content of a file
     *
     * If you want to download the file to a local file, use File.download() instead
     *
     * @return {Promise<string>}
     */
    getContent(): Promise<string>;

    /**
     * Download the data/content of a file to a local file
     *
     * If you want to use the content of the file directly, use File.getContent() instead
     *
     * @param {string} outputPath
     * @return {Promise<Response>}
     */
    download(outputPath: string): Promise<Response>;

    /**
     * Download the data/content of a file into a writable stream
     *
     * @param {WriteStream} outputStream
     * @return {Promise<Response>}
     */
    downloadToStream(outputStream: Writable): Promise<Response>;

    /**
     * Put the content of a file
     *
     * If you want to upload a local file, use File.upload() instead
     *
     * @param {string} content
     * @return {Promise<Response>}
     */
    putContent(content: string | object): Promise<Response>;

    /**
     * Upload a local file
     *
     * If you want to upload the content of the file directly as a string, use File.putContent() instead
     *
     * @param {string} inputPath
     * @return {Promise<Response>}
     */
    upload(inputPath: string): Promise<Response>;

    /**
     * Upload from a readable stream
     *
     * @param {ReadStream} inputStream
     * @return {Promise<Response>}
     */
    uploadFromStream(inputStream: Readable): Promise<Response>;

    /**
     * Delete the file
     *
     * @return {Promise<Response>}
     */
    delete(): Promise<Response>;

    /**
     * Create a directory
     *
     * @return {Promise<Response>}
     */
    createAsDirectory(): Promise<Response>;

    /**
     * Get the children of a directory
     *
     * @return {Promise<File[]|null>}
     */
    getChildren(): Promise<File[] | null>;

    /**
     * Get the Config object for this file
     * Only available if the file is a config file
     *
     * @return {Config}
     */
    getConfig(): Config;
}

declare class Config {
    #file?: File;
    #options: Map<string, ConfigOption> | null;
    #originalValues: Map<string, ConfigOptionValue> | null;

    constructor(file: File);

    applyData(object: Record<string, any>): this;

    private loadOptions(): Promise<this>;

    getOptions(update?: boolean): Promise<Map<string, ConfigOption>>;

    getOption(key: PropertyKey): Promise<ConfigOption | null>;

    /**
     * Save all changes made to this config file
     *
     * @return {Promise<unknown|null>} null if no changes were made
     */
    save(): Promise<unknown> | null;
}

type ConfigOptionValue = string | number | boolean | string[];

declare class ConfigOption {
    #key: string;
    #label: string;
    #type: string;
    #value: ConfigOptionValue;
    #options: string[] | null;

    /**
     * Minimum allowed value for integer/float options
     *
     */
    #min: number | null;

    /**
     * Maximum allowed value for integer/float options
     *
     */
    #max: number | null;

    /**
     * Suggested increment for integer/float options (not enforced)
     *
     */
    #step: number | null;

    constructor(key: string, label: string, type: string, value: ConfigOptionValue, options?: string[] | null, min?: number | null, max?: number | null, step?: number | null);

    getKey(): string;

    getLabel(): string;

    getType(): string;

    getValue(): ConfigOptionValue;

    setValue(value: ConfigOptionValue): ConfigOption;

    getOptions(): string[] | null;

    /**
     * @return {number|null}
     */
    getMin(): number | null;

    /**
     * @return {number|null}
     */
    getMax(): number | null;

    /**
     * @return {number|null}
     */
    getStep(): number | null;
}

declare class ConfigOptionType {
    static STRING: string;
    static INTEGER: string;
    static FLOAT: string;
    static BOOLEAN: string;
    static MULTI_SELECT: string;
    static SELECT: string;
}

declare class Pool {
    #client: Client;

    id: string;

    name?: string;

    /**
     * Pool credit balance
     */
    credits?: number;

    /**
     * Pool server count
     */
    servers?: number;

    /**
     * Pool owner ID
     */
    owner?: string;

    /**
     * Is a pool owner
     */
    isOwner?: boolean;

    /**
     * Pool member count
     */
    members?: number;

    /**
     * Share of this pool owned by the current account
     */
    ownShare?: number;

    /**
     * Credits in this pool owned by the current account
     */
    ownCredits?: number;

    constructor(client: Client, id: string);

    setFromObject(poolObject: Record<string, any>): Pool;

    /**
     * Get credit pool info
     *
     * @return {this}
     * @throws {RequestError} if the request was unsuccessful
     */
    get(): Promise<this>;

    /**
     * Get pool members
     *
     * @return {Promise<PoolMember[]>}
     */
    getMembers(): Promise<PoolMember[]>;

    /**
     * Get pool servers
     *
     * @return {Promise<Server[]>}
     */
    getServers(): Promise<Server[]>;

    /**
     * Get a page of the pool transactions (20 per page), newest first
     *
     * @param {number} page
     * @return {Promise<Page<Transaction>>}
     * @throws {RequestError}
     */
    getTransactions(page?: number): Promise<Page<Transaction>>;
}

declare class PoolMember {
    /**
     * Pool member account ID
     */
    account: string;

    /**
     * Pool member name
     */
    name: string;

    /**
     * Pool member share
     */
    share: number;

    /**
     * Pool member credits
     */
    credits: number;

    /**
     * Is a pool owner
     */
    isOwner: boolean;

    constructor(poolMemberObject: Record<string, any>);
}

declare class Transaction {
    /**
     * Unique transaction ID
     *
     */
    id: string;

    /**
     * Transaction type, e.g. "run", "retention", "payment", "refund", "pool-deposit", "pool-withdraw",
     * "redeem-code" or a compensation ("comp-*")
     *
     */
    type: string;

    /**
     * Credits from the perspective of the account, pool or server the list belongs to:
     * positive for income, negative for usage. Grows while the transaction is active.
     *
     */
    credits: number;

    /**
     * Rate used to calculate the credits, in credits per interval
     *
     */
    rate: number | null;

    /**
     * Interval of the rate in seconds
     *
     */
    interval: number | null;

    /**
     * Factor used to calculate the credits, e.g. the GB of RAM
     *
     */
    amount: number | null;

    /**
     * Whether the transaction is still running (e.g. the server is still online)
     *
     */
    active: boolean;

    paid: boolean;

    /**
     * Unix timestamp of the start of the transaction
     *
     */
    startTime: number;

    /**
     * Unix timestamp of the end of the transaction, null while it is active
     *
     */
    endTime: number | null;

    /**
     * Account ID of the transaction
     *
     */
    account: string | null;

    /**
     * Credit pool ID of the transaction
     *
     */
    pool: string | null;

    /**
     * Server ID of the transaction
     *
     */
    server: string | null;

    /**
     * Transaction constructor
     *
     * @param {{}} transactionObject
     */
    constructor(transactionObject: Record<string, any>);
}

declare class Page<T> {
    /**
     * Items on this page
     *
     */
    items: T[];

    /**
     * The requested page, starting at 1
     *
     */
    page: number;

    /**
     * The last page with items (at least 1)
     *
     */
    lastPage: number;

    /**
     * Total number of items in all pages
     *
     */
    total: number;

    /**
     * Map raw object to this instance, except for the items
     *
     * @param {{}} pageObject
     * @return {this}
     */
    setFromObject<T>(pageObject: Record<string, any>): Page<T>;

    /**
     * Check if there is a page after this one
     *
     * @return {boolean}
     */
    hasNextPage(): boolean;
}

declare class BackupPage extends Page<Backup> {
    /**
     * Whether a backup is currently being created or restored on this server
     *
     */
    running: boolean;
}

declare class BackupSettings {
    /**
     * Whether automatic backups are enabled
     *
     */
    enabled: boolean;

    /**
     * How many automatic backups are kept, older automatic backups are deleted
     *
     */
    limit: number;

    /**
     * Interval between automatic backups in seconds
     *
     */
    interval: number;

    /**
     * Number of automatic backups that failed in a row since the last successful one
     *
     */
    failed: number;

    /**
     * BackupSettings constructor
     *
     * @param {{}} settingsObject
     */
    constructor(settingsObject: Record<string, any>);
}

declare class Region {
    /**
     * Unique region ID (e.g. "eu")
     *
     */
    id: string;

    /**
     * Display name of the region (e.g. "Europe")
     *
     */
    name: string;

    /**
     * Region constructor
     *
     * @param {{}} regionObject
     */
    constructor(regionObject: Record<string, any>);
}

declare class Access {
    /**
     * Unique ID of the account's access to the server
     *
     */
    id: string;

    /**
     * The account the server is shared with
     *
     */
    account: { id: string, name: string } | null;

    /**
     * Permissions of the account on the server
     *
     */
    permissions: string[] | null;

    /**
     */
    #server: Server;

    /**
     */
    #client: Client;

    /**
     * Access constructor
     *
     * @param {string} id
     */
    constructor(id: string);

    /**
     * Set the server
     *
     * @param {Server} server
     * @return {this}
     */
    setServer(server: Server): this;

    /**
     * Set the API client
     *
     * @param {Client} client
     * @return {this}
     */
    setClient(client: Client): this;

    /**
     * Map raw object to this instance
     *
     * @param {{}} access
     * @return {this}
     */
    setFromObject(access: Record<string, any>): this;

    /**
     * Get/update the access info
     *
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    get(): Promise<this>;

    /**
     * Replace the permissions of the account on the server
     *
     * @param {string[]} permissions
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    setPermissions(permissions: string[]): Promise<this>;

    /**
     * Remove the account's access to the server
     *
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    delete(): Promise<Response>;
}

declare class Backup {
    /**
     * Unique backup ID
     *
     */
    id: string;

    /**
     * Backup name, null if it has the default name
     *
     */
    name: string | null;

    /**
     * "automatic" or "manual"
     *
     */
    type: "automatic" | "manual" | null;

    /**
     * "creating" while the backup is being created, "created" once it is done
     *
     */
    status: "creating" | "created" | null;

    /**
     * ID of the server the backup was created from
     *
     */
    server: string | null;

    /**
     * ID of the software the server had when the backup was created
     *
     */
    software: string | null;

    /**
     * Backup size in bytes
     *
     */
    size: number | null;

    /**
     * Unix timestamp of when the backup was created
     *
     */
    created: number | null;

    /**
     * ID of the backup account the backup is stored in
     *
     */
    backupAccount: string | null;

    /**
     */
    #server: Server;

    /**
     */
    #client: Client;

    /**
     * Backup constructor
     *
     * @param {string} id
     */
    constructor(id: string);

    /**
     * Set the server
     *
     * @param {Server} server
     * @return {this}
     */
    setServer(server: Server): this;

    /**
     * Set the API client
     *
     * @param {Client} client
     * @return {this}
     */
    setClient(client: Client): this;

    /**
     * Map raw object to this instance
     *
     * @param {{}} backup
     * @return {this}
     */
    setFromObject(backup: Record<string, any>): this;

    /**
     * Check if the backup is still being created
     *
     * @return {boolean}
     */
    isCreating(): boolean;

    /**
     * Get/update the backup info
     *
     * Fails with status code 404 if the backup doesn't exist (anymore), e.g. because creating it failed
     *
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    get(): Promise<this>;

    /**
     * Rename the backup
     *
     * An empty name resets it to the default name. Renaming an automatic backup turns it into a manual backup.
     *
     * @param {string} name
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    rename(name: string): Promise<this>;

    /**
     * Delete the backup from its backup account
     *
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    delete(): Promise<Response>;

    /**
     * Start restoring the backup to the server, replacing its current files
     *
     * The server has to be offline. The restore runs asynchronously, check BackupPage.running
     * (see Server.getBackups()) to see when it is done.
     *
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    restore(): Promise<this>;
}

declare class BackupAccount {
    /**
     * Unique backup account ID
     *
     */
    id: string;

    /**
     * Display name of the backup account
     *
     */
    name: string;

    /**
     * Cloud storage provider ("google-drive", "dropbox" or "onedrive")
     *
     */
    provider: string;

    /**
     * Storage usage and limit in bytes, each null if unknown
     *
     */
    storage: { used: number | null, limit: number | null } | null;

    /**
     * BackupAccount constructor
     *
     * @param {{}} backupAccountObject
     */
    constructor(backupAccountObject: Record<string, any>);
}

declare class Domain {
    /**
     * Unique custom domain ID
     *
     */
    id: string;

    /**
     * The domain (lowercase)
     *
     */
    domain: string | null;

    /**
     * "pending", "linked" or "unlinked"
     *
     */
    status: string | null;

    /**
     * Protocol of the domain (e.g. "https")
     *
     */
    protocol: string | null;

    /**
     * Port of the domain
     *
     */
    port: number | null;

    /**
     * Unix timestamp of the last check
     *
     */
    checkedTime: number | null;

    /**
     * Unix timestamp of when the domain was added
     *
     */
    createdTime: number | null;

    /**
     * Nameservers the NS records of the domain have to point to
     *
     */
    nameservers: string[] | null;

    /**
     */
    #server: Server;

    /**
     */
    #client: Client;

    /**
     * Domain constructor
     *
     * @param {string} id
     */
    constructor(id: string);

    /**
     * Set the server
     *
     * @param {Server} server
     * @return {this}
     */
    setServer(server: Server): this;

    /**
     * Set the API client
     *
     * @param {Client} client
     * @return {this}
     */
    setClient(client: Client): this;

    /**
     * Map raw object to this instance
     *
     * @param {{}} domain
     * @return {this}
     */
    setFromObject(domain: Record<string, any>): this;

    /**
     * Get/update the domain info
     *
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    get(): Promise<this>;

    /**
     * Change the protocol and/or port of the domain
     *
     * @param {DomainOptions} options
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    update(options: DomainOptions): Promise<this>;

    /**
     * Remove the domain from the server
     *
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    delete(): Promise<Response>;

    /**
     * Check again whether the NS records of the domain point to the nameservers
     *
     * A domain is checked at most every 10 seconds, linked domains are not checked again.
     *
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    check(): Promise<this>;
}

interface Server {
    readonly id: string;
    readonly name: string;
    readonly address: string;
    readonly motd: string;
    readonly status: number;
    readonly host: string | null;
    readonly port: number | null;
    readonly shared: boolean;
    readonly software: Software;
    readonly players: Players;
}

/**
 * name Preferred server name. If it is taken, a random name based on it will be generated.
 * [software] ID of the software to install. Takes precedence over softwareType.
 * [softwareType] Software type to install the latest version of (e.g. "vanilla")
 * [motd] Server MOTD. A default MOTD is generated if this is not set.
 * [timezone] IANA time zone identifier (e.g. "Europe/Berlin"). Defaults to UTC.
 * [region] Server region. Chosen automatically based on the timezone if not set.
 */
interface CreateServerOptions {
    name: string;
    software?: string;
    softwareType?: string;
    motd?: string;
    timezone?: string;
    region?: "eu" | "na";
}

/**
 * [protocol] Protocol of the domain
 * [port] Port of the domain (1-65535)
 */
interface DomainOptions {
    protocol?: "https";
    port?: number;
}

/**
 * [name] Backup name, at most 512 bytes. The default name is used if this is not set.
 * [backupAccount] ID of the backup account to store the backup in. Defaults to the first linked backup account.
 */
interface CreateBackupOptions {
    name?: string;
    backupAccount?: string;
}

/**
 * [enabled] Whether automatic backups are enabled
 * [limit] How many automatic backups are kept (2-1000)
 * [interval] Interval between automatic backups in seconds
 */
interface BackupSettingsOptions {
    enabled?: boolean;
    limit?: number;
    interval?: 21600 | 43200 | 86400 | 172800;
}

interface Software {
    readonly id: string;
    readonly name: string;
    readonly version: string;
}

interface TickData {
    readonly averageTickTime: number;
    readonly tps: number;
}

interface StatsData {
    readonly memory: {
        readonly percent: number;
        readonly usage: number;
    };
}

interface HeapData {
    readonly usage: number;
}

interface ServerManagementData {
    id: string;
    method: string;
    params: Record<string, string>;
}

export interface StreamTypesData {
    management: [data: ServerManagementData];
    status: [server: Server];
    "console:line": [data: string];
    "tick:tick": [data: TickData];
    "stats:stats": [data: StatsData];
    "heap:heap": [data: HeapData];
}

export interface StreamTypes {
    console: ConsoleStream;
    tick: TickStream;
    stats: StatsStream;
    heap: HeapStream;
    management: ServerManagementStream;
}

declare class Server extends EventEmitter {
    /**
     * Shorthand to get server status constants
     */
    readonly STATUS: {
        readonly OFFLINE: 0;
        readonly ONLINE: 1;
        readonly STARTING: 2;
        readonly STOPPING: 3;
        readonly RESTARTING: 4;
        readonly SAVING: 5;
        readonly LOADING: 6;
        readonly CRASHED: 7;
        readonly PENDING: 8;
        readonly TRANSFERRING: 9;
        readonly PREPARING: 10;
    };

    #client: Client;

    #websocketClient: WebsocketClient;

    /**
     * Unique server ID
     */
    readonly id: string;

    readonly name: string;

    /**
     * Full server address
     * @example example.exaroton.me
     */
    readonly address: string;

    /**
     * Message of the day
     */
    readonly motd: string;

    /**
     * Server status
     * @see {STATUS}
     */
    readonly status: number;

    /**
     * Host address, only available if the server is online
     */
    readonly host: string | null;

    /**
     * Server port, only available if the server is online
     */
    readonly port: number | null;

    /**
     * Check if this an owned or a shared server
     */
    readonly shared: boolean;

    /**
     * Permissions of the current account on this server via Share Access
     *
     * Always null if the current account owns the server
     *
     */
    readonly permissions: string[] | null;

    /**
     * ID of the region the server is located in (see Client.getRegions())
     *
     */
    readonly region: string | null;

    /**
     * Server software
     */
    readonly software: Software;

    /**
     * Player data
     */
    readonly player: Players;

    /**
     * Player lists
     */
    #playerLists: Record<string, PlayerList>;

    constructor(client: Client, id: string);

    getClient(): Server;

    /**
     * Get/update the server info
     *
     * @return {this}
     * @throws {RequestError} if the request was unsuccessful
     */
    get(): Promise<Server>;

    /**
     * Permanently delete the server including all of its files
     *
     * Only possible for the owner of the server and only while the server is offline or crashed
     *
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    delete(): Promise<Response>;

    /**
     * Start the server
     *
     * @param {boolean} useOwnCredits Use your own credits instead of the server owner's ones
     * @return {Promise<Response>}
     * @throws {RequestError} if the request was unsuccessful
     */
    start(useOwnCredits?: boolean): Promise<Response>;

    /**
     * Stop the server
     *
     * @return {Promise<Response>}
     * @throws {RequestError} if the request was unsuccessful
     */
    stop(): Promise<Response>;

    /**
     * Restart the server
     *
     * @return {Promise<Response>}
     * @throws {RequestError} if the request was unsuccessful
     */
    restart(): Promise<Response>;

    /**
     * Execute a command in the server console
     *
     * @param {string} command
     * @return {Promise<Response|boolean>}
     */
    executeCommand(command: string): Promise<Response | boolean>;

    /**
     * Extend the time until the server automatically stops
     *
     * @param {number} time
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    extendStopTime(time: number): Promise<Response>;

    /**
     * Get information about installing a specific software on the server
     *
     * Check SoftwareDetails.reinstall to see if installing it would delete all server files
     *
     * @param {string} softwareId
     * @return {Promise<SoftwareDetails>}
     * @throws {RequestError}
     */
    getSoftwareDetails(softwareId: string): Promise<SoftwareDetails>;

    /**
     * Install a software on the server
     *
     * If the software requires a reinstall, reinstall has to be set to true to confirm
     * that all existing server files will be deleted.
     *
     * @param {string} softwareId
     * @param {boolean} reinstall
     * @return {Promise<Response>}
     * @throws {RequestError}
     */
    installSoftware(softwareId: string, reinstall?: boolean): Promise<Response>;

    /**
     * Get the content of the server logs
     *
     * This is cached and will not return the latest updates immediately.
     *
     * @returns {Promise<string>}
     */
    getLogs(): Promise<string>;

    /**
     * Upload the content of the server logs to mclo.gs
     *
     * Returns the URL of the logs on mclo.gs
     *
     * @returns {Promise<string>}
     */
    shareLogs(): Promise<string>;

    /**
     * Get the assigned max server RAM in GB
     *
     * @return {Promise<number>}
     */
    getRAM(): Promise<number>;

    /**
     * Set the assigned max server RAM in GB
     *
     * @param {number} ram
     * @return {Promise<Response>}
     */
    setRAM(ram: number): Promise<Response>;

    /**
     * Get the server Message of the day
     *
     * @returns {Promise<string>}
     */
    getMOTD(): Promise<string>;

    /**
     * Set a new Message of the day
     *
     * @param {string} motd
     * @returns {Promise<Response>}
     */
    setMOTD(motd: string): Promise<Response>;

    /**
     * Get a server option
     *
     * @param option
     * @return {Promise<*>}
     */
    getOption(option: string): Promise<Record<string, any> | null>;

    /**
     * Set a server option
     *
     * @param option
     * @param value
     * @return {Promise<Response>}
     */
    setOption(option: string, value: string): Promise<Response>;

    /**
     * Get the server properties (e.g. "autostop") as a map of property name to value
     *
     * Only properties that are available for this server and that the current account is allowed to change are included.
     *
     * @return {Promise<Object.<string, string|number|boolean>>}
     * @throws {RequestError}
     */
    getProperties(): Promise<Record<string, string | number | boolean>>;

    /**
     * Change one or more server properties
     *
     * Properties that are not included are not changed. Either all properties are changed or none.
     * Returns all properties after the change.
     *
     * @param {Object.<string, string|number|boolean>} properties
     * @return {Promise<Object.<string, string|number|boolean>>}
     * @throws {RequestError}
     */
    setProperties(properties: Record<string, string | number | boolean>): Promise<Record<string, string | number | boolean>>;

    /**
     * Transfer the server to another region (see Client.getRegions())
     *
     * The server has to be offline. The transfer runs asynchronously: the server has the status TRANSFERRING
     * while its files are copied and returns to its previous status with the new region afterwards.
     *
     * @param {string} region
     * @return {Promise<this>}
     * @throws {RequestError}
     */
    transfer(region: string): Promise<this>;

    /**
     * Get a page of the server transactions (20 per page), newest first
     *
     * @param {number} page
     * @return {Promise<Page<Transaction>>}
     * @throws {RequestError}
     */
    getTransactions(page?: number): Promise<Page<Transaction>>;

    /**
     * Get a page of the server backups (20 per page), newest first
     *
     * BackupPage.running is true while a backup is being created or restored on this server.
     *
     * @param {number} page
     * @return {Promise<BackupPage>}
     * @throws {RequestError}
     */
    getBackups(page?: number): Promise<BackupPage>;

    /**
     * Start creating a manual backup
     *
     * The backup is created asynchronously and has the status "creating" until it is done.
     * If creating the backup fails, the backup is deleted.
     *
     * @param {CreateBackupOptions} options
     * @return {Promise<Backup>}
     * @throws {RequestError}
     */
    createBackup(options?: CreateBackupOptions): Promise<Backup>;

    /**
     * Get a backup object by ID
     *
     * This doesn't request the backup info yet, use Backup.get() for that.
     *
     * @param {string} id
     * @return {Backup}
     */
    getBackup(id: string): Backup;

    /**
     * Get the backup accounts linked to the server
     *
     * @return {Promise<BackupAccount[]>}
     * @throws {RequestError}
     */
    getBackupAccounts(): Promise<BackupAccount[]>;

    /**
     * Get the automatic backup settings
     *
     * @return {Promise<BackupSettings>}
     * @throws {RequestError}
     */
    getBackupSettings(): Promise<BackupSettings>;

    /**
     * Change the automatic backup settings
     *
     * Settings that are not included are kept.
     *
     * @param {BackupSettingsOptions} settings
     * @return {Promise<BackupSettings>}
     * @throws {RequestError}
     */
    setBackupSettings(settings: BackupSettingsOptions): Promise<BackupSettings>;

    /**
     * Get the custom domains of the server
     *
     * @return {Promise<Domain[]>}
     * @throws {RequestError}
     */
    getDomains(): Promise<Domain[]>;

    /**
     * Add a custom domain to the server
     *
     * Set the NS records of the domain to Domain.nameservers to link it.
     *
     * @param {string} domain
     * @return {Promise<Domain>}
     * @throws {RequestError}
     */
    addDomain(domain: string): Promise<Domain>;

    /**
     * Get a custom domain object by ID
     *
     * This doesn't request the domain info yet, use Domain.get() for that.
     *
     * @param {string} id
     * @return {Domain}
     */
    getDomain(id: string): Domain;

    /**
     * Get the accounts the server is shared with (without the owner)
     *
     * @return {Promise<Access[]>}
     * @throws {RequestError}
     */
    getAccessList(): Promise<Access[]>;

    /**
     * Share the server with another exaroton account
     *
     * @param {string} username
     * @param {string[]|null} permissions defaults to ["server"]
     * @return {Promise<Access>}
     * @throws {RequestError}
     */
    addAccess(username: string, permissions?: string[]): Promise<Access>;

    /**
     * Get an access object by ID
     *
     * This doesn't request the access info yet, use Access.get() for that.
     *
     * @param {string} id
     * @return {Access}
     */
    getAccess(id: string): Access;

    /**
     * Get all player lists available for the server
     *
     * @returns {Promise<PlayerList[]>}
     */
    getPlayerLists(): Promise<PlayerList[]>;

    /**
     * Get a player list by name
     *
     * @param name
     * @returns {PlayerList}
     */
    getPlayerList(name: PlayerListType): PlayerList;

    /**
     * Get a file object for a server file
     *
     * This doesn't request file info or content yet.
     * Use the File.getInfo() and File.getContent() functions for that
     *
     * @param {string} path The path of the file relative to the server root
     * @return {File}
     */
    getFile(path: string): File;

    /**
     * Check if the server has one or one of multiple status codes
     *
     * Use this.STATUS.<STATUS> for status codes
     *
     * @param {int|int[]} status
     */
    hasStatus(status: number | number[]): boolean;

    /**
     * Get a websocket client for this server
     *
     * @return {WebsocketClient}
     */
    getWebsocketClient(): WebsocketClient;

    /**
     * Subscribe to one or multiple streams
     *
     * @return {boolean}
     * @param {string[]|string} [streams]
     */
    subscribe(streams?: SubscriptionType[] | SubscriptionType): boolean;

    /**
     * Unsubscribe from one, multiple or all streams
     *
     * @param {string[]|string} [streams]
     */
    unsubscribe(streams?: SubscriptionType[] | SubscriptionType): boolean;

    /**
     * Map raw object to this instance
     *
     * @param {Record<string, any>} server
     * @return {this}
     */
    setFromObject(server: Record<string, any>): Server;

    /**
     * Only return intended public fields for JSON serialization
     *
     * Otherwise, fields inherited from EventEmitter would be serialized as well
     *
     * @returns {Record<string, any>}
     */
    toJSON(): Record<string, any>;

    on<StreamType extends keyof StreamTypesData>(
        stream: StreamType,
        listener: (...args: StreamTypesData[StreamType]) => void,
    ): this;
}

declare class Software {
    readonly id: string;

    readonly name: string;

    readonly version: string;

    /**
     * Software type (e.g. "vanilla")
     *
     */
    type: string | null;

    /**
     * Launcher this software belongs to, only set for modpacks that require a specific launcher
     *
     */
    launcher: string | null;

    /**
     * Addon types (e.g. "mod", "plugin") supported by this software, only available for server software
     *
     */
    addons: string[] | null;

    constructor(softwareObject: Software);
}

declare class SoftwareDetails extends Software {
    /**
     * Software description
     *
     */
    description: string | null;

    /**
     * Link with more information about the software
     *
     */
    link: string | null;

    /**
     * Whether installing this software on the server requires a reinstall (deletes all server files)
     *
     */
    reinstall: boolean;

    /**
     * SoftwareDetails constructor
     *
     * @param {{}} softwareObject
     */
    constructor(softwareObject: Record<string, any>);
}

// Internal types

declare class RequestError extends Error {
    statusCode: number;

    /**
     * Response object that caused the error (if any)
     */
    response: Response | null;

    /**
     * @param {Error|null} error
     */
    constructor(error: Error | null);

    /**
     * Set error and status code from response object
     *
     * Returns if an error message was found
     *
     * @param {Response} response fetch response object
     * @param {any} data response data
     */
    setErrorFromResponseBody(response: globalThis.Response, data: any): void;
}

// all types used by the API, see: https://developers.exaroton.com
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type ResponseType = "text" | "json" | "buffer";

declare class Account {
    #client: Client;

    /**
     * Unique account ID
     */
    readonly id: string;

    readonly name: string;

    readonly email: string;

    readonly verified: boolean;

    readonly credits: number;

    /**
     * Maximum number of servers this account can own
     */
    readonly maxServers: number;

    constructor(client: Client);

    get(): Promise<Account>;

    /**
     * Get a page of the account transactions (20 per page), newest first
     *
     * @param {number} page
     * @return {Promise<Page<Transaction>>}
     * @throws {RequestError}
     */
    getTransactions(page: number): Promise<Page<Transaction>>;

    setFromObject(account: object): Account;
}

type PlayerListType = "whitelist" | "ops" | "banned-ips" | "banned-players";

declare class PlayerList {
    name: string;

    private server: Server;
    private client: Client;

    constructor(name: string);

    setServer(server: Server): PlayerList;

    setClient(client: Client): PlayerList;

    getName(): string;

    getEntries(): Promise<string[]>;

    addEntries(entries: string[]): Promise<Response>;

    addEntry(entry: string): Promise<Response>;

    deleteEntries(entries: string[]): Promise<Response>;

    deleteEntry(entry: string): Promise<Response>;
}

declare class Players {
    max: number;

    count: number;

    list: string[];

    constructor(playersObject: Players);
}

type Message = "started" | "stopped";

type StreamStatus = 1 | 2 | 3 | 4;

declare class WebsocketClient extends EventEmitter {
    readonly protocol: string;
    private client: Client;
    private server: Server;
    private websocket: WebSocket;

    autoReconnect: boolean;

    reconnectTimeout: 3000 | number;

    private reconnectInterval;

    private connected: false | boolean;
    private shouldConnect: false | boolean;
    private serverConnected: false | boolean;
    private ready: false | boolean;
    private streams: Stream[];
    private availableStreams: {
        console: ConsoleStream;
        heap: HeapStream;
        stats: StatsStream;
        tick: TickStream;
        management: ServerManagementStream;
    };

    constructor(server: Server);

    connect(): void;

    disconnect(): void;

    onOpen(): void;

    onClose(): void;

    onError(error: Error): boolean;

    onMessage(rawMessage: string): void;

    isConnected(): boolean;

    isReady(): boolean;

    getServer(): Server;

    getServerStatus(): Promise<number>;

    getStream<StreamType extends keyof StreamTypes>(stream: StreamType): boolean | StreamTypes[StreamType];

    hasStream(stream: SubscriptionType): boolean;

    tryToStartStreams(): void;

    removeStreams(stream: SubscriptionType): void;

    send(stream: SubscriptionType, type: string, data: string): boolean;
}

declare class Stream extends EventEmitter {
    private readonly client: WebsocketClient;
    private started: false | boolean;
    private shouldStart: false | boolean;
    readonly name: string;
    readonly startData: object | string;
    readonly startStatuses: StreamStatus[];

    constructor(client: WebsocketClient);

    send(type: SubscriptionType, data: any): boolean;

    onStatusChange(): boolean;

    onMessage(message: Message): void;

    onDataMessage(type: string, message: any): void;

    onDisconnect(): void;

    emitEvent(type: string, data: object[]): void;

    start(data?: any): void;

    shouldBeStarted(): Promise<boolean>;

    tryToStart(): Promise<void>;

    stop(): void;

    tryToStop(): Promise<boolean>;

    isStarted(): boolean;
}

type SubscriptionType = "tick" | "heap" | "stats" | "console" | "management";

type TickDataType = "start" | "stop" | "started" | "tick";

declare class TickStream extends Stream {
    readonly name: string;
    startStatuses: StreamStatus[];

    onDataMessage(type: TickDataType, message: string): void;
}

type StatsDataType = "start" | "stop" | "started" | "stats";

declare class StatsStream extends Stream {
    readonly name: string;
    startStatuses: StreamStatus[];
}

type HeapDataType = "start" | "stop" | "started" | "heap";

declare class HeapStream extends Stream {
    readonly name: string;
    startStatuses: StreamStatus[];
}

type ConsoleDataType = "start" | "stop" | "command" | "started" | "line";

declare class ConsoleStream extends Stream {
    private ansiRegex: RegExpConstructor;
    readonly name: string;
    startData: { tail: 0 };

    onDataMessage(type: ConsoleDataType, message: string): void;

    parseReturns(string: string): string;

    parseLine(line: string): string;

    sendCommand(command: string): void;
}

declare class ManagementProxyConnection extends Connection {
    stream: ServerManagementStream;

    protected callRaw(
        method: string,
        parameters: object | Array<unknown>,
    ): Promise<{ success: true; data: unknown } | { success: false; error: unknown }>;

    close(): void;
}

declare class ServerManagementStream extends Stream {
    readonly name: string;
    readonly startStatuses: StreamStatus[];

    onDataMessage(type: string, message: Record<string, unknown>): void;

    request(method: HttpMethod, params: any): Promise<void>;

    getProxyConnection(): ManagementProxyConnection;
}
