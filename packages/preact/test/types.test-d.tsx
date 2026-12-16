/**
 * Type-level tests, checked by `pnpm typecheck`.
 *
 * Every image prop used to become `never` when the Preact JSX types we
 * referenced didn't exist (Preact 11), so these check that real props work.
 */
import { Image, Source } from "../src";
import { Image as BaseImage } from "../src/base/base";

export const constrained = (
  <Image
    src="https://cdn.shopify.com/static/sample-images/bath_grande_crop_center.jpeg"
    layout="constrained"
    width={800}
    height={600}
    alt="A lovely bath"
  />
);

export const withAspectRatio = (
  <Image
    src="https://cdn.shopify.com/static/sample-images/bath.jpeg"
    height={40}
    aspectRatio={3.76}
    alt=""
    class="logo"
    loading="eager"
    onLoad={() => {}}
  />
);

export const fullWidth = (
  <Image
    src="https://cdn.shopify.com/static/sample-images/bath.jpeg"
    layout="fullWidth"
    alt=""
  />
);

export const source = (
  <picture>
    <Source
      src="https://cdn.shopify.com/static/sample-images/bath.jpeg"
      width={800}
      height={600}
    />
  </picture>
);

export const base = (
  <BaseImage
    src="images/my-image"
    width={800}
    height={600}
    alt=""
    transformer={(src: string | URL, { width }: { width?: number }) =>
      `https://example.com/${src}?w=${width}`
    }
  />
);

// @ts-expect-error width must be a number
export const wrongType = <Image src="/a.jpg" width="wide" height={1} alt="" />;
