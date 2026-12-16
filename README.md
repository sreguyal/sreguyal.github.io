# Twoism

An Astro site based on [Twoism](https://github.com/esafev/twoism), a template for a short intro and a list of notes.

Demo: [twoism.pages.dev](https://twoism.pages.dev)

## Preview

| Light | Dark |
| --- | --- |
| ![Home page in light mode](.github/assets/home-light.webp) | ![Home page in dark mode](.github/assets/home-dark.webp) |
| ![A note in light mode](.github/assets/note-light.webp) | ![A note in dark mode](.github/assets/note-dark.webp) |

## Start

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run build` to type-check the project and generate the static site in `dist/`.

## Customize

Your name, links and site URL live in `src/consts.ts`. The intro lives in `src/content/intro.mdx` and blog posts live in `src/content/blog`.

## Scripts

```sh
bun run note:create "Title" "Description"   # draft blog post
bun run portrait:create photo.jpg           # dithered portrait, macOS
bun run image:dither photo.jpg              # dithered image for a blog post
```
