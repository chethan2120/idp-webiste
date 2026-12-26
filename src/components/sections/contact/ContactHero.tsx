import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Atmosphere from "@/components/shared/Atmosphere";
import SwashTitle from "@/components/shared/SwashTitle";
import TiltCard from "@/components/shared/TiltCard";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { EMAIL, PHONE, PHONE_DISPLAY } from "@/config/site";
import { MSG } from "@/config/packages";
import { waLink } from "@/lib/whatsapp";

const ORB =
  "repeating-linear-gradient(135deg, rgba(255,255,255,.16) 0 2px, transparent 2px 6px), radial-gradient(circle at 32% 28%, #c8ffd9 0%, #25d366 42%, #0d6e34 100%)";

export default function ContactHero() {
  const cards = [
    { label: "WhatsApp", line: "Chat with the studio", href: waLink(MSG.general), icon: <WhatsAppIcon className="size-6" />, primary: true, external: true },
    { label: "Call", line: PHONE_DISPLAY, href: `tel:${PHONE}`, icon: <Phone className="size-5" aria-hidden /> },
    { label: "Email", line: EMAIL, href: `mailto:${EMAIL}`, icon: <Mail className="size-5" aria-hidden /> },
  ];
  return (
    <section data-hud="light" data-hud-theme="light" className="relative flex min-h-svh flex-col justify-center overflow-hidden text-ink">
      <Atmosphere />
      <div className="container-x relative pt-28 pb-40 md:pt-32">
        <SwashTitle as="h1" main="Let's talk" small="about your project." />
        <p data-blur className="mx-auto mt-6 max-w-md text-center text-[1.05rem] leading-relaxed text-[#3e5a52]">
          The fastest way to reach us is WhatsApp. We reply in English and Arabic.
        </p>
        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.label} data-blur>
              <TiltCard
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass-card flex h-full flex-col justify-between gap-10 p-6 md:p-7"
              >
                <span className="relative flex items-center justify-between">
                  <span
                    className={
                      c.primary
                        ? "grid size-12 place-items-center rounded-full text-white shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_1.5px_1.5px_1px_-0.5px_rgba(255,255,255,0.8)]"
                        : "grid size-12 place-items-center rounded-full bg-white/70 text-ink shadow-[inset_1.5px_1.5px_1px_-0.5px_#fff,0_4px_12px_rgba(0,0,0,0.08)]"
                    }
                    style={c.primary ? { background: ORB } : undefined}
                  >
                    {c.icon}
                  </span>
                  <ArrowUpRight className="size-5 text-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden />
                </span>
                <span className="relative">
                  <span className="hud-mono block text-ink/55">{c.label}</span>
                  <span className="serif mt-2 block text-[1.7rem] leading-tight break-all" style={{ fontStyle: "normal" }}>
                    {c.line}
                  </span>
                </span>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
