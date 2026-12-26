"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/** Muted background film that only plays while on screen (poster for reduced motion). */
export default function BgFilm({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = v.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={v} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden className={className} />;
}
