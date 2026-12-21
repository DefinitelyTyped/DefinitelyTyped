import { BufferGeometry, Color, Material, Mesh } from "three";

export class MarchingCubes extends Mesh {
    constructor(
        resolution: number,
        material: Material,
        enableUvs?: boolean,
        enableColors?: boolean,
        maxPolyCount?: number,
    );

    readonly isMarchingCubes: true;

    isolation: number;

    resolution: number;
    size: number;
    size2: number;
    size3: number;
    halfsize: number;
    delta: number;
    yd: number;
    zd: number;

    field: Float32Array;
    palette: Float32Array | null;

    indexArray: Uint16Array | Uint32Array;
    positionArray: Float32Array;
    normalArray: Float32Array;
    uvArray: Float32Array | null;
    colorArray: Float32Array | null;

    get enableUvs(): boolean;
    set enableUvs(value: boolean);

    get enableColors(): boolean;
    set enableColors(value: boolean);

    init(resolution: number): void;

    addBall(ballx: number, bally: number, ballz: number, strength: number, subtract: number, colors?: Color): void;

    addPlaneX(strength: number, subtract: number): void;
    addPlaneY(strength: number, subtract: number): void;
    addPlaneZ(strength: number, subtract: number): void;

    setCell(x: number, y: number, z: number, value: number): void;
    getCell(x: number, y: number, z: number): number;

    blur(intensity?: number): void;

    reset(): void;
    update(): void;
}

export const edgeTable: Uint16Array;
export const triTable: Int8Array;
