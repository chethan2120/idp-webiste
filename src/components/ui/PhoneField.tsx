"use client";

import { PHONE_COUNTRIES } from "@/config/phone-countries";
import type { usePhoneInput } from "@/hooks/useFormInputs";
import { Field, describedBy } from "./Field";

type Phone = ReturnType<typeof usePhoneInput>;

export default function PhoneField({ id, phone, error, label = "WhatsApp / mobile" }: { id: string; phone: Phone; error?: string; label?: string }) {
  const hint = `${phone.country.iso === "OTHER" ? "Country code, then number" : `+${phone.country.code}`} · ${phone.expected}`;
  return (
    <Field id={id} label={label} required error={error} hint={hint}>
      <div className="flex gap-2">
        <select
          aria-label="Country code"
          className="field-input w-[8.5rem] shrink-0"
          value={phone.iso}
          onChange={(e) => phone.changeCountry(e.target.value)}
        >
          {PHONE_COUNTRIES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.iso === "OTHER" ? "Other" : `${c.name} +${c.code}`}
            </option>
          ))}
        </select>
        {phone.country.iso === "OTHER" && (
          <input
            aria-label="Country code digits"
            className="field-input w-20 shrink-0"
            inputMode="numeric"
            placeholder="+code"
            value={phone.otherCode ? `+${phone.otherCode}` : ""}
            onChange={(e) => phone.setOtherCode(e.target.value)}
          />
        )}
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          className="field-input min-w-0 flex-1"
          value={phone.number}
          // Room for a pasted, formatted number ("+971 50 123 4567", "+44 (0) 7700 900 123"); clean() trims it to the digits.
          maxLength={24}
          onChange={(e) => phone.setNumber(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, error, hint)}
          required
        />
      </div>
    </Field>
  );
}
