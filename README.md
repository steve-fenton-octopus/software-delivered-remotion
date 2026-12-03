# YouTube Intro

A small [Remotion](https://www.remotion.dev/) project for creating an animated YouTube intro. The composition uses Bangers lettering and a halftone pop-art chevron; edit `src/YouTubeIntro.tsx` to customize the title, colors, and animation.

## Requirements

- Node.js 18 or newer
- pnpm 10.15.1 (or enable Corepack with `corepack enable`)

## Get started

```bash
pnpm install
pnpm dev
```

The Remotion Studio includes the `YouTubeIntro` composition and a separate `YouTubeIntroPortrait` version for social clips. The Bangers font is loaded from Google Fonts by `@remotion/google-fonts`.

## Render

Render settings shared by every render live in `remotion.config.ts`: renders overwrite an existing file in `out/`, and frames are captured as PNG so transparency is kept. These match the `video-animations` project.

```bash
pnpm build
```

This renders a 1920×1080, 30 fps MP4 to `out/intro.mp4`. The composition is 256 frames (about 8.5 seconds), including the chevron exit and one-second hold; its size, frame rate, and duration are registered in `src/Root.tsx`.

Render the 1080×1920 portrait version to `out/intro-portrait.mp4` with:

```bash
pnpm build:portrait
```

Render the 1080×1080 looping corner badge (`SoftwareDeliveredBadge`, 300 frames / 10 seconds) to `out/badge.mov` with:

```bash
pnpm build:badge
```

The badge rests for most of the loop, then the chevron nudges up and the title hops once. It starts and ends in the same pose, so it loops seamlessly. The badge has no background, just the chevron and title, so it renders as ProRes 4444 with an alpha channel to stay transparent when you overlay it on other footage. Its animation lives in `src/SoftwareDeliveredBadge.tsx`.

Run the TypeScript check with:

```bash
pnpm typecheck
```
