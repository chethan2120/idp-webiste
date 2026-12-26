import { cn } from "@/lib/cn";

/** Bracketed micro-label, e.g. [ PACK 01 ] */
export default function Bracket({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("t-label t-mono inline-flex items-center gap-1.5", className)}>
      <span aria-hidden className="opacity-50">[</span>
      {children}
      <span aria-hidden className="opacity-50">]</span>
    </span>
  );
}
