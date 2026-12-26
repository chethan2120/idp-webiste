"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import Atmosphere from "@/components/shared/Atmosphere";
import SwashTitle from "@/components/shared/SwashTitle";
import { CATEGORIES, PROJECTS } from "@/config/projects";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

// Posters float in a loose cloud around the title, then rush past the camera on scroll.
// Spread on an ellipse that keeps clear of the centred title. x/y are pre-scaled
// for perspective (1000px) so each poster lands on the ellipse at its depth.
const CLOUD = PROJECTS.slice(0, 12).map((p, i) => {
  const a = (i / 12) * Math.PI * 2 + 0.3;
  const ring = 1 + (i % 3) * 0.1;
  const z = -150 - (i % 4) * 260;
  const k = (1000 - z) / 1000;
  return { p, x: Math.cos(a) * 40 * ring * k, y: Math.sin(a) * 36 * ring * k, z, r: ((i % 5) - 2) * 3 };
});

export default function ProjectsHero() {
  const root = useRef<HTMLElement>(null);
  const countries = new Set(PROJECTS.map((p) => p.location.split(", ").pop())).size;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-cloud] > img");
        // Arrive from depth, then idle float
        gsap.fromTo(cards, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.8, ease: "expo.out", stagger: 0.05, delay: 0.2 });
        cards.forEach((c, i) =>
          gsap.to(c, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 1.5 : -1.5, duration: 4 + (i % 3), ease: "sine.inOut", yoyo: true, repeat: -1 }),
        );

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
        });
        tl.to("[data-ptitle]", { opacity: 0, filter: "blur(16px)", scale: 0.92, duration: 0.5 }, 0.05)
          .to("[data-pcue]", { opacity: 0, duration: 0.15 }, 0)
          .to("[data-cloud-z]", { z: 1100, scale: 0.8, duration: 1 }, 0)
          .to("[data-pveil]", { opacity: 1, duration: 0.3, ease: "power2.in" }, 0.55);

        // Mouse parallax
        const qx = gsap.quickTo("[data-cloud-z]", "x", { duration: 1.4, ease: "power3.out" });
        const qy = gsap.quickTo("[data-cloud-z]", "y", { duration: 1.4, ease: "power3.out" });
        const tx = gsap.quickTo("[data-ptitle]", "x", { duration: 1.4, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const mx = e.clientX / innerWidth - 0.5;
          const my = e.clientY / innerHeight - 0.5;
          qx(-mx * 60);
          qy(-my * 40);
          tx(mx * 10);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hud="light" data-hud-theme="light" className="relative h-[170svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Atmosphere />

        <div className="absolute inset-0 z-0 [perspective:1000px]" aria-hidden>
          <div data-cloud-z className="absolute inset-0 [transform-style:preserve-3d]">
            {CLOUD.map(({ p, x, y, z, r }, i) => (
              <div
                key={p.slug}
                data-cloud
                className={i % 2 ? "absolute top-1/2 left-1/2 max-sm:hidden" : "absolute top-1/2 left-1/2"}
                style={{ transform: `translate(-50%,-50%) translate3d(${x}vw, ${y}vh, ${z}px) rotate(${r}deg)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.poster}
                  alt=""
                  className="aspect-video w-[min(30vw,340px)] rounded-2xl max-sm:w-[38vw] max-sm:rounded-lg object-cover shadow-[0_30px_70px_-20px_rgba(20,50,30,0.45)]"
                />
              </div>
            ))}
          </div>
        </div>

        <div data-ptitle className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[70vh] w-[90vw] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.55)_55%,transparent)]"
            aria-hidden
          />
          <SwashTitle as="h1" main="Projects in motion" small="real developments, real films" className="relative" />
          <p data-blur className="relative mt-6 max-w-lg text-[1.05rem] leading-relaxed text-[#3e5a52]">
            Residential towers, resorts, schools and business parks across the Gulf, Africa and the UK, each told as a film.
          </p>
          <ul data-blur className="glass relative mt-8 flex max-w-full items-center gap-3 rounded-full px-4 py-3 text-sm sm:gap-5 sm:px-6">
            {[
              [PROJECTS.length, "films"],
              [CATEGORIES.length, "categories"],
              [countries, "countries"],
            ].map(([n, l], i) => (
              <li key={l} className="flex items-baseline gap-1.5">
                {i > 0 && <span className="mr-1.5 h-4 w-px self-center bg-current opacity-20 sm:mr-3" aria-hidden />}
                <span className="serif text-2xl leading-none" style={{ fontStyle: "normal" }}>
                  {n}
                </span>
                <span className="hud-mono opacity-70">{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div data-pcue className="absolute bottom-36 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[#3d6a66]" aria-hidden>
          <span className="hud-mono">Scroll</span>
          <ChevronDown className="size-4 animate-bounce" />
        </div>

        <div data-pveil className="pointer-events-none absolute inset-0 bg-ink opacity-0" aria-hidden />
      </div>
    </section>
  );
}
