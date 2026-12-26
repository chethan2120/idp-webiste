"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Moves its child slightly against the scroll. Off for reduced motion. */
export default function Parallax({ children, className, amount = 12 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const box = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-px]",
          { yPercent: -amount / 2, scale: 1.15 },
          { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: box },
  );
  return (
    <div ref={box} className={cn("relative overflow-hidden", className)}>
      <div data-px className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
