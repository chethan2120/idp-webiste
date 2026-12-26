import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { waLink } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

type Variant = "lime" | "dark" | "light" | "ghost" | "ghost-dark" | "whatsapp";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap select-none transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-out)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<Variant, string> = {
  lime: "bg-lime text-lime-ink hover:bg-lime-2",
  dark: "bg-ink text-ivory hover:bg-ink-3",
  light: "bg-ivory text-ink hover:bg-white",
  ghost: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory/5",
  "ghost-dark": "border border-ink/25 text-ink hover:border-ink hover:bg-ink/5",
  whatsapp: "bg-wa text-[#052e16] hover:bg-[#3ae07a]",
};
const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
};

export const buttonClass = (variant: Variant = "lime", size: Size = "md", className?: string) =>
  cn(base, variants[variant], sizes[size], className);

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  icon?: "arrow" | "whatsapp" | "none";
};

const Arrow = () => (
  <ArrowUpRight
    className="size-[1.05em] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
    aria-hidden
  />
);

/** Internal link button. */
export function ButtonLink({ href, variant, size, className, children, icon = "arrow" }: CommonProps & { href: string }) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {icon === "whatsapp" && <WhatsAppIcon className="size-[1.15em]" />}
      <span>{children}</span>
      {icon === "arrow" && <Arrow />}
    </Link>
  );
}

/** Opens WhatsApp with a prefilled message in a new tab. */
export function WhatsAppButton({
  message,
  variant = "lime",
  size,
  className,
  children,
  icon = "whatsapp",
}: CommonProps & { message: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, size, className)}
      data-wa
    >
      {icon === "whatsapp" && <WhatsAppIcon className="size-[1.15em]" />}
      <span>{children}</span>
      {icon === "arrow" && <Arrow />}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
