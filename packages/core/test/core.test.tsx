/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, test, expect } from "vitest";
import { transformBaseImageProps } from "../src/base";
import { transformProps } from "../src/auto";
describe("Core", () => {
  test("updates the src URL to include transformations", () => {
    const props = transformProps({
      src: "https://res.cloudinary.com/example/image/upload/images/my-image",
      width: 800,
      height: 600,
      layout: "constrained",
      objectFit: "cover",
    });
    expect(props.src).toEqual(
      "https://res.cloudinary.com/example/image/upload/w_800,h_600,f_auto,c_lfill/images/my-image",
    );
  });

  test("allows an image ID for src when using a custom transformer", () => {
    const id = "images/my-image";
    const width = 800;
    const height = 800;
    const props = transformBaseImageProps({
      src: id,
      width,
      height,
      layout: "constrained",
      objectFit: "cover",
      transformer: (tUrl, { width: tWidth, height: tHeight }) => {
        return `https://res.cloudinary.com/example/image/upload/w_${tWidth},h_${tHeight},c_lfill,f_auto/${tUrl}`;
      },
    });
    expect(props.src).toEqual(
      `https://res.cloudinary.com/example/image/upload/w_${width},h_${height},c_lfill,f_auto/${id}`,
    );
  });

  test("doesn't throw if props are empty", () => {
    const props = transformBaseImageProps({} as any);
    expect(props).toBeDefined();
    expect(props.src).toBeUndefined();
    expect(props.loading).toEqual("lazy");
  });

  test("doesn't throw if src is empty", () => {
    const props = transformBaseImageProps({ width: 100, height: 200 } as any);
    expect(props).toBeDefined();
    expect(props.src).toBeUndefined();
    expect(props.loading).toEqual("lazy");
    expect(props.width).toEqual(100);
    expect(props.height).toEqual(200);
  });

  describe("with a src that isn't on a supported image CDN", () => {
    const unpicOnlyProps = [
      "aspectRatio",
      "layout",
      "objectFit",
      "priority",
      "breakpoints",
      "background",
      "unstyled",
      "transformer",
      "operations",
      "options",
    ];

    test("doesn't pass unpic-only props through to the img", () => {
      const props = transformProps({
        src: "/images/local.jpg",
        alt: "",
        height: 40,
        aspectRatio: 3.76,
        layout: "constrained",
        objectFit: "contain",
        priority: true,
        breakpoints: [320, 640],
        background: "#eee",
      });
      for (const key of unpicOnlyProps) {
        expect(props).not.toHaveProperty(key);
      }
    });

    test("keeps the src and calculates missing dimensions", () => {
      const props = transformProps({
        src: "/images/local.jpg",
        alt: "",
        height: 40,
        aspectRatio: 3.76,
      });
      expect(props.src).toEqual("/images/local.jpg");
      expect(props.width).toEqual(150);
      expect(props.height).toEqual(40);
      expect(props.srcset).toBeUndefined();
    });

    test("applies the layout styles, as for CDN images", () => {
      const props = transformProps({
        src: "/images/local.jpg",
        alt: "",
        width: 800,
        height: 600,
        layout: "fixed",
      });
      expect(props.style).toMatchObject({
        width: "800px",
        height: "600px",
        "object-fit": "cover",
      });
      expect(props.loading).toEqual("lazy");
      expect(props.decoding).toEqual("async");
    });

    test("leaves the styles alone when unstyled", () => {
      const props = transformProps({
        src: "/images/local.jpg",
        alt: "",
        width: 800,
        height: 600,
        unstyled: true,
      });
      expect(props.style).toBeUndefined();
    });
  });
});
