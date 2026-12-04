import { IncomingMessage, RequestListener, ServerResponse } from "http";
import { Http2ServerRequest, Http2ServerResponse } from "http2";
import { Server } from "net";
import { AgentOptions as SAgentOptions } from "superagent";

export type App =
    | Server
    | RequestListener<typeof IncomingMessage, typeof ServerResponse>
    | ((request: Http2ServerRequest, response: Http2ServerResponse) => void | Promise<void>)
    | string;

export interface AgentOptions extends SAgentOptions {
    http2?: boolean;
}

export type AllMethods = LowercaseHttpMethod | Uppercase<LowercaseHttpMethod> | "del";

export type LowercaseHttpMethod =
    | "acl"
    | "bind"
    | "checkout"
    | "connect"
    | "copy"
    | "delete"
    | "get"
    | "head"
    | "link"
    | "lock"
    | "m-search"
    | "merge"
    | "mkactivity"
    | "mkcalendar"
    | "mkcol"
    | "move"
    | "notify"
    | "options"
    | "patch"
    | "post"
    | "propfind"
    | "proppatch"
    | "purge"
    | "put"
    | "rebind"
    | "report"
    | "search"
    | "source"
    | "subscribe"
    | "trace"
    | "unbind"
    | "unlink"
    | "unlock"
    | "unsubscribe";
