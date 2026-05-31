/** Shared constants for the scroll-synced hero. */

/** Total scroll height of the hero, in viewport heights. Longer = slower, more cinematic scrub. */
export const HERO_VH = 400;

/** Mobile image-sequence settings. Frames live at /frames/frame_0001.jpg … */
export const FRAME_COUNT = 72;
export const framePath = (i: number) =>
  `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`;

export type Overlay = {
  id: string;
  line: string;
  /** sub-line, optional flourish */
  kicker?: string;
  /** progress window [fadeInStart, holdStart, holdEnd, fadeOutEnd] in 0..1 */
  range: [number, number, number, number];
  cta?: boolean;
};

/**
 * Copy + scroll windows. Windows are padded slightly around the brief's stated
 * ranges so each line eases in/out cleanly without overlapping its neighbour.
 *   15–25% · 40–50% · 70–80% · 90–100%
 */
export const OVERLAYS: Overlay[] = [
  {
    id: "care",
    kicker: "I.",
    line: "Gathered with care",
    range: [0.12, 0.16, 0.25, 0.31],
  },
  {
    id: "abundance",
    kicker: "II.",
    line: "Abundance, by hand",
    range: [0.37, 0.41, 0.5, 0.56],
  },
  {
    id: "intention",
    kicker: "III.",
    line: "A table set with intention",
    range: [0.67, 0.71, 0.8, 0.86],
  },
  {
    id: "begin",
    kicker: "IV.",
    line: "Begin the gathering",
    range: [0.88, 0.93, 1.0, 1.0],
    cta: true,
  },
];
