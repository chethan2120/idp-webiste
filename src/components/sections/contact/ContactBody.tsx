import { MapPin } from "lucide-react";
import ContactForm from "./ContactForm";
import Accordion from "@/components/ui/Accordion";
import Atmosphere from "@/components/shared/Atmosphere";
import BgFilm from "@/components/shared/BgFilm";
import SwashTitle from "@/components/shared/SwashTitle";
import { ADDRESS, OFFICES } from "@/config/site";
import { CONTACT_FAQ } from "@/config/content";
import { projectBySlug } from "@/config/projects";

const NEXT = [
  { n: "01", t: "We reply", d: "In English or Arabic, as soon as the studio picks up your message." },
  { n: "02", t: "We confirm scope, price and timing", d: "In writing, including VAT and usage rights." },
  { n: "03", t: "Production starts", d: "As soon as your images are in and the brief is approved." },
];

const OFFICE_FILM = projectBySlug("dawn-properties");

export default function ContactBody() {
  return (
    <>
      <section data-hud="light" data-hud-theme="light" className="on-ivory relative overflow-hidden py-[var(--section-y)] text-ink" aria-labelledby="form-title">
        <Atmosphere rays={false} />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <div id="form-title">
              <SwashTitle main="Tell us" small="what you need." align="left" size="lg" />
            </div>
            <ol className="mt-10 flex flex-col gap-3">
              {NEXT.map((s) => (
                <li key={s.n} className="glass-card flex gap-5 !rounded-2xl p-5" data-blur>
                  <span className="hud-mono pt-1 text-ink/50">{s.n}</span>
                  <span>
                    <span className="serif block text-[1.35rem] leading-tight" style={{ fontStyle: "normal" }}>
                      {s.t}
                    </span>
                    <span className="mt-1 block text-sm text-mute-l">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-6 sm:p-8 md:p-10" data-blur data-hide-fab>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-[var(--section-y)]" aria-labelledby="offices-title">
        <BgFilm src={OFFICE_FILM.video!} poster={OFFICE_FILM.poster!} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-[2px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(21,23,19,0.35),rgba(21,23,19,0.92))]" aria-hidden />
        <div className="container-x relative">
          <div id="offices-title">
            <SwashTitle main="Where to find us" small="one studio, five offices" tone="light" size="lg" />
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div className="glass-card-dark p-7 md:p-9" data-blur>
              <p className="hud-mono text-lime">Dubai · Headquarters</p>
              <address className="serif mt-4 text-[2rem] leading-tight not-italic">
                {ADDRESS.line1}
                <br />
                {ADDRESS.area}, {ADDRESS.city}, UAE
              </address>
              <p className="mt-2 text-sm text-mute-d">{ADDRESS.poBox}</p>
              <a
                href={ADDRESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-[0.975]"
              >
                <MapPin className="size-4" aria-hidden /> Get directions
              </a>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {OFFICES.filter((o) => o.city !== "Dubai").map((o) => (
                <li key={o.city} className="glass-card-dark flex flex-col justify-end p-5" data-blur>
                  <span className="serif block text-[1.6rem] leading-none" style={{ fontStyle: "normal" }}>
                    {o.city}
                  </span>
                  <span className="hud-mono mt-2 text-mute-d">{o.country}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-hud="light" data-hud-theme="light" className="on-ivory relative overflow-hidden py-[var(--section-y)] text-ink" aria-labelledby="mini-faq">
        <Atmosphere />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div id="mini-faq">
            <SwashTitle main="Short answers" small="before you order," smallPos="above" align="left" size="lg" />
          </div>
          <div className="glass-card px-6 py-2 md:px-8" data-blur>
            <Accordion items={CONTACT_FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
