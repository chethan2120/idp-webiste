"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Every route fades and un-blurs in. Props are cleared after, so fixed children (film modal) behave. */
export default function Template({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      root.current,
      { opacity: 0, filter: "blur(12px)", y: 16 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.9, ease: "power3.out", clearProps: "all" },
    );
  });
  return <div ref={root}>{children}</div>;
}
