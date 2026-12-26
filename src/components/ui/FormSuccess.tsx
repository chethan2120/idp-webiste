import { Check } from "lucide-react";
import { buttonClass } from "./Button";
import WhatsAppIcon from "./WhatsAppIcon";

/** Honest success state: the message is waiting in WhatsApp, not sent yet. */
export default function FormSuccess({ href, onReset }: { href: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-start gap-5 py-6" role="status">
      <span className="grid size-12 place-items-center rounded-full bg-lime text-lime-ink">
        <Check className="size-6" aria-hidden />
      </span>
      <p className="t-h3">Your message is ready in WhatsApp.</p>
      <p className="max-w-md opacity-75">Press send and we&apos;ll take it from there. WhatsApp didn&apos;t open? Use the button below.</p>
      <div className="flex flex-wrap gap-3">
        <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
          <WhatsAppIcon className="size-[1.15em]" />
          Open WhatsApp again
        </a>
        <button type="button" onClick={onReset} className="h-12 px-2 text-sm underline underline-offset-4 opacity-75 hover:opacity-100">
          Start a new message
        </button>
      </div>
    </div>
  );
}
