import { transformProps, UnpicImageProps } from "@unpic/core";
import type { ImgAttributes } from "./types";

export type ImageProps = UnpicImageProps<ImgAttributes>;

export function Image(props: ImageProps) {
  return <img {...transformProps<ImgAttributes>(props)} />;
}
