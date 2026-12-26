import Atmosphere from "@/components/shared/Atmosphere";
import SwashTitle from "@/components/shared/SwashTitle";
import { ButtonLink, WhatsAppButton } from "@/components/ui/Button";
import { MSG } from "@/config/packages";

export default function CtaBand() {
  return (
    <section data-hud="light" data-hud-theme="light" className="relative overflow-hidden text-ink">
      <Atmosphere />
      <div className="container-x section-y relative flex min-h-[70svh] flex-col items-center justify-center text-center">
        <SwashTitle main="Let's make the film" small="have renders ready?" smallPos="above" size="lg" />
        <div className="mt-10 flex flex-wrap justify-center gap-3" data-blur>
          <WhatsAppButton message={MSG.general} variant="dark" size="lg" className="shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
            Start on WhatsApp
          </WhatsAppButton>
          <ButtonLink href="/contact/" variant="ghost-dark" size="lg" className="glass !text-ink">
            Send an enquiry
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
