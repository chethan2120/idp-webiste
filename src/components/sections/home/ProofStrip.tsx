import Marquee from "@/components/shared/Marquee";
import { PROOF } from "@/config/content";

export default function ProofStrip() {
  return (
    <section aria-label="Why studios choose us" className="border-y border-ivory/10 bg-ink py-7 md:py-9">
      <h2 className="sr-only">Why choose IDP AI Creative Studio</h2>
      <Marquee items={PROOF} className="text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] font-medium tracking-tight text-ivory/90" />
    </section>
  );
}
