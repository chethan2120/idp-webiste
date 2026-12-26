import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SmartLink from "@/components/shared/SmartLink";
import SectionHeading from "@/components/ui/SectionHeading";
import Bracket from "@/components/ui/Label";
import { REEL, BUNDLES, BUNDLE_VALIDITY_DAYS, LAUNCH, formatAED } from "@/config/packages";

// Images are IDP's own work, copied from the client's current site.
const PILLARS: { n: string; name: string; text: string; from: number; href: string; image: string }[] = [
  { n: "01", name: "Property Films", text: "Short, cinematic reels for Instagram, TikTok, portals and sales screens.", from: REEL.price, href: "/#pricing", image: "/media/projects/najd-tower.jpg" },
  { n: "02", name: "Reel Bundles", text: `5 or 10 property reels, paid once and used across your projects within ${BUNDLE_VALIDITY_DAYS} days.`, from: BUNDLES[0].price, href: "/#pricing", image: "/media/categories/commercial.jpg" },
  { n: "03", name: "Launch Campaigns", text: "Hero film, social cutdowns and campaign stills for a full project launch.", from: LAUNCH.price, href: "/#campaigns", image: "/media/categories/marketing.jpg" },
];

const WIDER = ["Brand identity", "Positioning", "Brochures & presentations", "Exhibition material", "AI imagery", "Motion branding", "Social assets", "Digital experiences"];

export default function WhatWeMake() {
  return (
    <section className="on-ivory section-y bg-ivory pt-0 text-ink" aria-labelledby="make-title">
      <div className="container-x border-t border-ink/15 pt-[var(--section-y)]">
        <div id="make-title">
          <SectionHeading eyebrow="What we make" upper="One studio." serif="Everything your launch needs." />
        </div>

        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.n} data-reveal>
              <SmartLink href={p.href} className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-ink">
                  <div className="grain absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-105">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <Bracket className="absolute top-4 left-4 text-ivory/85">{p.n}</Bracket>
                  <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-ivory text-ink transition-[transform,background-color] duration-500 group-hover:rotate-45 group-hover:bg-lime">
                    <ArrowUpRight className="size-5" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="t-h3">{p.name}</h3>
                    <span className="shrink-0 text-sm text-mute-l">From {formatAED(p.from)}</span>
                  </div>
                  <p className="text-mute-l">{p.text}</p>
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col gap-6 border-t border-ink/15 pt-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <ul className="flex flex-wrap gap-2" aria-label="Wider studio services">
            {WIDER.map((w) => (
              <li key={w} className="rounded-full border border-ink/15 px-3.5 py-1.5 text-sm text-mute-l">
                {w}
              </li>
            ))}
          </ul>
          <Link href="/contact/" className="group inline-flex shrink-0 items-center gap-2 font-medium underline-offset-4 hover:underline">
            Need branding, brochures or exhibition content? Talk to the studio
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
