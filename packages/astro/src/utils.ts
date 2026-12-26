import type { UnpicConfig } from "./service.js";
import { getDefaultService } from "./service/base.js";
import type { ProviderOptions, ImageCdn } from "unpic";
import type { AstroConfig } from "astro";

export function getDefaultImageCdn(config: UnpicConfig): ImageCdn {
  if (
    config?.fallbackService === "squoosh" ||
    config?.fallbackService === "sharp"
  ) {
    return "astro";
  }
  return config.fallbackService ?? getDefaultService();
}

export function getEndpointOptions(
  imageConfig: AstroConfig["image"],
  options: Partial<ProviderOptions> = {},
): Partial<ProviderOptions> {
  options.astro ??= {};
  options.astro.endpoint =
    typeof imageConfig?.endpoint === "object"
      ? // The astro types are wrong here
        (imageConfig?.endpoint as any)?.route
      : imageConfig?.endpoint;
  return options;
}

/**
 * Converts a camelCase CSS property name to its kebab-case form. Names that are
 * already kebab-case, and custom properties, are returned unchanged.
 */
function toKebabCase(property: string): string {
  if (property.startsWith("--")) {
    return property;
  }
  return property.replace(/([A-Z])/g, "-$1").toLowerCase();
}

/**
 * Serialises a style object into a CSS string.
 *
 * Astro writes the image service's HTML attributes straight into the tag, so an
 * object style reaches the page as `style="[object Object]"`. The framework
 * packages keep the object, because React and Vue expect one there; only the
 * HTML attributes need the string form.
 */
export function styleToString(style: unknown): string {
  if (typeof style === "string") {
    return style;
  }
  if (!style || typeof style !== "object") {
    return "";
  }
  return Object.entries(style as Record<string, unknown>)
    .filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    )
    .map(([property, value]) => `${toKebabCase(property)}:${String(value)}`)
    .join(";");
}
