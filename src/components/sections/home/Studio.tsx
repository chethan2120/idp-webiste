import { Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { AWARD, MEDIA, OFFICES, PARENT_NAME } from "@/config/site";

export default function Studio() {
  return (
    <section id="studio" className="on-ivory section-y scroll-mt-20 bg-ivory text-ink">
      <div className="container-x grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="The studio" upper="Architects first." serif="Filmmakers second." />
          <p className="t-lead mt-8 max-w-xl text-mute-l" data-reveal>
            We are the creative studio of {PARENT_NAME}. Because our team comes from architecture, we understand design intent,
            materials and scale, and we make sure your film shows the building the way it was designed.
          </p>
          <blockquote className="mt-10 border-l-2 border-lime pl-6" data-reveal>
            <p className="serif text-[clamp(1.8rem,1.2rem+1.8vw,3rem)] leading-[1.1]">
              AI makes us fast. Architects and directors make it right.
            </p>
          </blockquote>
          <ButtonLink href="/contact/" variant="dark" className="mt-10">
            Talk to the studio
          </ButtonLink>
        </div>

        <div className="flex flex-col gap-5">
          <figure className="overflow-hidden rounded-[14px] bg-ink" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MEDIA.studioPhoto}
              alt="The AI Creative Studio team in IDP's generative AI meeting room"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>
          <div className="flex gap-5 rounded-[14px] bg-ink p-7 text-ivory md:p-8" data-reveal>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-lime-ink">
              <Award className="size-5" aria-hidden />
            </span>
            <div>
              <p className="t-label text-mute-d">Parent company recognition</p>
              <p className="mt-2 text-lg font-medium">
                {AWARD.holder}: {AWARD.title}
              </p>
              <p className="mt-1 text-sm text-mute-d">{AWARD.by}</p>
            </div>
          </div>

          <div className="rounded-[14px] border border-ink/15 bg-white p-7 md:p-8" data-reveal>
            <h3 className="t-label text-mute-l">Offices</h3>
            <ul className="mt-5">
              {OFFICES.map((o, i) => (
                <li key={o.city} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 last:border-b-0" data-reveal>
                  <span className="flex items-baseline gap-4">
                    <span className="t-mono text-xs text-mute-l">0{i + 1}</span>
                    <span className="text-2xl font-medium tracking-tight">{o.city}</span>
                  </span>
                  <span className="text-sm text-mute-l">{"note" in o ? `${o.country} · ${o.note}` : o.country}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
