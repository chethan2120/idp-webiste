"use client";

import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/Button";
import { STEPS } from "@/config/content";
import { MSG } from "@/config/packages";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Desktop: pinned horizontal track. Mobile / reduced motion: plain vertical list. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.from(step.querySelectorAll("[data-step-in]"), {
            yPercent: 40,
            opacity: 0,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: step, containerAnimation: tween, start: "left 75%", toggleActions: "play none none reverse" },
          });
        });
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative scroll-mt-0 overflow-hidden bg-ink lg:motion-safe:h-[100svh]">
      <div ref={track} className="flex flex-col lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:items-stretch">
        <div className="container-x section-y flex flex-col justify-center lg:motion-safe:w-[46vw] lg:motion-safe:max-w-none lg:motion-safe:pr-12 lg:motion-safe:pl-[var(--gutter)]">
          <SectionHeading eyebrow="How it works" upper="Three steps." serif="Nothing new to learn." />
          <p className="t-lead mt-8 max-w-md text-mute-d" data-reveal>
            From photos to video without a shoot. You send images, we handle direction, edit and sound.
          </p>
        </div>

        {STEPS.map((s) => (
          <article
            key={s.n}
            data-step
            className="container-x flex flex-col justify-center border-t border-ivory/10 py-12 lg:motion-safe:w-[38vw] lg:motion-safe:max-w-none lg:motion-safe:border-t-0 lg:motion-safe:border-l lg:motion-safe:px-14 lg:motion-safe:py-0"
          >
            <span
              data-step-in
              className="block font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(241,240,233,0.35)] text-[clamp(6rem,4rem+9vw,14rem)]"
              aria-hidden
            >
              {s.n}
            </span>
            <h3 data-step-in className="t-h3 mt-6 lg:motion-safe:mt-10">
              <span className="sr-only">Step {s.n}: </span>
              {s.title}
            </h3>
            <p data-step-in className="mt-4 max-w-sm text-mute-d">
              {s.text}
            </p>
          </article>
        ))}

        <div className="container-x flex flex-col justify-center gap-6 border-t border-ivory/10 py-14 lg:motion-safe:w-[34vw] lg:motion-safe:max-w-none lg:motion-safe:border-t-0 lg:motion-safe:border-l lg:motion-safe:px-14 lg:motion-safe:py-0">
          <p className="t-label text-lime">One revision included with every reel.</p>
          <p className="t-h3 serif max-w-xs text-[clamp(1.8rem,1.2rem+1.6vw,2.8rem)] leading-tight">
            Your images in. A finished film out in 24–48 hours.
          </p>
          <WhatsAppButton message={MSG.general} size="lg" className="w-fit">
            Start my project
          </WhatsAppButton>
        </div>
      </div>

      <div className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-ivory/15 lg:motion-safe:block" aria-hidden>
        <div data-progress className="h-full origin-left scale-x-0 bg-lime" />
      </div>
    </section>
  );
}
