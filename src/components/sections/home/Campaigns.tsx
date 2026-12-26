import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Bracket from "@/components/ui/Label";
import Parallax from "@/components/shared/Parallax";
import { WhatsAppButton } from "@/components/ui/Button";
import { LAUNCH, MSG, SIGNATURE, formatAED, type Pack } from "@/config/packages";
import { cn } from "@/lib/cn";

// Facts from Packs 05–06 only (docs/02): Launch on the left of each range, Signature on the right.
const CAMPAIGN_PARTS = [
  { name: "Hero film", text: "The launch film for your sales gallery, website and social.", range: "90 sec – 2 min" },
  { name: "Social cutdowns", text: "Short edits for social and ads, in widescreen, vertical and square.", range: "6 – 10 cutdowns" },
  { name: "Campaign stills", text: "Photoreal images for portals, brochures and print.", range: "10 – 20 stills" },
];

function CampaignCard({ pack, highlight }: { pack: Pack; highlight?: boolean }) {
  return (
    <article
      data-reveal
      className={cn(
        "flex flex-col rounded-[14px] border p-7 md:p-9",
        highlight ? "border-lime/60 bg-ink-2" : "border-ivory/12 bg-ink",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Bracket className="text-ivory/60">{pack.code}</Bracket>
        {pack.badge && <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-lime-ink">{pack.badge}</span>}
      </div>
      <h3 className="t-h3 mt-6">{pack.name}</h3>
      <p className="mt-2 text-mute-d">{pack.summary}</p>
      <p className="mt-6 text-4xl font-semibold tracking-[-0.03em]">{formatAED(pack.price)}</p>
      <ul className="mt-6 flex flex-col gap-2.5 border-t border-ivory/10 pt-6 text-ivory/85">
        {pack.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-mute-d">
        {pack.delivery} · {pack.revisions}
      </p>
      <div className="mt-auto pt-8">
        <WhatsAppButton message={pack.waMessage} variant={highlight ? "lime" : "ghost"} className="w-full" size="lg">
          {pack.cta}
        </WhatsAppButton>
      </div>
    </article>
  );
}

export default function Campaigns() {
  return (
    <section id="campaigns" className="section-y scroll-mt-20 bg-ink">
      <div className="container-x">
        <SectionHeading eyebrow="Off-plan launch films & visuals" upper="Beyond the reel." serif="Full launch campaigns." />

        {/* What every campaign includes (replaces the removed Packs 03–04) */}
        <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-[1fr_1.1fr]">
          <Parallax className="grain min-h-[20rem] rounded-[14px] bg-ink-2 lg:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/categories/mixed-use-development.jpg"
              alt="Render of a mixed-use development with a central pool"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </Parallax>
          <div className="flex flex-col gap-5">
            <div data-reveal>
              <Bracket className="text-ivory/60">Packs 05–06 · Launch campaigns</Bracket>
              <p className="mt-4 max-w-lg text-mute-d">
                For off-plan launches that need more than a reel. One brief gives you the hero film, social cutdowns and
                campaign stills, made from your renders and checked by our architects.
              </p>
            </div>
            {CAMPAIGN_PARTS.map((part) => (
              <div
                key={part.name}
                data-reveal
                className="grid gap-5 rounded-[14px] border border-ivory/12 p-6 sm:grid-cols-[1fr_auto] sm:items-center md:p-7"
              >
                <div>
                  <h3 className="text-xl font-medium">{part.name}</h3>
                  <p className="mt-2 text-sm text-mute-d">{part.text}</p>
                </div>
                <span className="text-sm whitespace-nowrap text-ivory/70">{part.range}</span>
              </div>
            ))}
            <div data-reveal>
              <WhatsAppButton message={MSG.offPlan} variant="ghost" icon="arrow">
                Talk through your launch
              </WhatsAppButton>
            </div>
          </div>
        </div>

        {/* Campaigns */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <CampaignCard pack={LAUNCH} highlight />
          <CampaignCard pack={SIGNATURE} />
        </div>

        {/* Custom */}
        <div
          data-reveal
          className="mt-5 flex flex-col gap-6 rounded-[14px] border border-dashed border-ivory/25 p-7 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div>
            <h3 className="t-h3">Bigger brief?</h3>
            <p className="mt-2 max-w-xl text-mute-d">
              Masterplan fly-throughs, longer launch films, multilingual voice-over and monthly content. Priced per brief.
            </p>
          </div>
          <WhatsAppButton message={MSG.custom} variant="light" size="lg" icon="arrow" className="shrink-0">
            Request a custom proposal
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
