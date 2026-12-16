import * as express from "express-serve-static-core";

const app: express.Application<{
    aKey: "aValue";
}> = {} as any;

// App.locals can be extended
app.locals.aKey; // $ExpectType "aValue"
// @ts-expect-error
app.locals.bKey;

app.listen(3000);
app.listen(3000, () => {
    // no-op error callback
});
app.listen(3000, (error) => {
    error; // $ExpectType Error | undefined
});

app.get("/:foo", req => {
    req.params.foo; // $ExpectType string
    // @ts-expect-error
    req.params.bar;
    // @ts-expect-error
    req.params[0];
    // $ExpectType string | false | null
    req.is(["application/json", "application/xml"]);
    // $ExpectType string | false | null
    req.is("audio/wav");
    // @ts-expect-error
    req.is(1);
});

declare const unionRoute: "/users/:userId" | "/posts/:postId";

app.get(unionRoute, req => {
    if ("userId" in req.params) {
        req.params.userId; // $ExpectType string
        // @ts-expect-error
        req.params.postId;
    } else {
        req.params.postId; // $ExpectType string
    }
});

app.use(unionRoute, req => {
    if ("userId" in req.params) {
        req.params.userId; // $ExpectType string
        // @ts-expect-error
        req.params.postId;
    } else {
        req.params.postId; // $ExpectType string
    }
});

app.route("/:foo").get(req => {
    req.params.foo; // $ExpectType string
    // @ts-expect-error
    req.params.bar;
    // @ts-expect-error
    req.params[0];
    // $ExpectType string | false | null
    req.is(["application/json", "application/xml"]);
    // $ExpectType string | false | null
    req.is("audio/wav");
    // @ts-expect-error
    req.is(1);
});

// Wildcard parameters return string arrays
app.get("/*foo", req => {
    req.params.foo; // $ExpectType string[]
    req.params.foo.length; // $ExpectType number
});

// Wildcard parameters return string arrays - under route
app.route("/*foo").get(req => {
    req.params.foo; // $ExpectType string[]
    req.params.foo.length; // $ExpectType number
});

// Params can be a custom type
// NB. out-of-the-box all params are strings, however, other types are allowed to accommodate request validation/coercion middleware
app.get<{ foo: string; bar: number }>("/:foo/:bar", req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType number
    // @ts-expect-error
    req.params.baz;
});

// Params can be a custom type - under route
app.route("/:foo/:bar").get<{ foo: string; bar: number }>(req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType number
    // @ts-expect-error
    req.params.baz;
});

// Regular expressions have parameters that always are strings, never arrays of strings
app.get(/^\/(.*?)\|(?<b>\d+)/, req => {
    req.params[0]; // $ExpectType string
    req.params.foo; // $ExpectType string
});

// Regular expressions have parameters that always are strings, never arrays of strings - under route
app.route(/^\/(.*?)\|(?<b>\d+)/).get(req => {
    req.params[0]; // $ExpectType string
    req.params.foo; // $ExpectType string
});

// Express 5.0: Optional params
app.get("/:foo/{:bar}", req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType string | undefined
});
app.get("/:foo/{:bar/:baz}", req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType string | undefined
    req.params.baz; // $ExpectType string | undefined
});
app.get(`/app/:foo{/:bar}/:baz{/:qux}`, req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType string | undefined
    req.params.baz; // $ExpectType string
    req.params.qux; // $ExpectType string | undefined
});

// Different delimiters
app.get("/:foo/:bar-:baz/:qux", req => {
    req.params.foo; // $ExpectType string
    req.params.bar; // $ExpectType string
    req.params.baz; // $ExpectType string
    req.params.qux; // $ExpectType string
    // @ts-expect-error
    req.params.quxx;
});

// long path parameters - https://github.com/DefinitelyTyped/DefinitelyTyped/pull/53513#issuecomment-870550063
app.get("/website-api/jobalarm/:jobalarmId/:subscriptionId/search", req => {
    req.params.jobalarmId; // $ExpectType string
    req.params.subscriptionId; // $ExpectType string
    // @ts-expect-error
    req.params.foo;
});

// Query can be a custom type
app.get<{}, any, any, { q: string }>("/:foo", req => {
    req.query.q; // $ExpectType string
    // @ts-expect-error
    req.query.a;
});

// Query can be a custom type - under route
app.route("/:foo").get<{}, any, any, { q: string }>(req => {
    req.query.q; // $ExpectType string
    // @ts-expect-error
    req.query.a;
});

// Query will be defaulted to Query type
app.get("/:foo", req => {
    req.query; // $ExpectType ParsedQs
});

// Query will be defaulted to Query type - under route
app.route("/:foo").get(req => {
    req.query; // $ExpectType ParsedQs
});

// Next can receive a Error parameter to delegate to Error handler
app.get("/nexterr", (req, res, next) => {
    next(new Error("dummy")); // $ExpectType void
});

// Next can receive a 'router' parameter to fall back to next router
app.get("/nextrouter", (req, res, next) => {
    next("router"); // $ExpectType void
});

// Next can receive a 'route' parameter to fall back to next route
app.get("/nextroute", (req, res, next) => {
    next("route"); // $ExpectType void
});

// Default types
app.post("/", (req, res) => {
    // @ts-expect-error
    req.params[0];

    req.body; // $ExpectType any
    res.send("ok"); // $ExpectType Response<any, Record<string, any>, number>
});

// Default types - under route
app.route("/").post((req, res) => {
    // @ts-expect-error
    req.params[0];

    req.body; // $ExpectType any
    res.send("ok"); // $ExpectType Response<any, Record<string, any>, number>
});

// Default types - not using RouteParameters
app.post("/" as string, (req, res) => {
    req.params[0]; // $ExpectType string

    req.body; // $ExpectType any
    res.send("ok"); // $ExpectType Response<any, Record<string, any>, number>
});

// Default types - not using RouteParameters - under route
app.route("/" as string).post((req, res) => {
    req.params[0]; // $ExpectType string

    req.body; // $ExpectType any
    res.send("ok"); // $ExpectType Response<any, Record<string, any>, number>
});

// No params, only response body type
app.get<never, { foo: string }>("/", (req, res) => {
    // @ts-expect-error
    req.params.baz;

    res.send({ foo: "ok" }); // $ExpectType Response<{ foo: string; }, Record<string, any>, number>
    req.body; // $ExpectType any
});

// No params, only response body type - under route
app.route("/").get<never, { foo: string }>((req, res) => {
    // @ts-expect-error
    req.params.baz;

    res.send({ foo: "ok" }); // $ExpectType Response<{ foo: string; }, Record<string, any>, number>
    req.body; // $ExpectType any
});

// No params, request body type and response body type
app.post<never, { foo: string }, { bar: number }>("/", (req, res) => {
    // @ts-expect-error
    req.params.baz;

    res.send({ foo: "ok" }); // $ExpectType Response<{ foo: string; }, Record<string, any>, number>
    req.body.bar; // $ExpectType number

    // @ts-expect-error
    res.json({ baz: "fail" });
    // @ts-expect-error
    req.body.baz;
});

// No params, request body type and response body type - under route
app.route("/").post<never, { foo: string }, { bar: number }>((req, res) => {
    // @ts-expect-error
    req.params.baz;

    res.send({ foo: "ok" }); // $ExpectType Response<{ foo: string; }, Record<string, any>, number>
    req.body.bar; // $ExpectType number

    // @ts-expect-error
    res.json({ baz: "fail" });
    // @ts-expect-error
    req.body.baz;
});

// Cookies
app.get("setCookie", (req, res) => {
    res.cookie("key", "value", {
        maxAge: 86400,
        signed: true,
        httpOnly: false,
        secure: true,
        domain: "example.com",
        sameSite: "lax",
        priority: "high",
        partitioned: true,
    });
    res.cookie("key", "value", {
        // @ts-expect-error
        priority: "random",
    });
    res.cookie("key", "value", {
        // @ts-expect-error
        sameSite: "whatever",
    });
});
app.get("/clearcookie", (req, res) => {
    res.clearCookie("auth"); // $ExpectType Response<any, Record<string, any>, number>
    res.clearCookie("auth", {
        path: "", // $ExpectType string
        // @ts-expect-error
        foo: "",
    });
});

app.engine("ntl", (_filePath, _options, callback) => {
    callback(new Error("not found."));
});

// Status test
{
    // @ts-expect-error
    type E = express.Response<unknown, any, "abc">;
    type B = express.Response<unknown, any, 123>;
    type C = Parameters<B["status"]>[0]; // $ExpectType 123
    type D = Parameters<B["sendStatus"]>[0]; // $ExpectType 123
}

// Locals can be a custom type
app.get<{}, any, any, {}, { foo: boolean }>("/locals", (req, res, next) => {
    res.locals.foo; // $ExpectType boolean
    // @ts-expect-error
    res.locals.bar;
    res.send({ foo: "ok" }); // $ExpectType Response<any, { foo: boolean; }, number>
});

// res.get returns string or undefined
app.get<{}, any, any, {}, { foo: boolean }>("/locals", (req, res, next) => {
    res.get("content-type"); // $ExpectType string | undefined
});

// Sending and downloading files

app.get("/file.txt", (req, res) => {
    res.download("/some/path/to/file.txt", "file.txt", { maxAge: 3_600_000 }, error => {
        // $ExpectType Error | undefined
        error;
    });
});

app.get("/file2.txt", (req, res) => {
    res.sendFile("/some/path/to/file2.txt", { maxAge: 3_600_000 }, error => {
        // $ExpectType Error | undefined
        error;
    });
    // @ts-expect-error
    res.sendFile("/some/path/to/file2.txt", { "max-age": 3_600_000 });
});

// IP address may be undefined
app.get("/:foo", req => {
    req.ip; // $ExpectType string | undefined
});

// Some fields are read-only
app.get("/:readonly", req => {
    // @ts-expect-error
    req.protocol = "https";
    // @ts-expect-error
    req.secure = true;
    // @ts-expect-error
    req.ip = "127.0.0.1";
    // @ts-expect-error
    req.ips = [];
    // @ts-expect-error
    req.subdomains = [];
    // @ts-expect-error
    req.path = "/";
    // @ts-expect-error
    req.hostname = "example.com";
    // @ts-expect-error
    req.host = "example.com";
    // @ts-expect-error
    req.fresh = true;
    // @ts-expect-error
    req.stale = true;
    // @ts-expect-error
    req.xhr = true;
});

// Starting with Express 5 RequestHandler can be async
app.get("/async", Promise.resolve);

// Starting with Express 5, app.router is the app's in-built instance of router
app.router.stack;

app.on("mount", (app) => {
    app; // $ExpectType Application<Record<string,any>
});

// QUERY method presence depends on environment
app.query?.("/foo/bar", (req) => req.method);

// Middlewares
app.use((req, res, next) => {
    req.params; // $ExpectType ParamsDictionary
    res.status(200); // $ExpectType Response<any, Record<string, any>, number>
    next(); // $ExpectType void
});

app.use("/", (req, res, next) => {
    req.params; // $ExpectType {}
    // @ts-expect-error
    req.params.userId;
    res.status(200); // $ExpectType Response<any, Record<string, any>, number>
    next(); // $ExpectType void
});

app.use("/users/:userId", (req, res, next) => {
    req.params.userId; // $ExpectType string
    // @ts-expect-error
    req.params.other;
    next(); // $ExpectType void
});

app.use(/^\/(?<id>.*)$/, (req, res, next) => {
    req.params[0]; // $ExpectType string
    next(); // $ExpectType void
});

app.use(["/", "/:userId"], (req, res, next) => {
    req.params[0]; // $ExpectType string
    next(); // $ExpectType void
});

app.use<{ userId: number }>("/users/:userId", (req, res, next) => {
    req.params.userId; // $ExpectType number
    // @ts-expect-error
    req.params.other;
    next(); // $ExpectType void
});

declare const typedBodyMiddleware: express.RequestHandler<{}, any, { items: string[] }>;
app.post("/", typedBodyMiddleware, (req) => {
    req.body.items; // $ExpectType string[]
    req.body.items.map(item => item); // $ExpectType string[]
});
