import { seeded } from "@/lib/random";
import type { Mood } from "@/config/content";
import { cn } from "@/lib/cn";

/**
 * Generated architectural "film still" used until the client supplies real posters.
 * Deterministic per seed, pure SVG, no network cost. It is art direction, not a fake photo.
 */
const MOODS: Record<Mood, { sky: [string, string, string]; sun: string; far: string; near: string; win: string; ground: string }> = {
  dusk: { sky: ["#1b1f2b", "#5a4a55", "#d98f5c"], sun: "#f6c27a", far: "#3a3440", near: "#17171b", win: "#f6d394", ground: "#121214" },
  night: { sky: ["#0b0e16", "#18203a", "#2e3a5c"], sun: "#c9d4ff", far: "#1c2236", near: "#0c0f18", win: "#f3d79a", ground: "#07080c" },
  desert: { sky: ["#3b2a20", "#a8673f", "#efbf7d"], sun: "#fff0c4", far: "#8a5a3c", near: "#3a2619", win: "#ffe3a6", ground: "#2a1b12" },
  stone: { sky: ["#b8b6ab", "#d8d4c6", "#efece3"], sun: "#ffffff", far: "#a8a495", near: "#5f5c52", win: "#efe9d8", ground: "#4b4941" },
  sea: { sky: ["#0f2730", "#2d5a63", "#9fc2bc"], sun: "#f1f5e8", far: "#2a4a52", near: "#0e1d22", win: "#f6e2aa", ground: "#0a1519" },
};
const MOOD_KEYS = Object.keys(MOODS) as Mood[];

type Props = {
  seed: string;
  mood?: Mood;
  /** taller towers vs low wide blocks */
  profile?: "tower" | "low" | "mixed";
  className?: string;
  title?: string;
};

export default function PosterArt({ seed, mood, profile = "mixed", className, title }: Props) {
  const rand = seeded(seed);
  const moodKey = mood ?? MOOD_KEYS[Math.floor(rand() * MOOD_KEYS.length)];
  const m = MOODS[moodKey];
  const W = 1600;
  const H = 900;
  const horizon = Math.round(640 + rand() * 80);
  const id = `p${seed.replace(/[^a-z0-9]/gi, "")}${moodKey}${profile}`;
  const sunX = Math.round(200 + rand() * 1200);
  const sunY = Math.round(horizon - 140 - rand() * 220);

  const far: { x: number; w: number; h: number }[] = [];
  for (let x = -40; x < W; ) {
    const w = 60 + rand() * 120;
    far.push({ x: Math.round(x), w: Math.round(w), h: Math.round(60 + rand() * 180) });
    x += w + rand() * 20;
  }

  const near: { x: number; w: number; h: number }[] = [];
  const maxH = profile === "tower" ? 520 : profile === "low" ? 190 : 380;
  const minH = profile === "low" ? 70 : 120;
  for (let x = -20; x < W; ) {
    const w = (profile === "low" ? 160 : 90) + rand() * 170;
    const hero = rand() > 0.82;
    near.push({ x: Math.round(x), w: Math.round(w), h: Math.round(hero ? maxH * (0.85 + rand() * 0.25) : minH + rand() * (maxH - minH) * 0.6) });
    x += w + 8 + rand() * 50;
  }

  // Buildings as one path each layer; windows as pattern overlays (keeps the HTML small).
  const toPath = (list: { x: number; w: number; h: number }[]) =>
    list.map((b) => `M${b.x} ${horizon - b.h}h${b.w}v${b.h}h${-b.w}z`).join("");
  const lit = near
    .filter((b) => b.h > 90 && b.w > 50)
    .map((b) => ({ ...b, p: rand() > 0.5 ? "a" : "b", o: Math.round((0.45 + rand() * 0.5) * 100) / 100 }));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn("block h-full w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sky[0]} />
          <stop offset="0.55" stopColor={m.sky[1]} />
          <stop offset="1" stopColor={m.sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor={m.sun} stopOpacity="0.9" />
          <stop offset="0.25" stopColor={m.sun} stopOpacity="0.35" />
          <stop offset="1" stopColor={m.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="0.4" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <pattern id={`${id}a`} width="60" height="66" patternUnits="userSpaceOnUse">
          <path d="M0 0h9v11H0zM20 0h9v11h-9zM20 22h9v11h-9zM40 22h9v11h-9zM0 44h9v11H0zM40 44h9v11h-9z" fill={m.win} />
        </pattern>
        <pattern id={`${id}b`} width="60" height="66" patternUnits="userSpaceOnUse">
          <path d="M40 0h9v11h-9zM0 22h9v11H0zM20 22h9v11h-9zM20 44h9v11h-9z" fill={m.win} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}s)`} />
      <circle cx={sunX} cy={sunY} r="420" fill={`url(#${id}g)`} />
      <path d={toPath(far)} fill={m.far} opacity="0.85" />
      <path d={toPath(near)} fill={m.near} />
      {lit.map((b, i) => (
        <rect key={i} x={b.x + 12} y={horizon - b.h + 18} width={b.w - 24} height={b.h - 30} fill={`url(#${id}${b.p})`} opacity={b.o} />
      ))}
      <rect y={horizon} width={W} height={H - horizon} fill={m.ground} />
      <rect y={horizon} width={W} height="2" fill={m.sun} opacity="0.25" />
      <rect width={W} height={H} fill={`url(#${id}v)`} />
    </svg>
  );
}

export const profileFor = (cats: string[]): Props["profile"] =>
  cats.includes("Residential") || cats.includes("Hospitality") ? "tower" : cats.includes("Educational") ? "low" : "mixed";
