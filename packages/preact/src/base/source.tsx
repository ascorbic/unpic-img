import {
  transformBaseSourceProps,
  type UnpicBaseSourceProps,
  type Operations,
} from "@unpic/core/base";
import type { SourceAttributes } from "../types";
export type { UnpicBaseSourceProps as SourceProps };

export function Source<TOperations extends Operations, TOptions>(
  props: UnpicBaseSourceProps<TOperations, TOptions>,
) {
  return (
    <source
      {...transformBaseSourceProps<SourceAttributes, TOperations, TOptions>(
        props,
      )}
    />
  );
}
