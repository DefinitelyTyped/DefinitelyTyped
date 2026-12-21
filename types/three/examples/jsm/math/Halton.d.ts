/** @module Halton */
/**
 * Returns an element of the Halton low-discrepancy sequence: the radical inverse of an index in a base.
 *
 * @param {number} index - The index, from 1.
 * @param {number} base - The base, a prime.
 * @return {number} The element, in [0, 1).
 */
export function halton(index: number, base: number): number;
/**
 * Returns the first elements of a two dimensional Halton sequence, e.g. Halton(2, 3) as sub-pixel jitter offsets.
 *
 * @param {number} baseX - The base of the first dimension, a prime.
 * @param {number} baseY - The base of the second dimension, a prime.
 * @param {number} length - The number of elements.
 * @return {Array<Array<number>>} The elements, two values in [0, 1) each.
 */
export function haltonSequence(baseX: number, baseY: number, length: number): Array<Array<number>>;
