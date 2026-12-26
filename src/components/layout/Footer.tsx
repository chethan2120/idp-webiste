import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import SmartLink from "@/components/shared/SmartLink";
import { ADDRESS, EMAIL, OFFICES, PHONE, PHONE_DISPLAY, SITE_NAME, SOCIALS, PARENT_NAME, PARENT_URL } from "@/config/site";
import { MSG } from "@/config/packages";
import { waLink } from "@/lib/whatsapp";

const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How it works", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/contact/" },
];

export default function Footer() {
  const year = 2026;
  return (
    <footer className="relative border-t border-ivory/10 bg-ink pt-20 pb-[max(2rem,env(safe-area-inset-bottom))]" data-hide-fab>
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <div className="flex max-w-sm flex-col gap-6">
            <Logo />
            <p className="leading-relaxed text-mute-d">
              The creative studio of {PARENT_NAME}. Property films, architectural visuals and launch campaigns for
              developers, brokers, architects and hotels across Dubai, the UAE and the GCC.
            </p>
            <a
              href={PARENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 text-sm text-ivory/80 underline-offset-4 hover:text-ivory hover:underline"
            >
              Visit IDP International <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="t-label mb-5 text-mute-d">Explore</h2>
            <ul className="flex flex-col gap-3">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <SmartLink href={l.href} className="-my-2 inline-block py-2 text-ivory/85 transition-colors hover:text-lime">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="t-label mb-5 text-mute-d">Contact</h2>
            <ul className="flex flex-col gap-3 text-ivory/85">
              <li>
                <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
                  WhatsApp the studio
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-lime">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE}`} className="hover:text-lime">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-mute-d">
                <address className="not-italic leading-relaxed">
                  {ADDRESS.line1}
                  <br />
                  {ADDRESS.area}, {ADDRESS.city}, UAE
                </address>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="t-label mb-5 text-mute-d">Offices</h2>
            <ul className="flex flex-col gap-3 text-ivory/85">
              {OFFICES.map((o) => (
                <li key={o.city} className="flex items-baseline justify-between gap-4 border-b border-ivory/10 pb-3">
                  <span>{o.city}</span>
                  <span className="text-xs text-mute-d">{"note" in o ? o.note : o.country}</span>
                </li>
              ))}
            </ul>
            {SOCIALS.length > 0 && (
              <ul className="mt-6 flex gap-4">
                {SOCIALS.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-lime">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p
          aria-hidden
          className="mt-20 select-none text-center font-semibold leading-[0.8] tracking-[-0.05em] text-ivory/[0.06] text-[clamp(3.5rem,17vw,16rem)]"
        >
          IDP STUDIO
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-sm text-mute-d md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            Design and Developed By{" "}
            <a href="https://webnxt.co" target="_blank" rel="noopener noreferrer" className="text-ivory underline-offset-4 hover:text-lime hover:underline">
              WebNxt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
