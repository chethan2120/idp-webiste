import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/Button";
import { HOME_FAQ } from "@/config/content";
import { MSG } from "@/config/packages";

export default function Faq() {
  return (
    <section id="faq" className="on-ivory section-y scroll-mt-20 bg-ivory pt-0 text-ink">
      <div className="container-x grid gap-12 border-t border-ink/15 pt-[var(--section-y)] lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="FAQ" upper="Questions," serif="answered." />
          <p className="mt-6 max-w-xs text-mute-l" data-reveal>
            Something else on your mind? Ask us directly. We reply in English and Arabic.
          </p>
          <WhatsAppButton message={MSG.general} variant="dark" className="mt-8">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
        <div data-reveal>
          <Accordion items={HOME_FAQ} />
        </div>
      </div>
    </section>
  );
}
