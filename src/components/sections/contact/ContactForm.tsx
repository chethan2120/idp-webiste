"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Field, Honeypot, describedBy } from "@/components/ui/Field";
import PhoneField from "@/components/ui/PhoneField";
import FormSuccess from "@/components/ui/FormSuccess";
import { buttonClass } from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { PROJECT_TYPES } from "@/config/content";
import { SERVICE_OPTIONS } from "@/config/packages";
import { EMAIL } from "@/config/site";
import { cleanName, isValidEmail, isValidName, isValidUrl, usePhoneInput } from "@/hooks/useFormInputs";
import { mailtoLink, waLink } from "@/lib/whatsapp";

type Key = "name" | "phone" | "email" | "message" | "link" | "consent";
type Errors = Partial<Record<Key, string>>;

/** Contact enquiry -> WhatsApp (primary) or email (fallback). No backend. */
export default function ContactForm() {
  const phone = usePhoneInput();
  const [v, setV] = useState({ name: "", company: "", email: "", service: "", type: "", message: "", link: "" });
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState("");

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = k === "name" ? cleanName(e.target.value) : e.target.value; // read now, not inside the updater
    setV((s) => ({ ...s, [k]: value }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!isValidName(v.name)) e.name = "Please enter your name (letters only).";
    if (!phone.valid) e.phone = `Enter a valid number: ${phone.expected} after the country code.`;
    if (!isValidEmail(v.email)) e.email = "Please enter a valid email address.";
    if (v.message.trim().length < 10) e.message = "Tell us a little about the project (10 characters or more).";
    if (v.link.trim() && !isValidUrl(v.link)) e.link = "Links must start with http:// or https://";
    if (!consent) e.consent = "Please agree so we can contact you about this enquiry.";
    return e;
  };

  const body = () =>
    [
      "New enquiry",
      `Name: ${v.name.trim()}`,
      v.company.trim() && `Company: ${v.company.trim()}`,
      `Mobile: ${phone.full}`,
      `Email: ${v.email.trim()}`,
      v.service && `Service: ${v.service}`,
      v.type && `Project type: ${v.type}`,
      v.link.trim() && `File link: ${v.link.trim()}`,
    ]
      .filter(Boolean)
      .join("\n") + `\n\n${v.message.trim()}`;

  const submit = (channel: "whatsapp" | "email") => {
    if (trap) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`ct-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    if (channel === "email") {
      window.location.href = mailtoLink(EMAIL, `Project enquiry – ${v.name.trim()}`, body());
      return;
    }
    const href = waLink(body());
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  if (sentHref) return <FormSuccess href={sentHref} onReset={() => setSentHref("")} />;

  const input = (k: "name" | "email" | "company", label: string, opts: { required?: boolean; type?: string; auto?: string }) => (
    <Field id={`ct-${k}`} label={label} required={opts.required} error={errors[k as Key]}>
      <input
        id={`ct-${k}`}
        type={opts.type ?? "text"}
        className="field-input"
        autoComplete={opts.auto}
        value={v[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k as Key]}
        aria-describedby={describedBy(`ct-${k}`, errors[k as Key])}
        required={opts.required}
      />
    </Field>
  );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("whatsapp");
      }}
      className="relative grid gap-5 sm:grid-cols-2"
      aria-label="Project enquiry"
    >
      <Honeypot value={trap} onChange={setTrap} />
      {input("name", "Name", { required: true, auto: "name" })}
      {input("company", "Company", { auto: "organization" })}
      <PhoneField id="ct-phone" phone={phone} error={errors.phone} />
      {input("email", "Email", { required: true, type: "email", auto: "email" })}
      <Field id="ct-service" label="Service">
        <select id="ct-service" className="field-input" value={v.service} onChange={set("service")}>
          <option value="">Not sure yet</option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="ct-type" label="Project type">
        <select id="ct-type" className="field-input" value={v.type} onChange={set("type")}>
          <option value="">Select…</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field id="ct-message" label="Message" required error={errors.message} className="sm:col-span-2">
        <textarea
          id="ct-message"
          rows={5}
          className="field-input resize-y"
          placeholder="Project name, location, what you need and when."
          value={v.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("ct-message", errors.message)}
          required
        />
      </Field>
      <Field id="ct-link" label="Image or file link" error={errors.link} hint="Google Drive, Dropbox, WeTransfer…" className="sm:col-span-2">
        <input
          id="ct-link"
          type="url"
          inputMode="url"
          className="field-input"
          placeholder="https://"
          value={v.link}
          onChange={set("link")}
          aria-invalid={!!errors.link}
          aria-describedby={describedBy("ct-link", errors.link, "Google Drive, Dropbox, WeTransfer…")}
        />
      </Field>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            id="ct-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-ink"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "ct-consent-err" : undefined}
          />
          <span>I agree to be contacted about this enquiry, and I have permission to share any images I send.</span>
        </label>
        {errors.consent && (
          <p id="ct-consent-err" className="field-error mt-2 text-sm" role="alert">
            {errors.consent}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className={buttonClass("dark", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-[1.15em]" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={() => submit("email")} className={buttonClass("ghost-dark", "lg", "w-full sm:w-auto")}>
          <Mail className="size-4" aria-hidden />
          Prefer email? Send by email
        </button>
      </div>
      <p className="text-xs text-mute-l sm:col-span-2">
        Both buttons open your own app with the message filled in. Nothing is sent until you press send there.
      </p>
    </form>
  );
}
