import { cn } from "@/lib/cn";

/** Soft white-to-mint sky: drifting light blobs and slow light rays from the top right. CSS only. */
export default function Atmosphere({ rays = true, className }: { rays?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 75% at 50% 50%, #ffffff 36%, #eef5e4 66%, #cfe2c3 100%)" }} />
      <span className="atmo-blob" style={{ left: "-12%", top: "8%", width: "46vw", height: "46vw", background: "#d4eaa4" }} />
      <span className="atmo-blob" style={{ right: "-14%", bottom: "-18%", width: "52vw", height: "52vw", background: "#bfe0d2", animationDuration: "24s", animationDelay: "-6s" }} />
      <span className="atmo-blob" style={{ left: "38%", top: "-22%", width: "34vw", height: "34vw", background: "#ffffff", opacity: 0.9, animationDuration: "16s" }} />
      {rays && <div className="atmo-rays" />}
    </div>
  );
}
