import { ClientOpts } from "redis";

// Mirrors `Session` and `stores` from @types/koa-session. They are declared locally because
// koa-session >= 7 ships its own typings, which no longer export `stores`.
interface Session {
    toJSON(): object;
    inspect(): object;
    readonly length: number;
    readonly populated: boolean;
    maxAge: number | "session" | undefined;
    manuallyCommit(): Promise<void>;
    regenerate(callback?: () => void): void;
    save(callback?: () => void): void;
    [_: string]: any;
}

interface SessionStore {
    get(key: string, maxAge: number | "session" | undefined, data: { rolling: boolean | undefined }): any;
    set(
        key: string,
        sess: Partial<Session> & { _expire?: number | undefined; _maxAge?: number | undefined },
        maxAge: number | "session" | undefined,
        data: { changed: boolean; rolling: boolean | undefined },
    ): any;
    destroy(key: string): any;
}

declare namespace redisStore {
    interface RedisOptions extends ClientOpts {
        duplicate?: boolean | undefined;
        client?: any;
    }

    interface RedisSessionStore extends SessionStore {
        client: any;
    }
}

declare function redisStore(options: redisStore.RedisOptions): redisStore.RedisSessionStore;
export = redisStore;
