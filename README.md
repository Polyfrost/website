# website

[**polyfrost.org »**](https://polyfrost.org)

## Apps
-   [**`apps/website`**](apps/website): The Polyfrost website.

## Blog posts
The live site reads posts from the `release` branch, so a new post needs no deploy.

1. Add `apps/website/src/content/blog/my-post.md`. The filename becomes the URL (`/blog/my-post`), so use only lowercase letters, numbers and dashes. Other names are skipped. MDX is not supported.
2. Put images in `apps/website/public/media/blog/my-post/` and link them as `/media/blog/my-post/image.webp`. Use only letters, numbers, dashes, underscores and dots in image names.
3. Preview with `pnpm website dev`.
4. Merge into `release`. The post appears within about 10 minutes.

```md
---
title: "My post"
description: "Short summary, shown on the blog list."
publishDate: "Dec 23 2026"
coverImage: "/media/blog/my-post/cover.webp"
---
Post text in Markdown.
```
