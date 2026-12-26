import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import PreviewForm from "@/components/shared/PreviewForm";
import { FREE_PREVIEW, REEL, formatAED } from "@/config/packages";

export default function FreePreview() {
  return (
    <section id="preview" className="section-y relative scroll-mt-20 overflow-hidden bg-ink">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-lime/10 blur-[120px]" aria-hidden />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Try it first · One per company" upper="See your project move." serif="Free." />
          <p className="t-lead mt-8 max-w-md text-ivory/80" data-reveal>
            Send us one render or photo. Within {FREE_PREVIEW.hours} hours you get a {FREE_PREVIEW.seconds}-second preview of
            your project as a film. Like it? Order the full reel from {formatAED(REEL.price)}.
          </p>
          <ul className="mt-10 flex flex-col gap-4">
            {FREE_PREVIEW.bullets.map((b) => (
              <li key={b} className="flex items-start gap-4 border-t border-ivory/10 pt-4" data-reveal>
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime text-lime-ink">
                  <Check className="size-3.5" aria-hidden />
                </span>
                <span className="text-ivory/90">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[14px] border border-ivory/12 border-t-lime border-t-2 bg-ink-2 p-6 sm:p-8 md:p-10" data-reveal data-hide-fab>
          <h3 className="t-h3 mb-2">Request your free preview</h3>
          <p className="mb-8 text-sm text-mute-d">Takes a minute. We reply in English and Arabic.</p>
          <PreviewForm />
        </div>
      </div>
    </section>
  );
}
