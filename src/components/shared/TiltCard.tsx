"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Link card that tilts toward the cursor with a moving glare. */
export default function TiltCard({ className, children, ...rest }: React.ComponentProps<"a">) {
  const card = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    gsap.to(card.current, { rotateY: (x - 0.5) * 14, rotateX: -(y - 0.5) * 12, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    card.current?.style.setProperty("--mx", `${x * 100}%`);
    card.current?.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => gsap.to(card.current, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "elastic.out(1, 0.6)", overwrite: "auto" });
  return (
    <a
      ref={card}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn("group relative block overflow-hidden [transform:perspective(900px)] will-change-transform", className)}
      {...rest}
    >
      <span className="glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
      {children}
    </a>
  );
}
