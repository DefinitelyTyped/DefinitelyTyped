import AsyncLock = require("async-lock");
import AsyncLockLib = require("async-lock/lib");
import errors = require("async-lock/lib/errors");

// test type exports
type Key = AsyncLock.AsyncLockKey;
type Opts = AsyncLock.AsyncLockOptions;
type CB = AsyncLock.AsyncLockDoneCallback<unknown>;
type AL = AsyncLock;
type BaseErr = AsyncLock.AsyncLockError;
type TimeoutErr = AsyncLock.AsyncLockTimeoutError;
type MaxOccErr = AsyncLock.AsyncLockMaxOccupationTimeError;
type MaxExecErr = AsyncLock.AsyncLockMaxExecutionTimeError;
type MaxPendErr = AsyncLock.AsyncLockMaxPendingError;

const lock = new AsyncLock();

// $ExpectType void
lock.acquire<number>(
    "key",
    done => {
        done; // $ExpectType AsyncLockDoneCallback<number>
        done(undefined, 1);
    },
    (err, ret) => {
        err; // $ExpectType Error | null | undefined
        ret; // $ExpectType number | undefined
    },
);

// $ExpectType Promise<number>
lock.acquire<number>("key", done => {
    done(undefined, 1);
});
lock.acquire("key", () => 1); // $ExpectType Promise<number>
lock.acquire("key", () => Promise.resolve(1)); // $ExpectType Promise<number>
lock.acquire(["key1", "key2"], () => 1); // $ExpectType Promise<number>

lock.isBusy(); // $ExpectType boolean
lock.isBusy("key"); // $ExpectType boolean

new AsyncLock({ timeout: 5000 });
new AsyncLock({ maxPending: 5000 });
new AsyncLock({ maxOccupationTime: 5000 });
new AsyncLock({ maxExecutionTime: 5000 });
new AsyncLock({ domainReentrant: true });
new AsyncLock({ skipQueue: true });
new AsyncLock({ Promise: null });
new AsyncLock({ timeout: undefined });

AsyncLock.DEFAULT_TIMEOUT; // $ExpectType 0
AsyncLock.DEFAULT_MAX_OCCUPATION_TIME; // $ExpectType 0
AsyncLock.DEFAULT_MAX_EXECUTION_TIME; // $ExpectType 0
AsyncLock.DEFAULT_MAX_PENDING; // $ExpectType 1000

// numeric, mixed, and readonly keys
const readonlyKeys = ["key1", 0] as const;
lock.acquire(0, () => 1); // $ExpectType Promise<number>
lock.acquire([0, "key"], () => 1); // $ExpectType Promise<number>
lock.acquire(readonlyKeys, () => 1); // $ExpectType Promise<number>
lock.acquire([], () => 1); // $ExpectType Promise<number>
lock.acquire(
    [],
    () => Promise.resolve("ok"),
    (err, ret) => {
        err; // $ExpectType Error | null | undefined
        ret; // $ExpectType string | undefined
    },
);
lock.isBusy(0); // $ExpectType boolean
lock.isBusy(1); // $ExpectType boolean

// typed error constructors on AsyncLock and async-lock/lib/errors
const baseErr = new AsyncLock.AsyncLockError("invalid");
baseErr; // $ExpectType AsyncLockError
const namedErr = new AsyncLock.AsyncLockError("invalid", "CustomLockError");
namedErr; // $ExpectType AsyncLockError

const timeoutErr = new AsyncLock.AsyncLockTimeoutError("key");
timeoutErr; // $ExpectType AsyncLockTimeoutError
timeoutErr.key; // $ExpectType AsyncLockKey

const maxOccErr = new AsyncLock.AsyncLockMaxOccupationTimeError(0);
maxOccErr; // $ExpectType AsyncLockMaxOccupationTimeError
maxOccErr.key; // $ExpectType AsyncLockKey

const maxExecErr = new AsyncLock.AsyncLockMaxExecutionTimeError("key");
maxExecErr; // $ExpectType AsyncLockMaxExecutionTimeError
maxExecErr.key; // $ExpectType AsyncLockKey

const maxPendingErr = new AsyncLock.AsyncLockMaxPendingError(1);
maxPendingErr; // $ExpectType AsyncLockMaxPendingError
maxPendingErr.key; // $ExpectType AsyncLockKey

const fromSubpathErr = new errors.AsyncLockTimeoutError("key");
fromSubpathErr; // $ExpectType AsyncLockTimeoutError
const fromSubpathLock = new AsyncLockLib();
fromSubpathLock; // $ExpectType AsyncLock

lock.acquire("key", () => 1).catch((err: unknown) => {
    if (err instanceof AsyncLock.AsyncLockTimeoutError) {
        err.key; // $ExpectType AsyncLockKey
    } else if (err instanceof errors.AsyncLockMaxPendingError) {
        err.key; // $ExpectType AsyncLockKey
    } else if (err instanceof AsyncLock.AsyncLockError) {
        err.message; // $ExpectType string
    }
});
