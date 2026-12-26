"use client";

import { useRef } from "react";
import PosterArt from "@/components/shared/PosterArt";
import ArchFilm from "@/components/shared/ArchFilm";
import Bracket from "@/components/ui/Label";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { MEDIA } from "@/config/site";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Pinned, scroll-scrubbed wipe from still render to finished film. Range input works everywhere. */
export default function BeforeAfter() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  const setWipe = (v: number) => {
    stage.current?.style.setProperty("--wipe", `${v}%`);
    if (range.current) range.current.value = String(Math.round(v));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const state = { v: 8 };
        setWipe(8);
        gsap.to(state, {
          v: 100,
          ease: "none",
          onUpdate: () => setWipe(state.v),
          scrollTrigger: { trigger: "[data-ba-pin]", start: "center center", end: "+=120%", scrub: 0.6, pin: true, anticipatePin: 1 },
        });
        gsap.fromTo("[data-film-layer] [data-ba-media]", { scale: 1.14 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-ba-pin]", start: "center center", end: "+=120%", scrub: 0.6 },
        });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const state = { v: 0 };
        gsap.to(state, {
          v: 100,
          ease: "none",
          onUpdate: () => setWipe(state.v),
          scrollTrigger: { trigger: stage.current, start: "top 75%", end: "bottom 35%", scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="on-ivory section-y relative scroll-mt-20 overflow-hidden bg-ivory text-ink">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading eyebrow="One image. Fifteen seconds." upper="From still render." serif="To moving film." />
          <div className="max-w-md lg:justify-self-end" data-reveal>
            <p className="t-lead text-mute-l">
              We start from the renders you already have and turn them into video: camera movement, light, music and the
              edit. The architecture stays as designed.
            </p>
            <ButtonLink href="/projects/" variant="dark" className="mt-7">
              See finished films
            </ButtonLink>
          </div>
        </div>

        <div data-ba-pin className="mt-12 md:mt-16">
          <div
            ref={stage}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] bg-ink sm:aspect-video"
            style={{ ["--wipe" as string]: "50%" }}
          >
            {/* Before: flat render */}
            <div className="absolute inset-0">
              {MEDIA.beforeAfterRender ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={MEDIA.beforeAfterRender} alt="Still render of Azaiba Mixed-Use, Muscat" loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <ArchFilm
                  still
                  start={14}
                  shots={[{ kind: "villa", grade: "clay", seed: "before-after" }]}
                  label="Generated still render of a villa, white massing model"
                  fallback={<PosterArt seed="before-after-tower" mood="stone" profile="tower" />}
                />
              )}
            </div>
            {/* After: graded film frame */}
            <div
              data-film-layer
              className="grain absolute inset-0"
              style={{ clipPath: "inset(0 calc(100% - var(--wipe)) 0 0)" }}
            >
              {MEDIA.beforeAfterFilm ? (
                <div data-ba-media className="absolute inset-0">
                  <video
                    src={MEDIA.beforeAfterFilm}
                    poster={MEDIA.beforeAfterRender}
                    aria-label="Azaiba Mixed-Use, Muscat, as a finished film"
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>
              ) : (
                <div data-ba-media className="absolute inset-0">
                  <ArchFilm
                    start={14}
                    speed={0.5}
                    shots={[{ kind: "villa", grade: "dusk", seed: "before-after" }]}
                    label="The same villa as a graded, moving film"
                    fallback={<PosterArt seed="before-after-tower" mood="dusk" profile="tower" />}
                  />
                </div>
              )}
              <div className="absolute inset-x-0 top-0 h-[7%] bg-black" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-[7%] bg-black" aria-hidden />
            </div>
            {/* Divider */}
            <div className="pointer-events-none absolute inset-y-0 w-px bg-lime" style={{ left: "var(--wipe)" }} aria-hidden>
              <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-lime-ink">
                ⇆
              </span>
            </div>

            <div className="absolute top-4 left-4 text-ivory md:top-6 md:left-6">
              <Bracket className="rounded-full bg-ink/60 px-3 py-1.5 backdrop-blur">Finished film</Bracket>
            </div>
            <div className="absolute top-4 right-4 text-ink md:top-6 md:right-6">
              <Bracket className="rounded-full bg-ivory/80 px-3 py-1.5 backdrop-blur">Original render</Bracket>
            </div>
            <p className="t-label absolute bottom-4 left-4 text-ivory/70 md:bottom-6 md:left-6">Azaiba Mixed-Use · Muscat</p>

            <label className="sr-only" htmlFor="ba-range">
              Compare original render and finished film
            </label>
            <input
              ref={range}
              id="ba-range"
              type="range"
              min={0}
              max={100}
              defaultValue={50}
              onInput={(e) => setWipe(Number((e.target as HTMLInputElement).value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-4 text-sm text-mute-l">Drag or scroll to compare the render with the finished film.</p>
        </div>
      </div>
    </section>
  );
}
