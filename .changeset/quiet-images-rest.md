---
"@unpic/core": patch
---

Images whose `src` isn't on a supported CDN now get the layout styles and calculated dimensions, and unpic-only props such as `aspectRatio` no longer reach the `<img>` element, which caused React's unknown-prop warning
