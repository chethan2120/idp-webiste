"use client";

import { useState } from "react";
import { Field, Honeypot, describedBy } from "@/components/ui/Field";
import PhoneField from "@/components/ui/PhoneField";
import FormSuccess from "@/components/ui/FormSuccess";
import { buttonClass } from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { PROJECT_TYPES } from "@/config/content";
import { cleanName, isValidName, usePhoneInput } from "@/hooks/useFormInputs";
import { waLink } from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "company" | "phone" | "type" | "consent", string>>;

/** Free preview request -> structured WhatsApp message (docs/06). */
export default function PreviewForm() {
  const phone = usePhoneInput();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState("");

  const validate = (): Errors => {
    const e: Errors = {};
    if (!isValidName(name)) e.name = "Please enter your name (letters only).";
    if (company.trim().length < 2) e.company = "Please enter your company.";
    if (!phone.valid) e.phone = `Enter a valid number: ${phone.expected} after the country code.`;
    if (!type) e.type = "Choose a project type.";
    if (!consent) e.consent = "Please confirm you can share these images.";
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (trap) return; // bot
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`pv-${first}`)?.focus();
      return;
    }
    const msg = [
      "Free preview request",
      `Name: ${name.trim()}`,
      `Company: ${company.trim()}`,
      `Mobile: ${phone.full}`,
      `Project type: ${type}`,
      "I'll send my render or photo in this chat.",
    ].join("\n");
    const href = waLink(msg);
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  if (sentHref) return <FormSuccess href={sentHref} onReset={() => setSentHref("")} />;

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2" aria-label="Request a free preview">
      <Honeypot value={trap} onChange={setTrap} />
      <Field id="pv-name" label="Name" required error={errors.name}>
        <input
          id="pv-name"
          className="field-input"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(cleanName(e.target.value))}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("pv-name", errors.name)}
          required
        />
      </Field>
      <Field id="pv-company" label="Company" required error={errors.company}>
        <input
          id="pv-company"
          className="field-input"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          aria-invalid={!!errors.company}
          aria-describedby={describedBy("pv-company", errors.company)}
          required
        />
      </Field>
      <div className="sm:col-span-2">
        <PhoneField id="pv-phone" phone={phone} error={errors.phone} />
      </div>
      <Field id="pv-type" label="Project type" required error={errors.type} className="sm:col-span-2">
        <select
          id="pv-type"
          className="field-input"
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-invalid={!!errors.type}
          aria-describedby={describedBy("pv-type", errors.type)}
          required
        >
          <option value="" disabled>
            Select…
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            id="pv-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-lime"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "pv-consent-err" : undefined}
          />
          <span>I have permission to share the images I send.</span>
        </label>
        {errors.consent && (
          <p id="pv-consent-err" className="field-error mt-2 text-sm" role="alert">
            {errors.consent}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button type="submit" className={buttonClass("lime", "lg", "w-full")}>
          <WhatsAppIcon className="size-[1.15em]" />
          Request my free preview
        </button>
        <p className="text-xs leading-relaxed opacity-65">
          This opens WhatsApp with your details filled in. Send your render or photo in the same chat.
        </p>
      </div>
    </form>
  );
}
