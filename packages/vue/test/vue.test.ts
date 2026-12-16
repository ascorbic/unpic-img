import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/vue";
import { Image, Source } from "../src/";
import { Image as BaseImage, Source as BaseSource } from "../src/base/base";
import {
  expectImagePropsToMatchTransformed,
  expectSourcePropsToMatchTransformed,
  imgTestCases,
  sourceTestCases,
} from "../../../test/test-helpers";

describe("the Vue component", () => {
  for (const props of imgTestCases) {
    test(`renders a ${props.layout} image`, () => {
      render(Image, { props });
      const img = screen.getByAltText<HTMLImageElement>(props.alt);
      expect(img).toBeTruthy();
      expectImagePropsToMatchTransformed(img, props);
    });
  }

  for (const props of sourceTestCases) {
    test(`renders a picture with ${props.layout} source`, () => {
      props["data-testid"] = "testimg";
      render(Source, { props });
      const source = screen.getByTestId<HTMLSourceElement>("testimg");
      expect(source).toBeTruthy();
      expectSourcePropsToMatchTransformed(source, props);
    });
  }

  describe("unpic-only props", () => {
    const cdnUrl =
      "https://cdn.shopify.com/static/sample-images/bath_grande_crop_center.jpeg";
    const transformer = (src: string | URL, { width }: { width?: number }) =>
      `${src}?w=${width}`;

    test("are not rendered as attributes on Image", () => {
      render(Image, {
        props: {
          src: cdnUrl,
          alt: "Bath",
          layout: "constrained",
          width: 800,
          height: 600,
          breakpoints: [400, 800, 1600],
          fallback: "shopify",
        },
      });
      const img = screen.getByAltText<HTMLImageElement>("Bath");
      expect(img.hasAttribute("breakpoints")).toBe(false);
      expect(img.hasAttribute("fallback")).toBe(false);
      expect(img.getAttribute("srcset")).toContain("400w");
      expect(img.getAttribute("srcset")).toContain("1600w");
    });

    test("are not rendered as attributes on Source", () => {
      render(Source, {
        props: {
          src: cdnUrl,
          layout: "constrained",
          width: 800,
          height: 600,
          breakpoints: [400, 800],
          operations: { shopify: { crop: "center" } },
          options: { shopify: {} },
          "data-testid": "source",
        },
      });
      const source = screen.getByTestId<HTMLSourceElement>("source");
      expect(source.hasAttribute("breakpoints")).toBe(false);
      expect(source.hasAttribute("operations")).toBe(false);
      expect(source.hasAttribute("options")).toBe(false);
      expect(source.getAttribute("srcset")).toContain("400w");
    });

    test("are not rendered as attributes on the base Image", () => {
      render(BaseImage, {
        props: {
          src: "https://example.com/bath.jpeg",
          alt: "Bath",
          layout: "constrained",
          width: 800,
          height: 600,
          breakpoints: [400, 800],
          transformer,
        },
      });
      const img = screen.getByAltText<HTMLImageElement>("Bath");
      expect(img.hasAttribute("breakpoints")).toBe(false);
      expect(img.getAttribute("srcset")).toContain("?w=400 400w");
    });

    test("are not rendered as attributes on the base Source", () => {
      render(BaseSource, {
        props: {
          src: "https://example.com/bath.jpeg",
          layout: "constrained",
          width: 800,
          height: 600,
          breakpoints: [400, 800],
          transformer,
          "data-testid": "base-source",
        },
      });
      const source = screen.getByTestId<HTMLSourceElement>("base-source");
      expect(source.hasAttribute("breakpoints")).toBe(false);
      expect(source.getAttribute("srcset")).toContain("?w=400 400w");
    });
  });
});
