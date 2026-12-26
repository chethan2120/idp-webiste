"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import PosterArt, { profileFor } from "@/components/shared/PosterArt";
import { ButtonLink } from "@/components/ui/Button";
import { FEATURED, yearOf } from "@/config/projects";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Numbered list with a cursor-following preview on fine pointers. */
export default function SelectedProjects() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.finePointer} and ${MQ.motion}`, () => {
        const xTo = gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" });
        const move = (e: PointerEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-y bg-ink pt-0" aria-labelledby="recent-title">
      <div className="container-x border-t border-ivory/10 pt-[var(--section-y)]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between" id="recent-title">
          <SectionHeading eyebrow="Selected projects" upper="Recent work." serif="Across the UAE, Oman, KSA and beyond." />
          <ButtonLink href="/projects/" variant="ghost" className="w-fit shrink-0">
            See all projects
          </ButtonLink>
        </div>

        <ol className="mt-12 border-t border-ivory/12 md:mt-16" onMouseLeave={() => setHover(null)}>
          {FEATURED.map((p, i) => (
            <li key={p.slug} data-reveal>
              <Link
                href="/projects/"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 border-b border-ivory/12 py-6 transition-colors md:grid-cols-[4rem_1.6fr_1fr_6rem_auto] md:py-8"
              >
                <span className="t-mono text-sm text-mute-d">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.4rem,1rem+1.8vw,2.6rem)] font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 group-hover:text-lime">
                  {p.title}
                </span>
                <span className="col-start-2 row-start-2 text-sm text-mute-d md:col-start-auto md:row-start-auto md:text-base">
                  {p.location} · {yearOf(p)}
                </span>
                <span className="t-mono hidden text-sm text-mute-d md:block">{p.duration}</span>
                <span className="col-start-3 row-span-2 row-start-1 grid size-10 place-items-center rounded-full border border-ivory/20 transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-lime group-hover:text-lime-ink md:col-start-auto md:row-span-1 md:row-start-auto">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      {/* Cursor preview (decorative) */}
      <div
        ref={preview}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)_and_(pointer:fine)]:block motion-reduce:!hidden"
        aria-hidden
      >
        <div
          className="relative -mt-[7.5rem] -ml-[10rem] h-[15rem] w-[20rem] overflow-hidden rounded-[10px] transition-[opacity,transform] duration-500 ease-[var(--ease-out)]"
          style={{ opacity: hover === null ? 0 : 1, transform: `scale(${hover === null ? 0.85 : 1})` }}
        >
          {FEATURED.map((p, i) => (
            <div key={p.slug} className="grain absolute inset-0 transition-opacity duration-300" style={{ opacity: hover === i ? 1 : 0 }}>
              {p.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <PosterArt seed={p.slug} profile={profileFor(p.categories)} />
              )}
            </div>
          ))}
          <span className="t-label absolute bottom-3 left-3 rounded-full bg-lime px-3 py-1 text-lime-ink">View</span>
        </div>
      </div>
    </section>
  );
}
