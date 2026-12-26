import { MSG } from "@/config/packages";
import { waLink } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";

/**
 * Bottom-right WhatsApp button, on every page, always visible.
 * On phones it sits just above whatever the HUD bottom bar is showing ("lift"), so it never covers
 * "Start a project" or the menu, and drops down when the bar is tucked away.
 * Rendered inside the HUD so it can step aside while the menu is open.
 */
const LIFT = {
  none: "bottom-[max(1rem,env(safe-area-inset-bottom))]",
  bar: "bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.75rem)]",
  pill: "bottom-[calc(max(1rem,env(safe-area-inset-bottom))+6.5rem)]",
};

export default function FloatingWhatsApp({ hidden = false, lift = "pill" }: { hidden?: boolean; lift?: keyof typeof LIFT }) {
  return (
    <a
      href={waLink(MSG.floating)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IDP AI Creative Studio on WhatsApp (opens in a new tab)"
      tabIndex={hidden ? -1 : 0}
      className={cn(
        "wa-pulse pointer-events-auto fixed z-[60] grid size-14 place-items-center rounded-full bg-wa text-white shadow-[0_12px_32px_-6px_rgba(37,211,102,0.65),inset_0_-4px_10px_-4px_rgba(0,80,30,0.45)] transition-[transform,opacity,bottom] duration-500 ease-[var(--ease-out)] hover:scale-110 sm:size-16 md:size-[72px]",
        "right-[max(1rem,env(safe-area-inset-right))] md:right-6",
        LIFT[lift],
        "sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]",
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100",
      )}
    >
      <WhatsAppIcon className="size-7 drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)] sm:size-8 md:size-9" />
    </a>
  );
}
