import type { JSX } from "preact";

/**
 * Matches a Preact signal by its shape.
 *
 * Preact 11 no longer exposes `JSX.SignalLike`, and a missing type in our
 * published declarations resolves to `any`, which made every image prop
 * `never`. Matching the shape works with Preact 10 and 11.
 */
interface SignalLike {
  value: unknown;
  peek: unknown;
  subscribe: unknown;
}

/**
 * preact HTML types allow for signals as attributes, but we don't want to pass these to our generic
 */
export type UnSignal<T, K extends keyof T = keyof T> = {
  [P in K]: Exclude<T[P], SignalLike>;
};

/** Every key of every member of a union. */
type KeysOfUnion<T> = T extends unknown ? keyof T : never;

/** The type of `K` in each member of a union that has it. */
type ValueOfUnion<T, K extends PropertyKey> = T extends unknown
  ? K extends keyof T
    ? T[K]
    : never
  : never;

/**
 * Merges the members of a union into one object type with every attribute
 * optional, and drops signals.
 *
 * Preact 11 types `<img>` as a union that requires one of `alt`,
 * `aria-label`, `aria-labelledby` or `title`. `keyof` a union only keeps the
 * keys that every member shares, so without this `alt` would be lost when the
 * attributes pass through `Omit` in `@unpic/core`.
 */
type FlattenAttributes<T> = {
  [K in KeysOfUnion<T>]?: Exclude<ValueOfUnion<T, K>, SignalLike>;
};

/**
 * Attributes of an `<img>` element, without signals.
 *
 * Read from `JSX.IntrinsicElements`, which every Preact version provides.
 * Preact 11 moved `JSX.ImgHTMLAttributes` out of the `JSX` namespace.
 */
export type ImgAttributes = FlattenAttributes<JSX.IntrinsicElements["img"]>;

/**
 * Attributes of a `<source>` element, without signals.
 */
export type SourceAttributes = FlattenAttributes<
  JSX.IntrinsicElements["source"]
>;
