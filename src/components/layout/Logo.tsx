import SmartLink from "@/components/shared/SmartLink";
import { cn } from "@/lib/cn";
import { MEDIA } from "@/config/site";

/** IDP Ai mark (PNG from the client's current site) + wordmark. Swap for the official SVG when it arrives (docs/09). */
export default function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <SmartLink
      href="/"
      onNavigate={onNavigate}
      aria-label="IDP AI Creative Studio, home"
      className={cn("group inline-flex items-center gap-2.5 leading-none", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={MEDIA.logoMark} alt="" width={32} height={32} className="size-8 rounded-[7px]" />
      <span className="flex flex-col">
        <span className="text-[0.95rem] font-semibold tracking-tight">AI Creative Studio</span>
        <span className="text-[0.65rem] uppercase tracking-[0.18em] opacity-60">by IDP International</span>
      </span>
    </SmartLink>
  );
}
