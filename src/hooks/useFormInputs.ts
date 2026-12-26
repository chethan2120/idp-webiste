"use client";

import { useState } from "react";
import { countryByIso, DEFAULT_COUNTRY } from "@/config/phone-countries";

/** Name: strips digits on type and paste (WebNxt §10). */
export const cleanName = (v: string) => v.replace(/[0-9]/g, "").replace(/\s{2,}/g, " ");
export const isValidName = (v: string) => /^[\p{L}][\p{L}\s'’-]*[\p{L}]$/u.test(v.trim()) && v.trim().length >= 2;

/**
 * Phone: digits only, exact length per country (docs/06).
 * Strips letters/symbols, a leading 0 and a pasted country code; extra digits are ignored.
 */
export function usePhoneInput() {
  const [iso, setIso] = useState(DEFAULT_COUNTRY.iso);
  const [otherCode, setOtherCode] = useState("");
  const [number, setNumber] = useState("");
  const country = countryByIso(iso);
  const code = country.iso === "OTHER" ? otherCode : country.code;

  const clean = (raw: string) => {
    let d = raw.replace(/\D/g, "");
    if (raw.trim().startsWith("+") || raw.trim().startsWith("00")) {
      d = d.replace(/^00/, "");
      if (code && d.startsWith(code)) d = d.slice(code.length);
    } else if (code && d.length > country.max && d.startsWith(code)) {
      d = d.slice(code.length);
    }
    d = d.replace(/^0+/, "");
    return d.slice(0, country.max);
  };

  const changeCountry = (next: string) => {
    setIso(next);
    const c = countryByIso(next);
    setNumber((n) => n.slice(0, c.max));
  };

  const valid =
    number.length >= country.min &&
    number.length <= country.max &&
    (country.iso !== "OTHER" || /^\d{1,4}$/.test(otherCode));

  const expected = country.min === country.max ? `${country.max} digits` : `${country.min}–${country.max} digits`;

  return {
    iso,
    changeCountry,
    otherCode,
    setOtherCode: (v: string) => setOtherCode(v.replace(/\D/g, "").slice(0, 4)),
    number,
    setNumber: (raw: string) => setNumber(clean(raw)),
    country,
    valid,
    expected,
    full: `+${code} ${number}`,
    reset: () => setNumber(""),
  };
}

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isValidUrl = (v: string) => /^https?:\/\/\S+\.\S+/i.test(v.trim());
