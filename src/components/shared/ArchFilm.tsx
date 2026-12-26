"use client";

import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/arch-film";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/gsap";

type Props = {
  shots: Shot[];
  cycle?: number;
  speed?: number;
  start?: number;
  /** render a single frame (also forced by reduced motion) */
  still?: boolean;
  onShot?: (i: number) => void;
  /** shown until the first WebGL frame, and if WebGL is unavailable */
  fallback?: React.ReactNode;
  className?: string;
  label?: string;
};

/**
 * Generated architectural film (three.js, loaded on demand).
 * Stand-in for client footage: plays only while on screen, a still frame under reduced motion.
 */
export default function ArchFilm({ shots, cycle, speed, start, still, onShot, fallback, className, label }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const onShotRef = useRef(onShot);
  useEffect(() => {
    onShotRef.current = onShot;
  });
  const key = shots.map((s) => `${s.kind}.${s.grade}.${s.seed}`).join("|");

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/arch-film").then(({ mountArchFilm }) => {
      if (cancelled) return;
      cleanup = mountArchFilm(el, {
        shots,
        cycle,
        speed,
        start,
        still: still || prefersReducedMotion(),
        onShot: (i) => onShotRef.current?.(i),
        onReady: () => setReady(true),
      });
    });
    return () => {
      cancelled = true;
      cleanup?.();
      setReady(false);
    };
    // shots are compared by value through `key`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, cycle, speed, start, still]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} role={label ? "img" : undefined} aria-label={label}>
      {fallback && (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready && "opacity-0")} aria-hidden>
          {fallback}
        </div>
      )}
      <div ref={host} data-film className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} />
    </div>
  );
}
