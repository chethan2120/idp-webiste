"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { getLenis, setLenis, scrollToId } from "@/lib/lenis";

/** Lenis smooth scroll synced to GSAP, plus "every route starts at top" (hash targets respected). */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Route change: top of page, or the hash section if one was asked for.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const lenis = getLenis();
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    if (!hash) return;

    // Wait for the new page's pins/spacers to exist, then measure and jump.
    let raf = 0;
    const timers: number[] = [];
    const jump = () => {
      getLenis()?.resize();
      ScrollTrigger.refresh();
      scrollToId(hash, true);
    };
    raf = requestAnimationFrame(() => requestAnimationFrame(jump));
    timers.push(window.setTimeout(jump, 350)); // after late layout (fonts, split text)
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  // Fonts change line heights -> recalc pins once they land.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}
