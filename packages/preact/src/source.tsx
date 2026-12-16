import { transformSourceProps, UnpicSourceProps } from "@unpic/core";
import type { SourceAttributes } from "./types";
export type SourceProps = UnpicSourceProps;

export function Source(props: SourceProps) {
  return <source {...transformSourceProps<SourceAttributes>(props)} />;
}
