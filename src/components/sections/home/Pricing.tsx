import { Check, Clock, RotateCcw } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Bracket from "@/components/ui/Label";
import CountUp from "@/components/shared/CountUp";
import { WhatsAppButton } from "@/components/ui/Button";
import { BUNDLES, BUNDLE_VALIDITY_DAYS, PRICE_NOTE, REEL, REEL_PLUS, formatAED, type Pack } from "@/config/packages";
import { cn } from "@/lib/cn";

function PriceCard({ pack, dark }: { pack: Pack; dark?: boolean }) {
  return (
    <article
      data-reveal
      className={cn(
        "relative flex min-w-0 flex-col rounded-[14px] p-6 sm:p-7 md:p-10",
        dark ? "bg-ink text-ivory" : "border border-ink/15 bg-white text-ink",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <Bracket className={dark ? "text-ivory/70" : "text-mute-l"}>
          {pack.code}
          {pack.tag !== pack.badge && ` · ${pack.tag}`}
        </Bracket>
        {pack.badge && <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-lime-ink">{pack.badge}</span>}
      </div>
      <h3 className="t-h3 mt-8">{pack.name}</h3>
      <p className={cn("mt-2", dark ? "text-mute-d" : "text-mute-l")}>{pack.summary}</p>

      <p className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-sm font-medium">AED</span>
        {pack.regularPrice && <span className="sr-only">Launch offer price</span>}
        <CountUp value={pack.price} className="text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums" />
        <span className={cn("text-sm", dark ? "text-mute-d" : "text-mute-l")}>/ project</span>
        {pack.regularPrice && (
          <s className={cn("ml-2 text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] font-medium tabular-nums decoration-2", dark ? "text-mute-d" : "text-mute-l")}>
            <span className="sr-only">Regular price </span>
            {formatAED(pack.regularPrice)}
          </s>
        )}
      </p>

      <ul className={cn("mt-8 flex flex-col gap-3 border-t pt-8", dark ? "border-ivory/12" : "border-ink/10")}>
        {pack.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-lime" : "text-ink")} aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className={cn("mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm", dark ? "text-ivory/80" : "text-mute-l")}>
        <span className="inline-flex items-center gap-2">
          <Clock className="size-4" aria-hidden /> {pack.delivery}
        </span>
        <span className="inline-flex items-center gap-2">
          <RotateCcw className="size-4" aria-hidden /> {pack.revisions}
        </span>
      </div>

      <WhatsAppButton message={pack.waMessage} variant={dark ? "lime" : "dark"} size="lg" className="mt-10 h-auto min-h-14 w-full px-5 py-3 text-center whitespace-normal">
        {pack.cta}
      </WhatsAppButton>
    </article>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="on-ivory section-y scroll-mt-20 bg-ivory pt-0 text-ink">
      <div className="container-x border-t border-ink/15 pt-[var(--section-y)]">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading eyebrow="Real estate video packages" upper="Clear prices." serif="One project or many." />
          <p className="max-w-md text-mute-l lg:justify-self-end" data-reveal>
            Order one film, or buy a bundle and use it across your projects within {BUNDLE_VALIDITY_DAYS} days. Paid once, no
            subscription.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
          <PriceCard pack={REEL} />
          <PriceCard pack={REEL_PLUS} dark />
        </div>

        <div className="mt-5 overflow-hidden rounded-[14px] border border-ink/15" data-reveal>
          <div className="flex items-center justify-between gap-4 border-b border-ink/15 bg-ivory-2 px-6 py-4 md:px-8">
            <h3 className="font-medium">Bundles · paid once, not a subscription</h3>
            <span className="hidden text-sm text-mute-l sm:block">Use within {BUNDLE_VALIDITY_DAYS} days</span>
          </div>
          <ul>
            {BUNDLES.map((b) => (
              <li
                key={b.id}
                className="grid items-center gap-4 border-b border-ink/10 px-6 py-6 last:border-b-0 md:grid-cols-[1.3fr_1fr_1fr_auto] md:px-8"
              >
                <p className="text-lg font-medium">{b.name}</p>
                <p>
                  <span className="text-2xl font-semibold tracking-tight">{formatAED(b.price)}</span>
                  <span className="block text-sm text-mute-l">{formatAED(b.each)} per reel</span>
                </p>
                <p className="w-fit rounded-full bg-lime/60 px-3 py-1 text-sm font-medium text-lime-ink">Save {formatAED(b.save)}</p>
                <WhatsAppButton message={b.waMessage} variant="ghost-dark" className="w-full md:w-auto">
                  {b.cta}
                </WhatsAppButton>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-sm text-mute-l">{PRICE_NOTE}</p>
      </div>
    </section>
  );
}
