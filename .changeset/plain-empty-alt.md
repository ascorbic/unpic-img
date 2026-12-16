---
"@unpic/core": patch
---

Don't add `role="presentation"` to images with an empty `alt`, because `alt=""` already marks an image as decorative. A `role` that you set is still passed through.
