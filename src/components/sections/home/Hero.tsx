"use client";

import { useEffect, useRef, useState } from "react";
import Bracket from "@/components/ui/Label";
import { ButtonLink } from "@/components/ui/Button";
import { REEL, formatAED } from "@/config/packages";
import { MEDIA } from "@/config/site";
import { projectBySlug } from "@/config/projects";
import { gsap, useGSAP, EASE, MQ, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

// Real project films cut into a reel until a dedicated showreel arrives (MEDIA.heroReel).
// Picked for clean exterior shots without the burned-in watermark; start = seconds into each film.
const SHOWREEL = [
  { slug: "najd-tower", start: 6 },
  { slug: "villa-4bhk-dubai-hills", start: 1 },
  { slug: "fujairah-residential-tower", start: 13 },
  { slug: "uk-villa", start: 3 },
].map((r) => ({ ...projectBySlug(r.slug), start: r.start }));
const CUT_MS = 7000;

/** Stacked muted films; only the current one plays, and only while on screen. */
function ProjectReel({ onShot }: { onShot: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = box.current!;
    let inView = true;
    const sync = () => setLive(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    onShot(idx);
    box.current!.querySelectorAll("video").forEach((v, i) => {
      if (i === idx && live) v.play().catch(() => {});
      else v.pause();
    });
    if (!live) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % SHOWREEL.length), CUT_MS);
    return () => clearTimeout(t);
  }, [idx, live, onShot]);

  return (
    <div ref={box} className="absolute inset-0">
      {SHOWREEL.map((p, i) => (
        <video
          key={p.slug}
          src={`${p.video}#t=${p.start}`}
          poster={p.poster}
          muted
          loop
          playsInline
          preload={i === idx || i === (idx + 1) % SHOWREEL.length ? "auto" : "none"}
          aria-hidden
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out",
            i === idx ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Frame -> full bleed
        gsap.fromTo(
          "[data-hero-frame]",
          { clipPath: "inset(18% 12% 18% 12% round 14px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: EASE.expo, delay: 0.15 },
        );
        gsap.fromTo("[data-hero-media]", { scale: 1.25 }, { scale: 1, duration: 2.2, ease: EASE.expo, delay: 0.15 });
        gsap.from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1, ease: EASE.out, stagger: 0.08, delay: 0.9 });

        // Parallax out on scroll
        gsap.to("[data-hero-media]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const current = SHOWREEL[idx];

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Media */}
      <div data-hero-frame className="absolute inset-0">
        <div data-hero-media className="grain absolute inset-0">
          {MEDIA.heroReel ? (
            <video className="h-full w-full object-cover" src={MEDIA.heroReel} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            <ProjectReel onShot={setIdx} />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" aria-hidden />
      </div>

      {/* Top meta */}
      <div className="container-x relative mt-[calc(var(--header-h)+1.5rem)] flex items-center justify-between text-ivory/70" data-hero-fade>
        <Bracket>Showreel · 2026</Bracket>
        <Bracket className="hidden sm:inline-flex">Direction · Production · Post</Bracket>
      </div>

      {/* Copy */}
      <div className="container-x relative mt-auto pt-16 pb-10 md:pb-14">
        <p className="t-label mb-6 flex items-center gap-3 text-ivory/80" data-hero-fade>
          <span className="inline-block size-1.5 rounded-full bg-lime" aria-hidden />
          Property films · UAE &amp; GCC
        </p>
        <h1 id="hero-title" className="t-display max-w-[14ch] uppercase" data-split="now" data-delay="0.55">
          Your property. <span className="serif block normal-case">Made cinematic.</span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-xl" data-hero-fade>
            <p className="t-lead text-ivory/85">
              We turn your architectural renders and property photos into cinematic property videos, ready in 24–48 hours.
              No film crew, no site shoot.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#preview" size="lg">
                Create my property video
              </ButtonLink>
              <ButtonLink href="/projects/" variant="ghost" size="lg" icon="none">
                See our work
              </ButtonLink>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-end" data-hero-fade>
            {["24–48h delivery", `From ${formatAED(REEL.price)}`, "Architect-led"].map((c) => (
              <li key={c} className="rounded-full border border-ivory/20 bg-ink/40 px-4 py-2 text-sm text-ivory/90 backdrop-blur-sm">
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-ivory/15 pt-5 text-xs text-ivory/65 md:mt-14" data-hero-fade>
          {!MEDIA.heroReel && current && (
            <span className="hidden truncate sm:block" aria-live="off">
              {current.title} · {current.location}
            </span>
          )}
          <span className="t-label ml-auto flex items-center gap-2">
            Scroll
            <span className="relative block h-6 w-px overflow-hidden bg-ivory/25" aria-hidden>
              <span className="absolute inset-x-0 top-0 h-2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-lime" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
