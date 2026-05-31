/**
 * Extracts an evenly-spaced JPEG sequence from public/hero.mp4 for the mobile
 * scroll-scrub fallback. Run with: npm run frames
 *
 * Produces public/frames/frame_0001.jpg … frame_{FRAME_COUNT}.jpg
 *
 * FRAME_COUNT and the path scheme must stay in sync with
 * components/hero/heroConfig.ts.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FRAME_COUNT = 72;
const WIDTH = 1080; // mobile-friendly; -2 keeps aspect with even height

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const input = join(root, "public", "hero.mp4");
const outDir = join(root, "public", "frames");

// Allow overriding the ffmpeg/ffprobe location via env (Windows winget install).
const FFMPEG = process.env.FFMPEG || "ffmpeg";
const FFPROBE = process.env.FFPROBE || "ffprobe";

if (!existsSync(input)) {
  console.error(`Missing input video: ${input}`);
  process.exit(1);
}

const duration = Number(
  execFileSync(
    FFPROBE,
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      input,
    ],
    { encoding: "utf8" }
  ).trim()
);

if (!duration || Number.isNaN(duration)) {
  console.error("Could not read video duration.");
  process.exit(1);
}

// Reset output dir.
if (existsSync(outDir)) {
  for (const f of readdirSync(outDir)) {
    if (f.endsWith(".jpg")) rmSync(join(outDir, f));
  }
} else {
  mkdirSync(outDir, { recursive: true });
}

// fps that yields ~FRAME_COUNT frames across the whole clip.
const fps = FRAME_COUNT / duration;

console.log(
  `Extracting ${FRAME_COUNT} frames from ${duration.toFixed(
    2
  )}s clip (fps=${fps.toFixed(4)}, width=${WIDTH})…`
);

execFileSync(
  FFMPEG,
  [
    "-y",
    "-i",
    input,
    "-vf",
    `fps=${fps},scale=${WIDTH}:-2`,
    "-frames:v",
    String(FRAME_COUNT),
    "-q:v",
    "4",
    join(outDir, "frame_%04d.jpg"),
  ],
  { stdio: "inherit" }
);

const produced = readdirSync(outDir).filter((f) => f.endsWith(".jpg")).length;
console.log(`Done — ${produced} frames written to public/frames/`);
