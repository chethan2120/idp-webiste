"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX, X } from "lucide-react";
import PosterArt, { profileFor } from "./PosterArt";
import ArchFilm from "./ArchFilm";
import type { Grade, ShotKind } from "@/lib/arch-film";
import { seeded } from "@/lib/random";
import Bracket from "@/components/ui/Label";
import { WhatsAppButton } from "@/components/ui/Button";
import type { Project } from "@/config/projects";
import { MSG } from "@/config/packages";
import { getLenis } from "@/lib/lenis";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/gsap";

// Generated stand-in scene per project type, until the client's film is linked.
const shotFor = (cats: string[]): ShotKind =>
  cats.includes("Residential") ? "villa" : cats.includes("Hospitality") ? "resort" : cats.includes("Mixed-Use") ? "city" : "tower";
const GRADES: Grade[] = ["dusk", "night", "desert", "sea"];
const gradeFor = (slug: string): Grade => GRADES[Math.floor(seeded(slug)() * GRADES.length)];

/** Full-screen film viewer. Esc closes, focus is trapped and restored. */
export default function FilmModal({ project, onClose, onNext }: { project: Project | null; onClose: () => void; onNext: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [muted, setMuted] = useState(true);
  const open = !!project;
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab" && root.current) {
        const f = root.current.querySelectorAll<HTMLElement>("button, a[href], video");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open]);

  useGSAP(
    () => {
      if (!open || prefersReducedMotion()) return;
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo("[data-modal-media]", { clipPath: "inset(12% 12% 12% 12% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 10px)", duration: 0.9, ease: EASE.expo });
    },
    { dependencies: [project?.slug], scope: root },
  );

  if (!project) return null;

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="film-title"
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between gap-4">
        <Bracket className="text-ivory/70">
          {project.categories.join(" · ")} · {project.duration}
        </Bracket>
        <div className="flex items-center gap-2">
          {project.video && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="grid size-11 place-items-center rounded-full border border-ivory/20 hover:border-ivory"
              aria-label={muted ? "Sound on" : "Sound off"}
            >
              {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
            </button>
          )}
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-ivory/20 px-4 text-sm hover:border-ivory"
          >
            Close <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="container-x flex min-h-0 flex-1 flex-col gap-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:flex-row lg:items-stretch">
        <div data-modal-media className="grain relative aspect-video min-h-0 w-full overflow-hidden rounded-[10px] bg-ink-2 lg:aspect-auto lg:flex-1">
          {project.video ? (
            <video src={project.video} poster={project.poster} className="h-full w-full object-contain" controls autoPlay muted={muted} playsInline />
          ) : (
            <ArchFilm
              shots={[{ kind: shotFor(project.categories), grade: gradeFor(project.slug), seed: project.slug }]}
              label={`Generated illustration for ${project.title}, ${project.location}`}
              fallback={<PosterArt seed={project.slug} profile={profileFor(project.categories)} />}
            />
          )}
        </div>
        <aside className="flex shrink-0 flex-col gap-5 lg:w-80">
          <h2 id="film-title" className="t-h3">
            {project.title}
          </h2>
          <dl className="grid grid-cols-3 gap-4 border-y border-ivory/12 py-5 text-sm lg:grid-cols-1">
            <div>
              <dt className="text-mute-d">Location</dt>
              <dd className="mt-1">{project.location}</dd>
            </div>
            <div>
              <dt className="text-mute-d">Date</dt>
              <dd className="mt-1">{project.date}</dd>
            </div>
            <div>
              <dt className="text-mute-d">Length</dt>
              <dd className="t-mono mt-1">{project.duration}</dd>
            </div>
          </dl>
          {!project.video && (
            <p className="text-sm text-mute-d">Films are shared on request. Ask us on WhatsApp to watch this one.</p>
          )}
          <WhatsAppButton message={MSG.project(project.title)} className="w-full">
            {project.video ? "Get a film like this" : "Ask for this film"}
          </WhatsAppButton>
          <button type="button" onClick={onNext} className="inline-flex h-11 items-center gap-2 text-sm text-ivory/80 hover:text-ivory">
            Next film <ArrowRight className="size-4" aria-hidden />
          </button>
        </aside>
      </div>
    </div>
  );
}
