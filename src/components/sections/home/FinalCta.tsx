"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/Button";
import { MSG } from "@/config/packages";
import { waLink } from "@/lib/whatsapp";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-cta-big]",
          { scale: 0.86, opacity: 0.4 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink" aria-labelledby="cta-title">
      <div className="container-x section-y text-center">
        <p className="t-label mb-8 text-mute-d" data-reveal>
          Ready when you are
        </p>
        <h2 id="cta-title" data-cta-big className="t-display mx-auto max-w-[16ch] origin-center uppercase">
          Give your next project <span className="serif block">a film it deserves.</span>
        </h2>
        <p className="t-lead mx-auto mt-8 max-w-md text-ivory/80" data-reveal>
          Send your images today. We reply in English and Arabic.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
          <WhatsAppButton message={MSG.general} size="lg" icon="arrow">
            Start my project
          </WhatsAppButton>
          <WhatsAppButton message={MSG.floating} variant="whatsapp" size="lg">
            Chat on WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      <a
        href={waLink(MSG.offPlan)}
        target="_blank"
        rel="noopener noreferrer"
        className="group block bg-lime text-lime-ink"
      >
        <div className="container-x flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between md:py-7">
          <p className="text-lg font-medium">
            Launching off-plan? <span className="font-normal">Show buyers the finished project before it&apos;s built.</span>
          </p>
          <span className="inline-flex items-center gap-2 font-semibold">
            Discuss my launch
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </a>
    </section>
  );
}
