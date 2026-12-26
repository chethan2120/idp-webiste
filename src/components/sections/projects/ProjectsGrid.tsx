"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import PosterArt, { profileFor } from "@/components/shared/PosterArt";
import FilmModal from "@/components/shared/FilmModal";
import { CATEGORIES, PROJECTS, yearOf, type Category } from "@/config/projects";
import { gsap, Flip, ScrollTrigger, useGSAP, prefersReducedMotion, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", ...CATEGORIES];

/** Hover preview: play the card's muted film on fine pointers only. */
function preview(e: React.SyntheticEvent<HTMLElement>, on: boolean) {
  const v = e.currentTarget.querySelector("video");
  if (!v || !window.matchMedia(`${MQ.finePointer} and ${MQ.motion}`).matches) return;
  if (on) {
    v.play()
      .then(() => v.setAttribute("data-playing", ""))
      .catch(() => {});
  } else {
    v.pause();
    v.removeAttribute("data-playing");
  }
}

/** 3D tilt toward the cursor with a moving glare (fine pointers only). */
function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
  const card = e.currentTarget.querySelector<HTMLElement>("[data-tilt]");
  if (!card) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  gsap.to(card, { rotateY: (x - 0.5) * 12, rotateX: -(y - 0.5) * 10, duration: 0.6, ease: "power3.out", overwrite: "auto" });
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
}
function untilt(e: React.PointerEvent<HTMLElement>) {
  const card = e.currentTarget.querySelector<HTMLElement>("[data-tilt]");
  if (card) gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "elastic.out(1, 0.6)", overwrite: "auto" });
}

export default function ProjectsGrid() {
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const reveals = useRef<ScrollTrigger[]>([]);
  const [filter, setFilter] = useState<Filter>("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));
  const count = (f: Filter) => (f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f)).length);

  const choose = (f: Filter) => {
    if (f === filter) return;
    if (grid.current && !prefersReducedMotion()) {
      const cards = grid.current.querySelectorAll("[data-card]");
      reveals.current.forEach((t) => t.kill());
      reveals.current = [];
      gsap.set(cards, { opacity: 1, y: 0, rotateX: 0, filter: "none" });
      flipState.current = Flip.getState(cards);
    }
    setFilter(f);
  };

  useGSAP(
    () => {
      if (!flipState.current) return;
      Flip.from(flipState.current, {
        duration: 0.7,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35 }),
      });
      flipState.current = null;
    },
    { dependencies: [filter], scope: grid },
  );

  // First reveal: cards blur up out of depth as they enter.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      gsap.set(cards, { opacity: 0, y: 60, rotateX: 14, filter: "blur(10px)", transformPerspective: 1200 });
      reveals.current = ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out", stagger: 0.09 }),
      });
    },
    { scope: grid },
  );

  const close = () => setOpenIdx(null);
  const next = () => setOpenIdx((i) => (i === null ? null : (i + 1) % list.length));

  return (
    <section className="relative bg-ink pb-[var(--section-y)]" aria-labelledby="films-title">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(184,216,46,0.10),transparent)]" aria-hidden />
      <h2 id="films-title" className="sr-only">
        Films
      </h2>
      <div className="sticky top-[70px] z-20 flex justify-center px-4 pt-6">
        <div
          className="glass flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm transition-[background-color,color] duration-300",
                filter === f ? "bg-white text-ink shadow-[inset_0_-3px_6px_-3px_rgba(0,0,0,0.25)]" : "text-ivory/75 hover:bg-white/10 hover:text-ivory",
              )}
            >
              {f}
              <span className={cn("hud-mono !text-[10px]", filter === f ? "opacity-60" : "opacity-45")}>{count(f)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="container-x relative mt-12">
        <p className="sr-only" aria-live="polite">
          Showing {list.length} {filter === "All" ? "" : filter} films
        </p>
        {list.length === 0 ? (
          <p className="py-20 text-center text-mute-d">
            No films in this category yet.{" "}
            <button type="button" className="text-ivory underline underline-offset-4" onClick={() => choose("All")}>
              See all projects
            </button>
          </p>
        ) : (
          <ul ref={grid} className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <li key={p.slug} data-card data-flip-id={p.slug}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(i)}
                  onMouseEnter={(e) => preview(e, true)}
                  onMouseLeave={(e) => preview(e, false)}
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                  className="group block w-full text-left [perspective:900px]"
                  aria-label={`Open ${p.title}, ${p.location}`}
                >
                  <div
                    data-tilt
                    className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-ink-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10 [transform-style:preserve-3d] will-change-transform"
                  >
                    <div className="grain absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.06]">
                      {p.poster ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.poster} alt={`Film still of ${p.title}, ${p.location}`} loading="lazy" className="h-full w-full object-cover" />
                      ) : (
                        <PosterArt seed={p.slug} profile={profileFor(p.categories)} />
                      )}
                      {p.video && (
                        <video
                          src={`${p.video}#t=5`}
                          muted
                          loop
                          playsInline
                          preload="none"
                          aria-hidden
                          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 data-[playing]:opacity-100"
                        />
                      )}
                    </div>
                    <span className="glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                    <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                    <span className="glass hud-mono absolute top-3 right-3 rounded-full px-2.5 py-1 !text-[11px]">{p.duration}</span>
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="hold-orb grid !size-16 scale-75 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-100">
                        <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                      </span>
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="serif text-[1.6rem] leading-tight transition-colors group-hover:text-lime" style={{ fontStyle: "normal" }}>
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm text-mute-d">
                        {p.location} · {yearOf(p)} · {p.duration}
                      </p>
                    </div>
                    <span className="hud-mono mt-2 shrink-0 rounded-full border border-ivory/15 px-2.5 py-1 !text-[10px] text-mute-d">{p.categories[0]}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <FilmModal project={openIdx === null ? null : list[openIdx]} onClose={close} onNext={next} />
    </section>
  );
}
