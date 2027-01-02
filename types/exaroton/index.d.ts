import { Connection } from "mc-server-management";
import { EventEmitter } from "node:events";
import { Readable, Writable } from "node:stream";
import { WebSocket } from "ws";

declare class Transaction {
    /** Unique transaction ID */
    id: string | null;
    /**
     * Transaction type, e.g. "run", "retention", "payment", "refund", "pool-deposit",
     * "pool-withdraw", "redeem-code" or a compensation ("comp-*")
     */
    type: string | null;
    /**
     * Credits from the perspective of the account, pool or server the list belongs to: positive for
     * income, negative for usage. Grows while the transaction is active.
     */
    credits: number | null;
    /** Rate used to calculate the credits, in credits per interval */
    rate: number | null;
    /** Interval of the rate in seconds */
    interval: number | null;
    /** Factor used to calculate the credits, e.g. the GB of RAM */
    amount: number | null;
    /** Whether the transaction is still running (e.g. the server is still online) */
    active: boolean | null;
    paid: boolean | null;
    /** Unix timestamp of the start of the transaction */
    startTime: number | null;
    /** Unix timestamp of the end of the transaction, null while it is active */
    endTime: number | null;
    /** Account ID of the transaction */
    account: string | null;
    /** Credit pool ID of the transaction */
    pool: string | null;
    /** Server ID of the transaction */
    server: string | null;
    constructor(transactionObject: Record<string, unknown>);
}

/** A page of a paginated list */
declare class Page<T> {
    /** Items on this page */
    items: T[];
    /** The requested page, starting at 1 */
    page: number | null;
    /** The last page with items (at least 1) */
    lastPage: number | null;
    /** Total number of items in all pages */
    total: number | null;
    /** Map raw object to this instance, except for the items */
    setFromObject(pageObject: Record<string, unknown>): this;
    /** Check if there is a page after this one */
    hasNextPage(): boolean;
}

declare class Account {
    #private;
    /** Unique account ID */
    id: string | null;
    /** Username */
    name: string | null;
    /** Email address */
    email: string | null;
    /** Email address verification */
    verified: boolean | null;
    /** The amount of credits currently available */
    credits: number | null;
    /** Maximum number of servers this account can own */
    maxServers: number | null;
    constructor(client: Client);
    /** Get/update the account info */
    get(): Promise<this>;
    /** Get a page of the account transactions (20 per page), newest first */
    getTransactions(page?: number): Promise<Page<Transaction>>;
    /** Map raw object to this instance */
    setFromObject(account: Record<string, unknown>): this;
}

declare class Region {
    /** Unique region ID (e.g. "eu") */
    id: string | null;
    /** Display name of the region (e.g. "Europe") */
    name: string | null;
    constructor(regionObject: Record<string, unknown>);
}

declare abstract class Request<R extends Response = Response> {
    method: string;
    endpoint: string;
    parameters: Record<string, string>;
    query: Record<string, string>;
    headers: Record<string, string>;
    data: Record<string, unknown> | string | null;
    responseClass: new(request: Request) => R;
    responseType: string;
    outputPath: string | null;
    outputStream: Writable | null;
    inputPath: string | null;
    inputStream: Readable | null;
    client: Client;
    setParameter(key: string, value: string): void;
    setQueryParameter(key: string, value: string): void;
    setHeader(key: string, value: string): void;
    getEndpoint(): string;
    hasBody(): boolean;
    getBody(): BodyInit;
    createResponse(body?: Record<string, unknown> | string | null): R;
    expectsJsonResponse(): boolean;
    getOutputStream(): Writable | null;
    hasOutputStream(): boolean;
    getInputStream(): Readable | null;
    hasInputStream(): boolean;
    setData(data: string | Record<string, unknown>): this;
    setInputPath(inputPath: string): this;
    setOutputPath(outputPath: string): this;
    setInputStream(inputStream: Readable): this;
    setOutputStream(outputStream: Writable): this;
}

declare class Response<D = unknown> {
    request: Request;
    /** (raw/parsed) response body */
    body: Record<string, unknown> | string | undefined;
    constructor(request: Request);
    /** Get the data from the response */
    getData(): D;
    /** Set the body to this.body and maybe parse content */
    setBody(body: Record<string, unknown> | string): void;
}

interface CreateServerOptions {
    /** Preferred server name. If it is taken, a random name based on it will be generated. */
    name: string;
    /** ID of the software to install. Takes precedence over softwareType. */
    software?: string;
    /** Software type to install the latest version of (e.g. "vanilla") */
    softwareType?: string;
    /** Server MOTD. A default MOTD is generated if this is not set. */
    motd?: string;
    /** IANA time zone identifier (e.g. "Europe/Berlin"). Defaults to UTC. */
    timezone?: string;
    /** Server region. Chosen automatically based on the timezone if not set. */
    region?: "eu" | "na";
}

interface CreateBackupOptions {
    /** Backup name, at most 512 bytes. The default name is used if this is not set. */
    name?: string;
    /** ID of the backup account to store the backup in. Defaults to the first linked backup account. */
    backupAccount?: string;
}

interface BackupSettingsOptions {
    /** Whether automatic backups are enabled */
    enabled?: boolean;
    /** How many automatic backups are kept (2-1000) */
    limit?: number;
    /** Interval between automatic backups in seconds */
    interval?: 21600 | 43200 | 86400 | 172800;
}

declare class Stream extends EventEmitter {
    #private;
    name: string;
    startData: Record<string, unknown>;
    startStatuses: number[];
    constructor(client: WebsocketClient);
    send(type: string, data?: unknown): void;
    /** Status change event */
    onStatusChange(): void;
    /** Message event listener */
    onMessage(message: Record<string, unknown>): void;
    onDataMessage(type: string, message: Record<string, unknown>): void;
    onDisconnected(): void;
    /** Double event emitter for generic or specific event handling */
    emitEvent(type: string, data: unknown): void;
    /** Start this stream */
    start(data?: Record<string, unknown>): void;
    /** Should/can this stream be started */
    shouldBeStarted(): Promise<boolean>;
    /** Try to start if possible */
    tryToStart(): Promise<boolean>;
    /** Stop this stream */
    stop(): void;
    /** Try to stop this stream if possible */
    tryToStop(): Promise<boolean>;
    isStarted(): boolean;
}

declare class ConsoleStream extends Stream {
    #private;
    override name: string;
    override startData: {
        tail: number;
    };
    override onDataMessage(type: string, message: Record<string, unknown>): void;
    parseReturns(str: string): string;
    parseLine(line: string): string;
    sendCommand(command: string): void;
}

declare class HeapStream extends Stream {
    override name: string;
    override startStatuses: number[];
}

/** Matches the (unexported) CallResponse type of mc-server-management */
type CallResponse = {
    success: true;
    data: unknown;
} | {
    success: false;
    error: unknown;
};

declare class ManagementProxyConnection extends Connection {
    stream: ServerManagementStream;
    constructor(stream: ServerManagementStream);
    override callRaw(method: string, parameters: object | unknown[]): Promise<CallResponse>;
    override close(): void;
}

interface ManagementRequest {
    id: string;
    method: string;
    params: object | unknown[];
}

declare class ServerManagementStream extends Stream {
    #private;
    override name: string;
    override startStatuses: number[];
    constructor(client: WebsocketClient);
    override onDataMessage(type: string, message: Record<string, unknown>): void;
    request(method: string, params: object | unknown[]): Promise<unknown>;
    getProxyConnection(): ManagementProxyConnection;
}

declare class StatsStream extends Stream {
    override name: string;
    override startStatuses: number[];
}

declare class TickStream extends Stream {
    override name: string;
    override startStatuses: number[];
    override onDataMessage(type: string, message: Record<string, unknown>): void;
}

declare const streamClasses: {
    readonly console: typeof ConsoleStream;
    readonly heap: typeof HeapStream;
    readonly stats: typeof StatsStream;
    readonly tick: typeof TickStream;
    readonly management: typeof ServerManagementStream;
};

/** Names of the available WebSocket streams */
type StreamName = keyof typeof streamClasses;

/** Instance type of the stream class registered for the given stream name */
type StreamOf<N extends StreamName> = InstanceType<(typeof streamClasses)[N]>;

/** WebSocket client to connect to the WebSocket for this server */
declare class WebsocketClient extends EventEmitter {
    #private;
    protocol: string;
    /** Automatically reconnect in case of a disconnect */
    autoReconnect: boolean;
    /**
     * Time to wait to reconnect
     *
     * Only change this with caution. A time too low here can cause a spam in requests which can get
     * your application rate limited or even blocked.
     */
    reconnectTimeout: number;
    url: string;
    streamRetryInterval: NodeJS.Timeout | null;
    constructor(server: Server);
    /** Connect to WebSocket if not already connected */
    connect(): void;
    /** Disconnect from the WebSocket and all streams */
    disconnect(): void;
    onOpen(): void;
    onClose(): void;
    onError(error: Error): void;
    onMessage(rawMessage: WebSocket.RawData): void;
    /** Returns true if the WebSocket is connected (or trying to connect). */
    isConnected(): boolean;
    isReady(): boolean;
    getServer(): Server;
    getServerStatus(): Promise<number>;
    /** Get a stream by name, typed to the matching Stream subclass for known names */
    getStream<N extends StreamName>(stream: N): StreamOf<N>;
    getStream(stream: string): Stream | false;
    hasStream(stream: string): boolean;
    tryToStartStreams(): void;
    removeStream(stream: string): void;
    send(stream: string, type: string, data?: unknown): boolean;
}

declare class Access {
    #private;
    /** Unique ID of the account's access to the server */
    id: string;
    /** The account the server is shared with */
    account: {
        id: string;
        name: string;
    } | null;
    /** Permissions of the account on the server */
    permissions: string[] | null;
    constructor(id: string);
    /** Set the server */
    setServer(server: Server): this;
    /** Set the API client */
    setClient(client: Client): this;
    /** Map raw object to this instance */
    setFromObject(access: Record<string, unknown>): this;
    /** Get/update the access info */
    get(): Promise<this>;
    /** Replace the permissions of the account on the server */
    setPermissions(permissions: string[]): Promise<this>;
    /** Remove the account's access to the server */
    delete(): Promise<Response>;
}

declare class Backup {
    #private;
    /** Unique backup ID */
    id: string;
    /** Backup name, null if it has the default name */
    name: string | null;
    /** "automatic" or "manual" */
    type: string | null;
    /** "creating" while the backup is being created, "created" once it is done */
    status: string | null;
    /** ID of the server the backup was created from */
    server: string | null;
    /** ID of the software the server had when the backup was created */
    software: string | null;
    /** Backup size in bytes */
    size: number | null;
    /** Unix timestamp of when the backup was created */
    created: number | null;
    /** ID of the backup account the backup is stored in */
    backupAccount: string | null;
    constructor(id: string);
    /** Set the server */
    setServer(server: Server): this;
    /** Set the API client */
    setClient(client: Client): this;
    /** Map raw object to this instance */
    setFromObject(backup: Record<string, unknown>): this;
    /** Check if the backup is still being created */
    isCreating(): boolean;
    /**
     * Get/update the backup info
     *
     * Fails with status code 404 if the backup doesn't exist (anymore), e.g. because creating it
     * failed
     */
    get(): Promise<this>;
    /**
     * Rename the backup
     *
     * An empty name resets it to the default name. Renaming an automatic backup turns it into a
     * manual backup.
     */
    rename(name: string): Promise<this>;
    /** Delete the backup from its backup account */
    delete(): Promise<Response>;
    /**
     * Start restoring the backup to the server, replacing its current files
     *
     * The server has to be offline. The restore runs asynchronously, check {@link BackupPage.running} (see
     * {@link Server.getBackups}) to see when it is done.
     */
    restore(): Promise<this>;
}

declare class BackupAccount {
    /** Unique backup account ID */
    id: string | null;
    /** Display name of the backup account */
    name: string | null;
    /** Cloud storage provider ("google-drive", "dropbox" or "onedrive") */
    provider: string | null;
    /** Storage usage and limit in bytes, each null if unknown */
    storage: {
        used: number | null;
        limit: number | null;
    } | null;
    constructor(backupAccountObject: Record<string, unknown>);
}

declare class BackupPage extends Page<Backup> {
    /** Whether a backup is currently being created or restored on this server */
    running: boolean | null;
    override setFromObject(pageObject: Record<string, unknown>): this;
}

declare class BackupSettings {
    /** Whether automatic backups are enabled */
    enabled: boolean | null;
    /** How many automatic backups are kept, older automatic backups are deleted */
    limit: number | null;
    /** Interval between automatic backups in seconds */
    interval: number | null;
    /** Number of automatic backups that failed in a row since the last successful one */
    failed: number | null;
    constructor(settingsObject: Record<string, unknown>);
}
interface DomainOptions {
    /** Protocol of the domain */
    protocol?: "https";
    /** Port of the domain (1-65535) */
    port?: number;
}

declare class Domain {
    #private;
    /** Unique custom domain ID */
    id: string;
    /** The domain (lowercase) */
    domain: string | null;
    /** "pending", "linked" or "unlinked" */
    status: string | null;
    /** Protocol of the domain (e.g. "https") */
    protocol: string | null;
    /** Port of the domain */
    port: number | null;
    /** Unix timestamp of the last check */
    checkedTime: number | null;
    /** Unix timestamp of when the domain was added */
    createdTime: number | null;
    /** Nameservers the NS records of the domain have to point to */
    nameservers: string[] | null;
    constructor(id: string);
    /** Set the server */
    setServer(server: Server): this;
    /** Set the API client */
    setClient(client: Client): this;
    /** Map raw object to this instance */
    setFromObject(domain: Record<string, unknown>): this;
    /** Get/update the domain info */
    get(): Promise<this>;
    /** Change the protocol and/or port of the domain */
    update(options: DomainOptions): Promise<this>;
    /** Remove the domain from the server */
    delete(): Promise<Response>;
    /**
     * Check again whether the NS records of the domain point to the nameservers
     *
     * A domain is checked at most every 10 seconds, linked domains are not checked again.
     */
    check(): Promise<this>;
}

type ConfigOptionValue = string | number | boolean | string[];

declare class ConfigOption {
    #private;
    constructor(
        key: string,
        label: string,
        type: string,
        value: ConfigOptionValue,
        options?: string[] | null,
        min?: number | null,
        max?: number | null,
        step?: number | null,
    );
    getKey(): string;
    getLabel(): string;
    getType(): string;
    getValue(): ConfigOptionValue;
    setValue(value: ConfigOptionValue): ConfigOption;
    getOptions(): string[] | null;
    getMin(): number | null;
    getMax(): number | null;
    getStep(): number | null;
}

declare class Config {
    #private;
    constructor(file: File);
    applyData(object: Record<string, unknown>[]): this;
    getOptions(update?: boolean): Promise<Map<string, ConfigOption>>;
    getOption(key: string): Promise<ConfigOption | null>;
    /**
     * Save all changes made to this config file
     *
     * @returns Null if no changes were made
     */
    save(): Promise<Response | null>;
}

declare class File {
    #private;
    /** File path relative to server root */
    path: string;
    /** File name */
    name: string | null;
    isTextFile: boolean | null;
    isConfigFile: boolean | null;
    isDirectory: boolean | null;
    isLog: boolean | null;
    isReadable: boolean | null;
    isWritable: boolean | null;
    size: number | null;
    children: File[] | null;
    constructor(path?: string | null);
    setPath(path: string): void;
    /** Apply data from the API response */
    applyData(object: Record<string, unknown>): File;
    /** Set the server */
    setServer(server: Server): this;
    /** Set the API client */
    setClient(client: Client): this;
    getClient(): Client;
    getServer(): Server;
    /** Get file information from the API */
    getInfo(): Promise<File>;
    /**
     * Get the data/content of a file
     *
     * If you want to download the file to a local file use File.download() instead
     */
    getContent(): Promise<string>;
    /**
     * Download the data/content of a file to a local file
     *
     * If you want to use the content of the file directly use File.getContent() instead
     */
    download(outputPath: string): Promise<Response>;
    /**
     * Download the data/content of a file into a writable stream
     *
     * If you want to use the content of the file directly use File.getContent() instead
     */
    downloadToStream(outputStream: Writable): Promise<Response>;
    /**
     * Put the content of a file
     *
     * If you want to upload a local file use File.upload() instead
     */
    putContent(content: string): Promise<Response>;
    /**
     * Upload a local file
     *
     * If you want to upload the content of the file directly as a string use File.putContent()
     * instead
     */
    upload(inputPath: string): Promise<Response>;
    /** Upload from a readable stream */
    uploadFromStream(inputStream: Readable): Promise<Response>;
    /** Delete the file */
    delete(): Promise<Response>;
    /** Create a directory */
    createAsDirectory(): Promise<Response>;
    /** Get the children of a directory */
    getChildren(): Promise<File[] | null>;
    /** Get Config object for this file Only available if the file is a config file */
    getConfig(): Config;
}

declare class PlayerList {
    #private;
    /** List name / identifier */
    name: string;
    constructor(name: string);
    /** Set the server for this list */
    setServer(server: Server): PlayerList;
    /** Set the API client */
    setClient(client: Client): PlayerList;
    /** Get the list name */
    getName(): string;
    getEntries(): Promise<string[]>;
    /** Add multiple entries */
    addEntries(entries: string[]): Promise<Response>;
    /** Add a single entry */
    addEntry(entry: string): Promise<Response>;
    /** Delete multiple entries */
    deleteEntries(entries: string[]): Promise<Response>;
    /** Delete a single entry */
    deleteEntry(entry: string): Promise<Response>;
}

declare class Players {
    /** Max amount of players / slots */
    max: number | null;
    /** Current amount of players */
    count: number;
    /** List of player names */
    list: string[];
    constructor(playersObject: Record<string, unknown>);
}

declare const ServerStatus: {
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

type ServerStatus = (typeof ServerStatus)[keyof typeof ServerStatus];

declare class Software {
    /** Software ID */
    id: string | null;
    /** Software name */
    name: string | null;
    /** Software version */
    version: string | null;
    /** Software type (e.g. "vanilla") */
    type: string | null;
    /** Launcher this software belongs to, only set for modpacks that require a specific launcher */
    launcher: string | null;
    /**
     * Addon types (e.g. "mod", "plugin") supported by this software, only available for server
     * software
     */
    addons: string[] | null;
    constructor(softwareObject: Record<string, unknown>);
}

declare class SoftwareDetails extends Software {
    /** Software description */
    description: string | null;
    /** Link with more information about the software */
    link: string | null;
    /**
     * Whether installing this software on the server requires a reinstallation (deletes all server
     * files)
     */
    reinstall: boolean | null;
    constructor(softwareObject: Record<string, unknown>);
}

declare class Server extends EventEmitter {
    #private;
    /** Shorthand to get server status constants */
    get STATUS(): typeof ServerStatus;
    /** Unique server ID */
    id: string;
    /** Server name */
    name: string | null;
    /** Full server address (e.g. example.exaroton.me) */
    address: string | null;
    /** MOTD */
    motd: string | null;
    /** Server status (see ./ServerStatus.js) */
    status: number | null;
    /** Host address, only available if the server is online */
    host: string | null;
    /** Server port, only available if the server is online */
    port: number | null;
    /** Check if this an owned or a shared server */
    shared: boolean | null;
    /**
     * Permissions of the current account on this server via Share Access
     *
     * Always null if the current account owns the server
     */
    permissions: string[] | null;
    /** ID of the region the server is located in (see Client.getRegions()) */
    region: string | null;
    /** Server software */
    software: Software | null;
    /** Player data */
    players: Players | null;
    constructor(client: Client, id: string);
    getClient(): Client;
    /** Get/update the server info */
    get(): Promise<this>;
    /**
     * Permanently delete the server including all of its files
     *
     * Only possible for the owner of the server and only while the server is offline or crashed
     */
    delete(): Promise<Response>;
    /** Start the server */
    start(useOwnCredits?: boolean): Promise<Response>;
    /** Stop the server */
    stop(): Promise<Response>;
    /** Restart the server */
    restart(): Promise<Response>;
    /** Execute a command in the server console */
    executeCommand(command: string): Promise<Response | boolean>;
    /** Extend the time until the server automatically stops */
    extendStopTime(time: number): Promise<Response>;
    /**
     * Get information about installing a specific software on the server
     *
     * Check {@link SoftwareDetails.reinstall} to see if installing it would delete all server files
     */
    getSoftwareDetails(softwareId: string): Promise<SoftwareDetails>;
    /**
     * Install a software on the server
     *
     * If the software requires a reinstallation, reinstall has to be set to true to confirm that all
     * existing server files will be deleted.
     */
    installSoftware(softwareId: string, reinstall?: boolean | null): Promise<Response>;
    /**
     * Get the content of the server logs
     *
     * This is cached and will not return the latest updates immediately.
     */
    getLogs(): Promise<string>;
    /**
     * Upload the content of the server logs to mclo.gs
     *
     * Returns the URL of the logs on mclo.gs
     */
    shareLogs(): Promise<string>;
    /** Get the assigned max server RAM in GB */
    getRAM(): Promise<number>;
    /** Set the assigned max server RAM in GB */
    setRAM(ram: number): Promise<Response>;
    /** Get the server MOTD */
    getMOTD(): Promise<string>;
    /** Set the server MOTD */
    setMOTD(motd: string): Promise<Response>;
    /** Get a server option */
    getOption(option: string): Promise<unknown>;
    /** Set a server option */
    setOption(option: string, value: unknown): Promise<Response>;
    /**
     * Get the server properties (e.g. "autostop") as a map of property name to value
     *
     * Only properties that are available for this server and that the current account is allowed to
     * change are included.
     */
    getProperties(): Promise<Record<string, string | number | boolean>>;
    /**
     * Change one or more server properties
     *
     * Properties that are not included are not changed. Either all properties are changed or none.
     * Returns all properties after the change.
     */
    setProperties(
        properties: Record<string, string | number | boolean>,
    ): Promise<Record<string, string | number | boolean>>;
    /**
     * Transfer the server to another region (see Client.getRegions())
     *
     * The server has to be offline. The transfer runs asynchronously: the server has the status
     * {@link TRANSFERRING} while its files are copied and returns to its previous status with the new
     * region afterward.
     */
    transfer(region: string): Promise<this>;
    /** Get a page of the server transactions (20 per page), newest first */
    getTransactions(page?: number): Promise<Page<Transaction>>;
    /**
     * Get a page of the server backups (20 per page), newest first
     *
     * BackupPage.running is true while a backup is being created or restored on this server.
     */
    getBackups(page?: number): Promise<BackupPage>;
    /**
     * Start creating a manual backup
     *
     * The backup is created asynchronously and has the status "creating" until it is done. If
     * creating the backup fails, the backup is deleted.
     */
    createBackup(options?: CreateBackupOptions): Promise<Backup>;
    /**
     * Get a backup object by ID
     *
     * This doesn't request the backup info yet, use Backup.get() for that.
     */
    getBackup(id: string): Backup;
    /** Get the backup accounts linked to the server */
    getBackupAccounts(): Promise<BackupAccount[]>;
    /** Get the automatic backup settings */
    getBackupSettings(): Promise<BackupSettings>;
    /**
     * Change the automatic backup settings
     *
     * Settings that are not included are kept.
     */
    setBackupSettings(settings: BackupSettingsOptions): Promise<BackupSettings>;
    /** Get the custom domains of the server */
    getDomains(): Promise<Domain[]>;
    /**
     * Add a custom domain to the server
     *
     * Set the NS records of the domain to {@link Domain.nameservers} to link it.
     */
    addDomain(domain: string): Promise<Domain>;
    /**
     * Get a custom domain object by ID
     *
     * This doesn't request the domain info yet, use Domain.get() for that.
     */
    getDomain(id: string): Domain;
    /** Get the accounts the server is shared with (without the owner) */
    getAccessList(): Promise<Access[]>;
    /**
     * Share the server with another exaroton account
     *
     * @param username
     * @param permissions Defaults to ["server"]
     */
    addAccess(username: string, permissions?: string[] | null): Promise<Access>;
    /**
     * Get an access object by ID
     *
     * This doesn't request the access info yet, use Access.get() for that.
     */
    getAccess(id: string): Access;
    /** Get all player lists available for the server */
    getPlayerLists(): Promise<PlayerList[]>;
    /** Get a player list by name */
    getPlayerList(name: string): PlayerList;
    /**
     * Get a file object for a server file
     *
     * This doesn't request file info or content yet. Use the File.getInfo() and File.getContent()
     * functions for that
     *
     * @param path The path of the file relative to the server root
     */
    getFile(path: string): File;
    /**
     * Check if the server has one or one of multiple status codes
     *
     * Use this.STATUS.<STATUS> for status codes
     */
    hasStatus(status: number | number[]): boolean;
    /** Get a WebSocket client for this server */
    getWebsocketClient(): WebsocketClient;
    /** Subscribe to one or multiple streams */
    subscribe(streams?: string[] | string): boolean;
    /** Unsubscribe from one, multiple or all streams */
    unsubscribe(streams?: string[] | string): boolean | undefined;
    /** Map raw object to this instance */
    setFromObject(server: Record<string, unknown>): this;
    /**
     * Only return intended public fields for JSON serialization
     *
     * Otherwise, fields inherited from EventEmitter would be serialized as well
     */
    toJSON(): Record<string, unknown>;
}

declare class Client {
    #private;
    protocol: string;
    host: string;
    basePath: string;
    /** API base URL used for all requests */
    get baseURL(): string;
    /**
     * Client constructor
     *
     * @param apiToken String API token, create one here: https://exaroton.com/account/
     */
    constructor(apiToken: string);
    /** Set the API token */
    setAPIToken(apiToken: string): this;
    getAPIToken(): string | null;
    /** Set the user agent */
    setUserAgent(userAgent: string): this;
    /** Send a Request to the API and get a Response */
    request<R extends Response>(request: Request<R>): Promise<R>;
    /** Get a list of all servers */
    getServers(): Promise<Server[]>;
    /**
     * Create a new server owned by the current account
     *
     * Fails with status code 413 if the account has reached its server limit (see
     * Account.maxServers)
     */
    createServer(options: CreateServerOptions): Promise<Server>;
    /** Get a list of all available software */
    getSoftware(type?: string | null, launcher?: string | null): Promise<Software[]>;
    /** Get a list of all regions servers can be located in */
    getRegions(): Promise<Region[]>;
    /** Get a list of all credit pools */
    getPools(): Promise<Pool[]>;
    /** Get account info for the current account */
    getAccount(): Promise<Account>;
    /** Initialize a new server object */
    server(id: string): Server;
    /** Initialize a new pool object */
    pool(id: string): Pool;
}

declare class PoolMember {
    /** Pool member account ID */
    account: string | null;
    /** Pool member name */
    name: string | null;
    /** Pool member share */
    share: number | null;
    /** Pool member credits */
    credits: number | null;
    /** Is pool owner */
    isOwner: boolean | null;
    constructor(poolMemberObject: Record<string, unknown>);
}

declare class Pool {
    #private;
    /** Pool ID */
    id: string;
    /** Pool name */
    name: string | null;
    /** Pool credit balance */
    credits: number | null;
    /** Pool server count */
    servers: number | null;
    /** Pool owner ID */
    owner: string | null;
    /** Is pool owner */
    isOwner: boolean | null;
    /** Pool member count */
    members: number | null;
    /** Share of this pool owned by the current account */
    ownShare: number | null;
    /** Credits in this pool owned by the current account */
    ownCredits: number | null;
    constructor(client: Client, id: string);
    setFromObject(poolObject: Record<string, unknown>): this;
    /** Get credit pool info */
    get(): Promise<this>;
    /** Get pool members */
    getMembers(): Promise<PoolMember[]>;
    /** Get pool servers */
    getServers(): Promise<Server[]>;
    /** Get a page of the pool transactions (20 per page), newest first */
    getTransactions(page?: number): Promise<Page<Transaction>>;
}

declare class RequestError extends Error {
    statusCode: number;
    /** Response object that caused the error (if any) */
    response: Response | null | undefined;
    constructor(error?: Error | null);
    /**
     * Set error and status code from response object
     *
     * Returns if an error message was found
     */
    setErrorFromResponseBody(response: Response, data: unknown): void;
}

declare class RequestBodyError extends RequestError {
    constructor(response: Response, data: unknown);
}

declare class RequestStatusError extends RequestError {
    constructor(response: Response, data: unknown);
}

declare enum ConfigOptionType {
    STRING = "string",
    INTEGER = "number",
    FLOAT = "float",
    BOOLEAN = "boolean",
    MULTI_SELECT = "multiselect",
    SELECT = "select",
}

export {
    Access,
    Backup,
    BackupAccount,
    BackupPage,
    BackupSettings,
    type BackupSettingsOptions,
    Client,
    ConfigOptionType,
    type ConfigOptionValue,
    type CreateBackupOptions,
    type CreateServerOptions,
    Domain,
    type DomainOptions,
    type ManagementRequest,
    Page,
    Pool,
    PoolMember,
    Region,
    Request,
    RequestBodyError,
    RequestError,
    RequestStatusError,
    Response,
    Server,
    ServerStatus,
    Software,
    SoftwareDetails,
    Transaction,
};
