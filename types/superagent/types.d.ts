import Response = require("./lib/node/response");
import { UrlObject } from "url";

export interface AgentOptions {
    ca?: any;
    key?: any;
    pfx?: any;
    cert?: any;
    rejectUnauthorized?: boolean;
}

export type CBHandler = (err: any, res: Response) => void;

export type URLType = string | URL | UrlObject;

/**
 * HTTP method names that superagent exposes as request/agent methods
 * (the `methods` package v1 list, in lower and upper case).
 */
export type HttpMethodName = LowercaseHttpMethod | Uppercase<LowercaseHttpMethod>;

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
