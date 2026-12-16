import {
  transformBaseImageProps,
  type UnpicBaseImageProps,
  type Operations,
} from "@unpic/core/base";
import type { ImgAttributes } from "../types";

export type ImageProps<
  TOperations extends Operations,
  TOptions,
> = UnpicBaseImageProps<TOperations, TOptions, ImgAttributes>;

export function Image<T extends Operations, O>({
  transformer,
  ...props
}: ImageProps<T, O>) {
  return (
    <img
      {...transformBaseImageProps<T, O, ImgAttributes, ImgAttributes["style"]>({
        transformer,
        ...props,
      })}
    />
  );
}
