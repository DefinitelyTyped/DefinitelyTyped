import { Renderer, StorageBufferAttribute } from "three/webgpu";

export interface PrefixSumOptions {
    outputAttribute?: StorageBufferAttribute | undefined;
    isInclusive?: boolean | undefined;
    workPerInvocation?: number | undefined;
    workgroupSize?: number | undefined;
}

export class PrefixSum {
    constructor(inputAttribute: StorageBufferAttribute, options?: PrefixSumOptions);

    type: "int" | "uint" | "float";
    vecType: "ivec4" | "uvec4" | "vec4";
    count: number;
    isInclusive: boolean;
    vecCount: number;
    workPerInvocation: number;
    unvectorizedWorkPerInvocation: number;
    workgroupSize: number;
    partitionSize: number;
    numWorkgroups: number;
    dispatchSize: number;

    compute: (renderer: Renderer) => void;

    dispose(): void;
}
