# Grazing Harmony

A luxury single-page site for a premium charcuterie catering brand. Next.js 14
(App Router) · TypeScript · Tailwind · GSAP ScrollTrigger · Framer Motion.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## The hero

A `400vh` section with a sticky cinematic stage. GSAP ScrollTrigger maps scroll
progress onto the media's timeline:

- **Desktop** — `public/hero.mp4`, scrubbed via `video.currentTime`
  (`components/hero/HeroVideo.tsx`).
- **Mobile** — a canvas-drawn JPEG sequence
  (`components/hero/HeroSequence.tsx`), because iOS Safari throttles `<video>`
  seeking during touch-scroll. Detection lives in `lib/useIsMobile.ts`.

The video has a **warm cream background** and is rendered `object-contain` on the
`#F5F0E8` page so its edges blend seamlessly into the layout.

Text overlays (`components/hero/heroConfig.ts`) fade in/out at scroll windows
~15–25 %, 40–50 %, 70–80 %, 90–100 %, ending on the “Begin the gathering” CTA.

### Forcing a hero mode (QA / real-device testing)

The brief calls for testing the mobile path on a real iPhone. Append a query
param to force either path on any device:

- `/?hero=seq` — force the canvas image-sequence
- `/?hero=video` — force the mp4

## Regenerating the mobile frame sequence

Frames live in `public/frames/` (72 JPEGs, kept in sync with `FRAME_COUNT` in
`components/hero/heroConfig.ts`). Regenerate from the video with ffmpeg:

```bash
npm run frames
```

On Windows, if ffmpeg isn't on `PATH`, point the script at it:

```powershell
$env:FFMPEG  = "C:\path\to\ffmpeg.exe"
$env:FFPROBE = "C:\path\to\ffprobe.exe"
npm run frames
```

## Design tokens (`tailwind.config.ts`)

| Token      | Value     | Use                        |
| ---------- | --------- | -------------------------- |
| `cream`    | `#F5F0E8` | Page background            |
| `burgundy` | `#6B2737` | Accent / CTAs / glow       |
| `honey`    | `#D4A574` | Highlights / kickers       |
| `charcoal` | `#2B2B2B` | Text                       |

Headlines use **Cormorant Garamond** (`font-display`), body uses **Inter**
(`font-body`), both via `next/font`.
