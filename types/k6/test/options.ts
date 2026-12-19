import { BaseScenario, Options, Scenario } from "k6/options";

const options: Options = {
    vus: 10,
    duration: "10s",
};

const httpDebugRedactEnabled: Options = { httpDebugRedact: true };
const httpDebugRedactDisabled: Options = { httpDebugRedact: false };
const invalidHttpDebugRedact: Options = {
    // @ts-expect-error HTTP debug redaction is a boolean option
    httpDebugRedact: "true",
};

const chacha20CipherSuites: Options = {
    tlsCipherSuites: [
        "TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256",
        "TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256",
        "TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305",
        "TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305",
    ],
};

const moreOptions: Options = {
    vus: 10,
    duration: "10s",
    blockHostnames: ["*.k6.io", "www.example.com"],
    dns: {
        ttl: "6s",
        select: "first",
        policy: "preferIPv4",
    },
};

const scenarios: Scenario[] = [
    {
        executor: "shared-iterations",
        iterations: 100,
    },
];

const scenarioExample: Options = {
    executionSegment: "0:1",
    noCookiesReset: true,
    scenarios: {
        myScenario1: {
            executor: "shared-iterations",
            iterations: 100,
        },
        myScenario2: {
            executor: "per-vu-iterations",
            iterations: 100,
        },
        myScenario3: {
            executor: "constant-vus",
            vus: 100,
            duration: "10s",
        },
        myScenario4: {
            executor: "ramping-vus",
            stages: [{ duration: "10s", target: 10 }],
        },
        myScenario5: {
            executor: "constant-arrival-rate",
            rate: 2,
            duration: "10s",
            preAllocatedVUs: 20,
        },
        myScenario6: {
            executor: "ramping-arrival-rate",
            stages: [{ duration: "10s", target: 10 }],
            preAllocatedVUs: 20,
        },
    },
};

const tlsOptions1: Options = {
    tlsAIAFetch: true,
    tlsAuth: [
        {
            domains: ["example.com"],
            cert: open("mycert.pem"),
            key: open("mycert-key.pem"),
            password: "mycert-passphrase",
        },
    ],
};

const tlsOptions2: Options = {
    tlsAIAFetch: false,
    tlsAuth: [
        {
            domains: ["example.com"],
            cert: open("mycert.pem"),
            key: open("mycert-key.pem"),
        },
    ],
};

const tlsOptions3: Options = {
    // @ts-expect-error
    tlsAIAFetch: "true",
    tlsAuth: [
        // @ts-expect-error
        {
            domains: ["example.com"],
            cert: open("mycert.pem"),
        },
    ],
};

const tlsOptions4: Options = {
    tlsAuth: [
        {
            cert: open("mycert.pem"),
            key: open("mycert-key.pem"),
        },
    ],
};

const browserScenarios: Scenario[] = [
    {
        executor: "shared-iterations",
        iterations: 100,
        options: {
            browser: {
                type: "chromium",
            },
        },
    },
];

const browserScenariosBad: Scenario[] = [
    {
        executor: "shared-iterations",
        iterations: 100,
        options: {
            // @ts-expect-error
            somethingElse: {
                type: "chromium",
            },
        },
    },
];

const optionsWithCloud: Options = {
    cloud: {
        name: "My cloud test",
    },
};

// k6 has no "k6/options" module at runtime: a scenario is a plain object, and BaseScenario only a type
// @ts-expect-error
const isScenario = (value: unknown) => value instanceof BaseScenario;
