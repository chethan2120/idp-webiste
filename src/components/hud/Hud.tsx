"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import SmartLink from "@/components/shared/SmartLink";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { NAV } from "@/config/content";
import { MEDIA, PHONE, PHONE_DISPLAY, EMAIL } from "@/config/site";
import { gsap, useGSAP, EASE } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Light or dark under the top of the screen: [data-hud] wins, then .on-ivory. */
function themeUnder(hud: HTMLElement): "light" | "dark" {
  const stack = document.elementsFromPoint(window.innerWidth / 2, 36);
  for (const el of stack) {
    if (hud.contains(el) || el.classList.contains("grain-overlay")) continue;
    const marked = el.closest<HTMLElement>("[data-hud]");
    if (marked) return marked.dataset.hud === "light" ? "light" : "dark";
    if (el.closest(".on-ivory")) return "light";
    return "dark";
  }
  return "dark";
}

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      if (open) {
        gsap.set(el, { visibility: "visible" });
        gsap.fromTo(el, { opacity: 0, y: 16, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: EASE.expo });
        gsap.fromTo(
          el.querySelectorAll("[data-mi]"),
          { opacity: 0, y: 14, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: EASE.out, stagger: 0.05, delay: 0.06 },
        );
      } else {
        gsap.to(el, { opacity: 0, y: 10, scale: 0.97, duration: 0.3, ease: EASE.inOut, onComplete: () => void gsap.set(el, { visibility: "hidden" }) });
      }
    },
    { dependencies: [open] },
  );

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <div
      ref={panel}
      id="hud-menu"
      className="glass invisible absolute bottom-[calc(100%+12px)] left-1/2 w-[min(92vw,360px)] -translate-x-1/2 rounded-[26px] p-3 opacity-0"
      style={{ backdropFilter: "blur(24px) saturate(130%)", WebkitBackdropFilter: "blur(24px) saturate(130%)" }}
      aria-hidden={!open}
      inert={!open}
    >
      <nav aria-label="Menu">
        <ul>
          {NAV.map((n) => (
            <li key={n.href} data-mi>
              <SmartLink
                href={n.href}
                onNavigate={onClose}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="serif flex items-center justify-between rounded-2xl px-4 py-2.5 text-[2rem] leading-none transition-colors hover:bg-white/10 aria-[current=page]:opacity-100"
              >
                {n.label}
                {isActive(n.href) && <span className="size-2 rounded-full bg-lime" aria-hidden />}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
      <div data-mi className="mt-2 flex items-center justify-between gap-3 border-t border-current/10 px-4 pt-3 pb-1 text-sm opacity-75">
        <a href={`tel:${PHONE}`} className="inline-flex items-center gap-1.5 hover:opacity-100">
          <Phone className="size-3.5" aria-hidden />
          {PHONE_DISPLAY}
        </a>
        <a href={`mailto:${EMAIL}`} className="truncate hover:opacity-100">
          {EMAIL}
        </a>
      </div>
    </div>
  );
}

/** Fixed glass HUD: logo, main nav, and the bottom action bar with menu. */
export default function Hud() {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  // Past the first screen, phones drop the "preview is free" pill so the floating buttons cover less text.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Theme follows what is under the top of the screen.
  useEffect(() => {
    const hud = root.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      hud.dataset.hudTheme = themeUnder(hud);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const t = window.setInterval(queue, 400); // story chapters flip theme without scrolling too
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      clearInterval(t);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Tuck the bottom bar away while a form or the footer is on screen.
  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setTucked(visible.size > 0);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-hide-fab]").forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !root.current?.querySelector("[data-bar]")?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Fade in after the loader (the story fires "idp:ready"); other pages show at once.
  useGSAP(
    () => {
      const show = () => gsap.to("[data-hud-fade]", { autoAlpha: 1, duration: 0.6, delay: 0.5, ease: "power2.out", stagger: 0.05 });
      if (document.documentElement.dataset.loading === "1") {
        gsap.set("[data-hud-fade]", { autoAlpha: 0 });
        window.addEventListener("idp:ready", show, { once: true });
        return () => window.removeEventListener("idp:ready", show);
      }
      gsap.set("[data-hud-fade]", { autoAlpha: 1 });
    },
    { scope: root, dependencies: [pathname] },
  );

  return (
    <div ref={root} data-hud-theme="dark" className="pointer-events-none fixed inset-0 z-50">
      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-[max(1rem,env(safe-area-inset-left))] pt-[max(1rem,env(safe-area-inset-top))]">
        <SmartLink
          href="/"
          aria-label="IDP AI Creative Studio, home"
          className="glass pointer-events-auto grid size-11 place-items-center rounded-full"
          data-hud-fade
          onNavigate={() => setOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MEDIA.logoMark} alt="" width={22} height={22} className="size-[22px] rounded-[5px]" />
        </SmartLink>

        {/* Main navigation, always visible: Home · Projects · Contact Us */}
        <nav
          aria-label="Main"
          className="glass pointer-events-auto flex h-11 items-center gap-0.5 rounded-full p-1 sm:absolute sm:top-[max(1rem,env(safe-area-inset-top))] sm:left-1/2 sm:-translate-x-1/2"
          data-hud-fade
        >
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href.replace(/\/$/, ""));
            return (
              <SmartLink
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                onNavigate={() => setOpen(false)}
                className="flex h-full items-center rounded-full px-3 text-[0.82rem] font-medium whitespace-nowrap opacity-90 transition-[opacity,background-color] hover:opacity-100 aria-[current=page]:bg-[var(--hud-fg)]/12 aria-[current=page]:opacity-100 sm:px-4 sm:text-[0.9rem]"
              >
                {n.label}
              </SmartLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom bar */}
      <div
        className={cn(
          "absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 transition-[transform,opacity] duration-500 ease-[var(--ease-out)]",
          tucked && !open && "pointer-events-none translate-y-[140%] opacity-0",
        )}
        data-hud-fade
      >
        <SmartLink
          href="/#preview"
          className={cn(
            "glass pointer-events-auto flex h-8 items-center gap-2 rounded-full py-1 pr-1 pl-3.5 text-[0.75rem] whitespace-nowrap transition-opacity",
            open && "pointer-events-none opacity-0",
            scrolled && "max-sm:hidden",
          )}
          tabIndex={tucked ? -1 : 0}
        >
          Your first 10-second preview is free.
          <span className="rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-medium text-ink">Try it</span>
        </SmartLink>

        <div data-bar className="pointer-events-auto relative flex items-center gap-2">
          <Menu open={open} onClose={() => setOpen(false)} />
          <SmartLink
            href="/contact/"
            className="flex h-11 w-[min(52vw,220px)] items-center justify-center rounded-full bg-[#111310] text-[0.95rem] font-medium text-white shadow-[0_4px_16px_rgba(0,0,0,0.3),inset_1px_1px_0_rgba(255,255,255,0.18),inset_0_-4px_8px_-4px_rgba(0,0,0,0.6)] transition-transform hover:scale-[1.02] active:scale-[0.975]"
            onNavigate={() => setOpen(false)}
            tabIndex={tucked ? -1 : 0}
          >
            Start a project
          </SmartLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="hud-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_4px_16px_rgba(0,0,0,0.25),inset_1.5px_1.5px_1px_-0.5px_#fff,inset_0_-5px_8px_-5px_rgba(0,0,0,0.25)] transition-transform hover:scale-105"
            tabIndex={tucked ? -1 : 0}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span className={cn("absolute left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300", open ? "top-1 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300", open ? "top-1 -rotate-45" : "top-2")} />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom-right WhatsApp, on every page. Waits for the intro loader like the rest of the HUD. */}
      <div data-hud-fade>
        <FloatingWhatsApp hidden={open} lift={tucked ? "none" : scrolled ? "bar" : "pill"} />
      </div>
    </div>
  );
}
