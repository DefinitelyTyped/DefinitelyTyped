// TypeScript Version: 3.6

/*
 * @format
 */

export type Format = "d" | "dm" | "dms";
export type Dp = number;

export interface Plural<T> {
    [itemName: string]: T;
}

export type Transform = [number, number, number, number, number, number, number];

export interface Datum {
    ellipsoid: Ellipsoid;
    transform: Transform;
}

export type Datums = Plural<Datum>;

export interface Ellipsoid {
    a: number;
    b: number;
    f: number;
}

export type Ellipsoids = Plural<Ellipsoid>;

export interface GeoJSON {
    type: string;
    coordinates: [number, number];
}

export type Polygon<T> = T[];

import "./latlon-ellipsoidal-datum.js";
import "./dms.js";
import "./latlon-ellipsoidal-referenceframe.js";
import "./latlon-ellipsoidal-vincenty.js";
import "./latlon-ellipsoidal.js";
import "./latlon-nvector-ellipsoidal.js";
import "./latlon-nvector-spherical.js";
import "./latlon-spherical.js";
import "./mgrs.js";
import "./osgridref.js";
import "./utm.js";
import "./vector3d.js";
