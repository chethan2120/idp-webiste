"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/Button";
import { STYLES } from "@/config/content";
import { MSG } from "@/config/packages";
import { prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** One style. The open panel plays its silent clip while on screen; the button plays and pauses. */
function StylePanel({ s, i, on, onOpen }: { s: (typeof STYLES)[number]; i: number; on: boolean; onOpen: () => void }) {
  const panel = useRef<HTMLLIElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const wasPlaying = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current!;
    if (!on) return v.pause();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!prefersReducedMotion()) v.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    io.observe(panel.current!);
    return () => io.disconnect();
  }, [on]);

  // A tap also opens the panel, which starts the clip, so judge by the state before the press (keyboard: by the state now).
  const toggle = (e: React.MouseEvent) => {
    const v = video.current!;
    const stop = e.detail === 0 ? !v.paused : wasPlaying.current;
    if (stop) v.pause();
    else v.play().catch(() => {});
  };

  return (
    <li
      ref={panel}
      data-reveal
      onPointerEnter={(e) => e.pointerType === "mouse" && onOpen()}
      onFocusCapture={onOpen}
      onClick={onOpen}
      className={cn(
        "relative h-[30rem] overflow-hidden rounded-[var(--radius-card)] bg-ink text-ivory lg:h-auto lg:min-w-0 lg:basis-0 lg:cursor-pointer",
        "lg:transition-[flex-grow] lg:duration-700 lg:ease-[var(--ease-out)]",
        on ? "lg:grow-[4.5]" : "lg:grow",
      )}
    >
      <video
        ref={video}
        src={s.film}
        poster={s.poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={`${s.name}: ${s.project}`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" aria-hidden />
      <span className="t-label t-mono absolute top-6 left-6 text-ivory/80">0{i + 1}</span>

      {/* Closed panels are too narrow for these names, so the name runs up the side. */}
      <span
        className={cn(
          "pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 text-lg font-medium tracking-tight whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] lg:block",
          on && "lg:opacity-0",
        )}
        aria-hidden
      >
        {s.name}
      </span>

      {/* Fixed width so the text doesn't re-wrap while the panel opens. */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 p-6 transition-opacity duration-500 lg:right-auto lg:w-[23rem]",
          on ? "lg:delay-200" : "lg:pointer-events-none lg:opacity-0",
        )}
      >
        <h3 className="t-h3 text-balance">{s.name}</h3>
        <p className="mt-3 max-w-sm text-ivory/85">{s.text}</p>
        <p className="t-label mt-3 text-lime">{s.project}</p>
        <div className="mt-5 flex items-center gap-3">
          <WhatsAppButton message={MSG.style(s.name)} variant="light" className="h-11" icon="arrow">
            Choose this style
          </WhatsAppButton>
          <button
            type="button"
            onPointerDown={() => {
              wasPlaying.current = !video.current!.paused;
            }}
            onClick={toggle}
            aria-label={playing ? `Pause the ${s.name} film` : `Play the ${s.name} film`}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/40 bg-ink/40 backdrop-blur transition-colors hover:border-ivory"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="ml-0.5 size-4 fill-current" aria-hidden />}
          </button>
        </div>
      </div>
    </li>
  );
}

/** Six playable styles: hover, focus or tap opens a panel on desktop; stacked cards on phones and tablets. */
export default function Styles() {
  const [active, setActive] = useState(0);

  return (
    <section id="styles" className="on-ivory section-y scroll-mt-20 bg-ivory text-ink">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Styles" upper="Choose the look." serif="Or describe your own." />
          <p className="max-w-sm text-mute-l" data-reveal>
            Six styles for property films, each shown on one of our own projects. Pick one, or tell us how yours should feel.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:flex lg:h-[36rem] lg:gap-3" role="list">
          {STYLES.map((s, i) => (
            <StylePanel key={s.name} s={s} i={i} on={i === active} onOpen={() => setActive(i)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
