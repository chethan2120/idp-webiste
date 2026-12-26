"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import FrostLoader from "./FrostLoader";
import FilmModal from "@/components/shared/FilmModal";
import SmartLink from "@/components/shared/SmartLink";
import { buttonClass } from "@/components/ui/Button";
import { REEL, formatAED } from "@/config/packages";
import { MEDIA } from "@/config/site";
import { GLIMPSES, PROJECTS, projectBySlug, type Project } from "@/config/projects";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

// Facts only (docs/02 + docs/04). Each one is engraved on a glass shard.
const SHARDS = [
  { big: "24h", small: "for a finished Property Reel, made from the images you already have" },
  { big: formatAED(REEL.price), small: "for a ready-to-post property film" },
  { big: "0", small: "film crews or site shoots needed" },
  { big: "AR · EN", small: "voice-over in Arabic or English" },
  { big: "9:16 · 16:9 · 1:1", small: "every format your launch needs" },
];
// Irregular, chipped outlines + where each shard settles (vw/vh from centre).
const SHARD_SHAPES = [
  "polygon(6% 12%, 38% 0%, 92% 8%, 100% 46%, 88% 94%, 44% 100%, 0% 78%, 3% 40%)",
  "polygon(0% 18%, 52% 0%, 100% 14%, 94% 70%, 70% 100%, 12% 92%, 4% 58%)",
  "polygon(10% 0%, 86% 6%, 100% 40%, 92% 100%, 30% 94%, 0% 66%, 4% 24%)",
  "polygon(0% 8%, 62% 0%, 100% 30%, 96% 86%, 54% 100%, 8% 90%)",
  "polygon(4% 20%, 30% 2%, 100% 0%, 94% 62%, 80% 100%, 0% 96%)",
];
const SHARD_POS = [
  [-14, -6, -6],
  [16, 4, 5],
  [-10, 8, 4],
  [14, -8, -5],
  [0, 2, 3],
];

const TUNNEL = PROJECTS.slice(0, 14);
const noop = () => () => {};

/** Text that blurs in, holds and blurs out on the scrubbed timeline. */
const blurIn = { opacity: 0, filter: "blur(14px)", y: 24 };
const shown = { opacity: 1, filter: "blur(0px)", y: 0 };
const blurOut = { opacity: 0, filter: "blur(14px)", y: -16 };

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const orbWrap = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [film, setFilm] = useState<Project | null>(null);
  const holdTween = useRef<gsap.core.Tween | null>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  // First visit this session (flag set by the inline script in <head>): show the frosted loader.
  const introFlag = useSyncExternalStore(
    noop,
    () => document.documentElement.dataset.intro === "1",
    () => false,
  );
  const [loaderDone, setLoaderDone] = useState(false);
  const loader = introFlag && !loaderDone;
  useEffect(() => {
    if (!loader) return;
    const r = requestAnimationFrame(() => getLenis()?.stop());
    return () => cancelAnimationFrame(r);
  }, [loader]);

  const release = useCallback(() => {
    try {
      sessionStorage.setItem("idp-intro", "1");
    } catch {}
    delete document.documentElement.dataset.loading;
    getLenis()?.start();
    window.dispatchEvent(new Event("idp:ready"));
    intro.current?.play();
  }, []);

  useGSAP(
    () => {
      // Title intro (plays now, or when the ice melts)
      intro.current = gsap
        .timeline({ paused: document.documentElement.dataset.loading === "1" })
        .fromTo(
          "[data-title-line]",
          { opacity: 0, filter: "blur(18px)", y: 30 },
          { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.5, ease: "power3.out", stagger: 0.18 },
        )
        .fromTo("[data-cue]", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.6");
      if (prefersReducedMotion()) intro.current.progress(1);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = stage.current!;
        const v = video.current!;
        const tunnel = { z: 0 };
        let orbShown = false;
        const posters = gsap.utils.toArray<HTMLElement>("[data-poster]");
        const applyTunnel = () => {
          posters.forEach((p, i) => {
            const z = -900 - i * 520 + tunnel.z;
            const fade = gsap.utils.clamp(0, 1, (z + 5200) / 2200) * gsap.utils.clamp(0, 1, (700 - z) / 300);
            p.style.transform = `translate(-50%,-50%) translate3d(${p.dataset.x}vw, ${p.dataset.y}vh, ${z}px) rotateZ(${p.dataset.r}deg)`;
            p.style.opacity = String(fade);
          });
        };
        applyTunnel();

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            onUpdate: (self) => {
              const t = self.progress * tl.duration();
              st.dataset.hud = t < 2.0 ? "light" : "dark";
              const playing = t > 1.7 && t < 7.0;
              if (playing && v.paused) v.play().catch(() => {});
              if (!playing && !v.paused) v.pause();
              if (self.progress > 0.95 && !orbShown) {
                orbShown = true;
                gsap.to(orbWrap.current, { autoAlpha: 1, duration: 0.4, overwrite: true });
              } else if (self.progress < 0.9 && orbShown) {
                orbShown = false;
                gsap.to(orbWrap.current, { autoAlpha: 0, duration: 0.3, overwrite: true });
              }
            },
          },
        });

        // 1 · Title leaves
        tl.to("[data-title]", { autoAlpha: 0, filter: "blur(16px)", scale: 0.94, duration: 0.5 }, 0.3)
          // The children, not [data-cue] itself: the intro timeline owns that one and can finish after a fast scroll
          .fromTo("[data-cue] > *", { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0.1)

          // 2 · Still render in a frame, then it becomes film
          .fromTo(
            "[data-frame]",
            { clipPath: "inset(50% 50% 50% 50% round 18px)" },
            { clipPath: "inset(24% 30% 24% 30% round 18px)", duration: 0.7, ease: "power2.out" },
            0.6,
          )
          .fromTo("[data-still]", { scale: 1.3 }, { scale: 1.12, duration: 0.9 }, 0.6)
          .fromTo("[data-t='still']", blurIn, { ...shown, duration: 0.4 }, 1.0)
          .to("[data-t='still']", { ...blurOut, duration: 0.35 }, 1.9)
          // Explicit start: browsers shorten the computed inset() to two values, which GSAP then pairs with the wrong sides
          .fromTo(
            "[data-frame]",
            { clipPath: "inset(24% 30% 24% 30% round 18px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.9, ease: "power2.inOut", immediateRender: false },
            1.6,
          )
          .to("[data-still]", { scale: 1, duration: 0.9 }, 1.6)
          .fromTo("[data-film]", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.9)
          .fromTo("[data-t='film']", blurIn, { ...shown, duration: 0.4 }, 2.2)
          .to("[data-t='film']", { ...blurOut, duration: 0.35 }, 2.95)

          // 3 · Glass shards carrying the facts
          .to("[data-dim]", { opacity: 0.45, duration: 0.5 }, 3.0);
        gsap.utils.toArray<HTMLElement>("[data-shard]").forEach((s, i) => {
          const at = 3.1 + i * 0.5;
          tl.fromTo(
            s,
            { opacity: 0, scale: 0.45, filter: "blur(10px)", rotate: -8 + i * 4 },
            { opacity: 1, scale: 1, filter: "blur(0px)", rotate: (i % 2 ? 1 : -1) * 3, duration: 0.3, ease: "power2.out" },
            at,
          ).to(s, { opacity: 0, scale: 1.9, filter: "blur(14px)", rotate: (i % 2 ? 1 : -1) * 9, duration: 0.35, ease: "power2.in" }, at + 0.62);
        });

        // 4 · Architects first
        tl.to("[data-dim]", { opacity: 0.82, duration: 0.5 }, 5.5)
          .fromTo("[data-t='arch']", blurIn, { ...shown, duration: 0.4, stagger: 0.15 }, 5.6)
          .to("[data-t='arch']", { ...blurOut, duration: 0.35, stagger: 0.1 }, 6.4)

          // 5 · Fly through the projects
          .to("[data-film-wrap]", { opacity: 0, duration: 0.5 }, 6.7)
          .fromTo("[data-tunnel]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 6.6)
          .to(tunnel, { z: 9200, duration: 2.2, onUpdate: applyTunnel }, 6.5)
          .fromTo("[data-t='across']", blurIn, { ...shown, duration: 0.35 }, 6.9)
          .to("[data-t='across']", { ...blurOut, duration: 0.3 }, 7.7)
          .to("[data-tunnel-dim]", { opacity: 0.7, duration: 0.5 }, 8.2)
          .fromTo("[data-finale]", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 8.3)
          .fromTo("[data-finale-img]", { scale: 1.16 }, { scale: 1.04, duration: 1.1 }, 8.3)
          .fromTo("[data-t='intro']", blurIn, { ...shown, duration: 0.4, stagger: 0.12 }, 8.5)
          .to({}, { duration: 0.6 });

        // Mouse parallax: layers ease toward the cursor
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
          d: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const mx = e.clientX / window.innerWidth - 0.5;
          const my = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(-mx * l.d);
            l.y(-my * l.d);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Hold the orb to play the reel. Release early and the ring rewinds.
  const C = 2 * Math.PI * 56;
  const startHold = () => {
    holdTween.current?.kill();
    holdTween.current = gsap.to(ring.current, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "none",
      onComplete: () => {
        gsap.fromTo("[data-ripple]", { scale: 0.4, opacity: 0.9 }, { scale: 9, opacity: 0, duration: 1.1, ease: "power2.out" });
        gsap.fromTo("[data-flash]", { opacity: 0 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 1, ease: "power1.inOut" });
        gsap.delayedCall(0.4, () => setFilm(GLIMPSES[0]));
        gsap.set(ring.current, { strokeDashoffset: C, delay: 0.6 });
      },
    });
  };
  const endHold = () => {
    if (!holdTween.current || holdTween.current.progress() === 1) return;
    holdTween.current.kill();
    gsap.to(ring.current, { strokeDashoffset: C, duration: 0.3, ease: "power2.out" });
  };

  const nextFilm = () => {
    const i = GLIMPSES.findIndex((p) => p.slug === film?.slug);
    setFilm(GLIMPSES[(i + 1) % GLIMPSES.length]);
  };

  return (
    <section ref={root} className="story relative h-[1000svh] bg-white" aria-label="Introduction">
      {loader && <FrostLoader onMelt={release} onDone={() => {
            delete document.documentElement.dataset.intro;
            setLoaderDone(true);
          }} />}

      <div ref={stage} data-hud="light" className="story-stage sticky top-0 h-svh overflow-hidden">
        {/* Soft mint-lime vignette on white */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, #ffffff 40%, #eef5e4 70%, #cfe2c3 100%)" }}
          aria-hidden
        />

        {/* Still -> film */}
        <div data-film-wrap data-story-extra className="absolute inset-0" aria-hidden>
          <div data-frame className="absolute inset-0 overflow-hidden bg-ink" style={{ clipPath: "inset(50% 50% 50% 50% round 18px)" }}>
            <div data-depth="14" className="absolute -inset-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-still src={MEDIA.beforeAfterRender} alt="" className="absolute inset-0 h-full w-full object-cover grayscale-[0.85] contrast-[0.95]" />
              <video
                ref={video}
                data-film
                src={MEDIA.beforeAfterFilm}
                poster={MEDIA.beforeAfterRender}
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover opacity-0"
              />
            </div>
            <div data-film className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_85%_80%,rgba(0,0,0,0.5),transparent_70%)] opacity-0" />
            <div data-dim className="absolute inset-0 bg-ink opacity-0" />
          </div>
        </div>

        {/* Glass shards */}
        <div data-story-extra className="absolute inset-0 [perspective:1200px]">
          <div data-depth="34" className="absolute inset-0">
            {SHARDS.map((s, i) => (
              <div
                key={s.big}
                data-shard
                className="shard-edge absolute top-1/2 left-1/2 opacity-0"
                style={{
                  transform: `translate(-50%,-50%) translate(${SHARD_POS[i][0]}vw, ${SHARD_POS[i][1]}vh)`,
                }}
              >
                <div
                  className="shard flex w-[min(78vw,400px)] flex-col justify-center gap-2 px-10 py-12 text-white sm:px-12 sm:py-14"
                  style={{ clipPath: SHARD_SHAPES[i] }}
                >
                  <p className="serif text-[clamp(2.6rem,6vw,4.4rem)] leading-none drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]">{s.big}</p>
                  <p className="max-w-[26ch] text-[0.95rem] leading-snug text-white/85">{s.small}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project tunnel */}
        <div data-tunnel data-story-extra className="invisible absolute inset-0 overflow-hidden bg-[#0d0f0b] [perspective:900px]" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(184,216,46,0.16),transparent_55%)]" />
          <div data-depth="46" className="absolute inset-0 [transform-style:preserve-3d]">
            {TUNNEL.map((p, i) => {
              const a = i * 2.39996;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p.slug}
                  data-poster
                  data-x={(Math.cos(a) * 30).toFixed(1)}
                  data-y={(Math.sin(a) * 24).toFixed(1)}
                  data-r={((i % 3) - 1) * 4}
                  src={p.poster}
                  alt=""
                  loading="lazy"
                  className="absolute top-1/2 left-1/2 aspect-video w-[min(46vw,520px)] rounded-xl object-cover opacity-0 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                />
              );
            })}
          </div>
          <div data-tunnel-dim className="pointer-events-none absolute inset-0 bg-[#0d0f0b] opacity-0" />
          {/* Behind "Hold to play": the render of the film that plays first */}
          <div data-finale className="pointer-events-none absolute inset-0 overflow-hidden opacity-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-finale-img src={projectBySlug(GLIMPSES[0].slug).poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(13,15,11,0.45),transparent_38%),linear-gradient(180deg,rgba(13,15,11,0.82)_0%,rgba(13,15,11,0.62)_34%,rgba(13,15,11,0.28)_62%,rgba(13,15,11,0.85)_100%)]" />
          </div>
        </div>

        {/* Words */}
        <div data-depth="10" className="pointer-events-none absolute inset-0">
          <div data-title className="absolute inset-0 grid place-items-center px-6">
            <div className="flex flex-col items-center text-center">
              <h1 className="serif text-center leading-[0.9]">
                <span data-title-line className="ink-gradient block pr-[0.4em] text-right text-[clamp(2.6rem,6.5vw,6rem)]" style={{ fontStyle: "normal" }}>
                  Your Property,
                </span>
                <span data-title-line className="ink-gradient block text-[clamp(3.6rem,10vw,9.5rem)]">
                  Made cinematic.
                </span>
              </h1>
              <p data-title-line className="mt-6 max-w-[38rem] text-[clamp(1rem,0.9rem+0.4vw,1.2rem)] leading-snug text-ink/75">
                IDP AI Creative Studio turns your renders and property photos into finished marketing films in 24–48 hours.
                No film crew, no site shoot. Property reels from {formatAED(REEL.price)}.
              </p>
              <div data-title-line className="pointer-events-auto mt-7 flex flex-wrap justify-center gap-3">
                <SmartLink href="/#pricing" className={buttonClass("dark", "md")}>
                  See packages &amp; prices
                </SmartLink>
                <SmartLink href="/#preview" className={buttonClass("ghost-dark", "md", "bg-white/60 backdrop-blur")}>
                  Get a free 10-second preview
                </SmartLink>
              </div>
            </div>
          </div>
          <div data-cue className="absolute bottom-36 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[#3d6a66] opacity-0">
            <span className="hud-mono">Scroll</span>
            <ChevronDown className="size-4 animate-bounce" aria-hidden />
          </div>

          <div data-story-extra>
            <p data-t="still" className="ink-gradient absolute top-[14vh] left-[6vw] opacity-0 md:top-[16vh] md:left-[8vw]">
              <span className="serif block text-[clamp(1.2rem,2vw,1.8rem)]">from a</span>
              <span className="serif block text-[clamp(3rem,7vw,6.5rem)] leading-[0.9]" style={{ fontStyle: "normal" }}>
                Still render
              </span>
            </p>
            <p data-t="film" className="absolute right-[6vw] bottom-[22vh] text-right text-white opacity-0 drop-shadow-[0_2px_30px_rgba(0,0,0,0.45)] md:right-[8vw]">
              <span className="serif block text-[clamp(1.2rem,2vw,1.8rem)]">to a</span>
              <span className="serif block text-[clamp(3rem,7vw,6.5rem)] leading-[0.9]" style={{ fontStyle: "normal" }}>
                Moving film
              </span>
            </p>

            <div className="absolute inset-0 grid place-items-center px-6 text-center text-white">
              <div>
                <p data-t="arch" className="serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] opacity-0 drop-shadow-[0_0_30px_rgba(255,255,255,0.35)]" style={{ fontStyle: "normal" }}>
                  Architects first.
                </p>
                <p data-t="arch" className="serif mt-3 text-[clamp(1.4rem,3vw,2.6rem)] text-white/80 opacity-0">
                  Filmmakers second.
                </p>
              </div>
            </div>

            <p data-t="across" className="absolute top-[16vh] left-1/2 w-[90vw] -translate-x-1/2 text-center text-white opacity-0 drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)]">
              <span className="serif block text-[clamp(1.2rem,2vw,1.8rem)]">real films, across the</span>
              <span className="serif block text-[clamp(2.4rem,5.5vw,5rem)] leading-[0.95]" style={{ fontStyle: "normal" }}>
                UAE, Oman, KSA &amp; beyond
              </span>
            </p>

            <div className="absolute inset-x-0 top-[14vh] text-center">
              <p data-t="intro" className="light-gradient serif text-[clamp(1.8rem,3.4vw,3rem)] opacity-0">
                Introducing
              </p>
              <p data-t="intro" className="light-gradient serif text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[0.95] opacity-0" style={{ fontStyle: "normal" }}>
                IDP AI Creative Studio
              </p>
            </div>
          </div>
        </div>

        {/* Lens blur at the edges */}
        <div className="edge-blur" aria-hidden />

        {/* Hold to play */}
        <div ref={orbWrap} data-story-extra className="invisible absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0">
          <span data-ripple className="pointer-events-none absolute inset-0 rounded-full border-2 border-white/80 opacity-0" aria-hidden />
          <button
            type="button"
            aria-label="Hold to watch a project film"
            className="hold-orb relative grid cursor-pointer touch-none place-items-center rounded-full select-none"
            style={{ background: "radial-gradient(circle, rgba(184,216,46,0.18), rgba(21,23,19,0.25) 60%)" }}
            onPointerDown={startHold}
            onPointerUp={endHold}
            onPointerLeave={endHold}
            onPointerCancel={endHold}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                e.preventDefault();
                startHold();
              }
            }}
            onKeyUp={endHold}
          >
            <svg viewBox="0 0 120 120" className="absolute -inset-3 size-[calc(100%+24px)] -rotate-90" aria-hidden>
              <circle ref={ring} cx="60" cy="60" r="56" fill="none" stroke="#b8d82e" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
            </svg>
          </button>
          <span className="pointer-events-none absolute top-1/2 left-[calc(100%+22px)] -translate-y-1/2 font-[family-name:var(--font-geist-mono)] text-[1.4rem] leading-[1.05] font-bold text-white uppercase">
            Hold
            <br />
            to play
          </span>
        </div>

        <div data-flash className="pointer-events-none absolute inset-0 bg-white opacity-0" aria-hidden />
      </div>

      <FilmModal project={film} onClose={() => setFilm(null)} onNext={nextFilm} />
    </section>
  );
}
