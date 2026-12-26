"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import SmartLink from "@/components/shared/SmartLink";
import { NAV } from "@/config/content";
import { MSG } from "@/config/packages";
import { PHONE, PHONE_DISPLAY, EMAIL } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/Button";
import { gsap, useGSAP, EASE } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/cn";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + Esc while menu is open
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        lenis?.start();
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  useGSAP(
    () => {
      if (!menu.current) return;
      const items = menu.current.querySelectorAll("[data-menu-item]");
      if (open) {
        gsap.set(menu.current, { visibility: "visible" });
        gsap.fromTo(menu.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: EASE.expo });
        gsap.fromTo(items, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: EASE.out, stagger: 0.06, delay: 0.15 });
      } else {
        gsap.to(menu.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.45,
          ease: EASE.inOut,
          onComplete: () => {
            gsap.set(menu.current, { visibility: "hidden" });
          },
        });
      }
    },
    { dependencies: [open] },
  );

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)]",
          scrolled && !open ? "border-b border-ivory/10 bg-ink/80 backdrop-blur-md" : "border-b border-transparent",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo onNavigate={() => setOpen(false)} />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <SmartLink
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="relative rounded-full px-4 py-2 text-[0.95rem] text-ivory/75 transition-colors hover:text-ivory aria-[current=page]:text-ivory"
                  >
                    {n.label}
                    <span
                      className={cn(
                        "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-lime transition-transform duration-500",
                        isActive(n.href) ? "scale-x-100" : "scale-x-0",
                      )}
                      aria-hidden
                    />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="hidden size-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory lg:grid"
              aria-label={`Call ${PHONE_DISPLAY}`}
            >
              <Phone className="size-4" aria-hidden />
            </a>
            <WhatsAppButton message={MSG.general} className="hidden h-11 sm:inline-flex">
              Start a project
            </WhatsAppButton>
            <button
              ref={toggle}
              type="button"
              className="grid size-11 place-items-center rounded-full border border-ivory/20 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        id="mobile-menu"
        className="invisible fixed inset-0 z-40 flex flex-col bg-ink pt-[var(--header-h)] md:hidden"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-2">
          {NAV.map((n, i) => (
            <div key={n.href} className="overflow-hidden" data-menu-item>
              <SmartLink
                href={n.href}
                onNavigate={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="flex items-baseline gap-4 py-2 text-5xl font-medium tracking-tight aria-[current=page]:text-lime"
              >
                <span className="t-label t-mono text-mute-d">0{i + 1}</span>
                {n.label}
              </SmartLink>
            </div>
          ))}
        </nav>
        <div className="container-x flex flex-col gap-4 pb-[max(2rem,env(safe-area-inset-bottom))]" data-menu-item>
          <WhatsAppButton message={MSG.general} size="lg" className="w-full">
            Start a project
          </WhatsAppButton>
          <div className="flex justify-between text-sm text-mute-d">
            <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </div>
    </>
  );
}
