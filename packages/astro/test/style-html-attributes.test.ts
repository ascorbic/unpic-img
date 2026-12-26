import { describe, it, expect } from "vitest";
import service from "../src/service/base.js";
import { styleToString } from "../src/utils.js";

const imageConfig = {
  service: { config: { fallbackService: "astro" } },
} as any;

describe("image service getHTMLAttributes", () => {
  it("returns the style as a CSS string, not an object", () => {
    const attrs = service.getHTMLAttributes!(
      {
        src: "https://example.com/image.jpg",
        width: 144,
        height: 144,
        layout: "constrained",
      } as any,
      imageConfig,
    );
    expect(typeof attrs.style).toBe("string");
    expect(attrs.style).not.toContain("[object Object]");
    expect(attrs.style).toContain("max-width:144px");
    expect(attrs.style).toContain("width:100%");
  });
});

describe("styleToString", () => {
  it("serialises camelCase properties and keeps kebab-case ones", () => {
    expect(styleToString({ maxWidth: "144px", "aspect-ratio": "1/1" })).toBe(
      "max-width:144px;aspect-ratio:1/1",
    );
  });

  it("drops empty values", () => {
    expect(styleToString({ width: "100%", height: undefined })).toBe(
      "width:100%",
    );
  });
});
