"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP, EASE, DUR, STAGGER, MQ } from "@/lib/gsap";

/**
 * One place for the site-wide entrance patterns:
 *  [data-split]  -> heading line reveal (SplitText mask + yPercent)
 *  [data-reveal] -> fade/rise, batched
 * Re-runs on every route; everything reverts on cleanup.
 */
export default function MotionRoot() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const splits: SplitText[] = [];

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const delay = Number(el.dataset.delay ?? 0);
          const immediate = el.dataset.split === "now";
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 140,
                duration: DUR.slow,
                ease: EASE.expo,
                stagger: 0.09,
                delay,
                scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
              });
            },
          });
          splits.push(split);
        });

        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: DUR.base, ease: EASE.out, stagger: STAGGER, overwrite: true },
            ),
        });

        ScrollTrigger.batch("[data-blur]", {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { opacity: 0, filter: "blur(14px)", y: 24 },
              { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.2, ease: EASE.out, stagger: 0.12, overwrite: true, delay: 0.15 },
            ),
        });

        return () => splits.forEach((s) => s.revert());
      });

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
