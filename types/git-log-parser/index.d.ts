/// <reference types="node"/>

import { SpawnOptions } from "child_process";

export function parse(
    config: object,
    options?: SpawnOptions,
): NodeJS.ReadableStream;

export const fields: {
    commit: {
        long: "H";
        short: "h";
    };
    tree: {
        long: "T";
        short: "t";
    };
    author: {
        name: "an";
        email: "ae";
        date: {
            key: "ai";
            type: Date;
        };
    };
    committer: {
        name: "cn";
        email: "ce";
        date: {
            key: "ci";
            type: Date;
        };
    };
    subject: "s";
    body: "b";
};
