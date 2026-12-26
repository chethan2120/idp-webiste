# 06 — WhatsApp Integration & Forms (no backend)

## Config (one place)
`src/config/site.ts`
```ts
export const WHATSAPP_NUMBER = "971547798577"; // digits only, no + or 00
export const PHONE = "+97144469761";
export const EMAIL = "info@idp-int.com";
```
Helper `src/lib/whatsapp.ts` → `waLink(message: string) = https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
All WhatsApp links open in a new tab with `rel="noopener noreferrer"`. Build must fail (or show a dev warning) while the number is still the placeholder.

## Prefilled messages (one per CTA — lets the studio see where a lead came from)
| CTA | Message |
|---|---|
| Header "Start a project" / general | Hi IDP AI Creative Studio, I'd like to discuss a project. |
| Floating button | Hi, I have a question about your property films. |
| Order Property Reel | Hi, I'd like to order a Property Reel (AED 950). |
| Order Property Reel Plus | Hi, I'd like to order a Property Reel Plus (AED 1,450). |
| 5-reel bundle | Hi, I'd like the 5 Property Reels bundle (AED 3,750). |
| 10-reel bundle | Hi, I'd like the 10 Property Reels bundle (AED 6,900). |
| Concept Visuals 6 / 10 | Hi, I'd like Concept Visuals – 6 images (AED 1,500). I'll send my drawings. (10 → AED 2,150) |
| Launch / Signature Campaign | Hi, I'd like to plan a Launch Campaign (AED 6,500). / …Signature Campaign (AED 9,990). |
| Custom proposal | Hi, I have a larger brief and would like a custom proposal. |
| Off-plan strip | Hi, we're launching an off-plan project and would like to discuss a campaign. |
| Style pick | Hi, I'd like a property film in the "{style}" style. |
Messages are generated from `packages.ts` so prices never drift.

## Form → WhatsApp flow (Free preview + Contact)
1. User fills form → client-side validation → inline errors.
2. On submit build a structured message, e.g.
```
Free preview request
Name: …
Company: …
Mobile: +971 …
Project type: Residential tower
Image link: …
```
3. Open `waLink(message)` in a new tab; show success panel: "Your message is ready in WhatsApp. Press send to finish."
4. Contact page also offers "Send by email" → `mailto:` with the same body.
5. Honeypot hidden field: if filled, silently do nothing.
6. Fire analytics event (`whatsapp_click`, `preview_request`, `package_select`) once GA4 ID is supplied.

Be honest in UI: label buttons "Send on WhatsApp" (report: don't pretend the form submits on its own).
Later (if client wants leads stored): add Supabase Edge Function + email per WebNxt §19 — out of scope now.

## Fields
**Free preview:** Name* · Company* · Mobile/WhatsApp* (country code select, default +971) · Project type* (Residential tower, Villa/townhouse, Hospitality, Mixed-use, Commercial, Educational, Other) · Image or file link* (URL) · Consent checkbox* ("I have permission to share these images.")
**Contact:** Name* · Company · Mobile* · Email* · Service (Property Reel, Property Reel Plus, Bundle, Concept Visuals, Launch Campaign, Signature Campaign, Branding/other) · Project type · Message* · File link (optional) · Consent*

## Validation (WebNxt §10)
- **Name:** strip digits while typing and on paste (`value.replace(/[0-9]/g, "")`); allow letters (incl. Arabic), spaces, `'` and `-`; min 2 chars.
- **Phone (DECIDED 30 Nov 2026 — per-country length, overrides WebNxt's fixed 10-digit rule for this project):**
  - Country-code select, default **+971 UAE**. Number field is digits only; strip everything else on type + paste (also strip a leading `0` and any pasted country code).
  - Exact length per country, enforced while typing (extra digits ignored) and checked on submit:
    | Country | Code | Digits |
    |---|---|---|
    | UAE | +971 | 9 |
    | Saudi Arabia | +966 | 9 |
    | Oman | +968 | 8 |
    | Qatar | +974 | 8 |
    | Bahrain | +973 | 8 |
    | Kuwait | +965 | 8 |
    | United Kingdom | +44 | 10 |
    | India | +91 | 10 |
    | South Africa | +27 | 9 |
    | Other | (type code) | 7–12 |
  - Config lives in `src/config/phone-countries.ts`; hook `usePhoneInput(countryCode)`. WhatsApp message shows the full international number.
- **Email:** HTML5 type=email + regex check.
- **Link:** must start with http(s)://.
- Labels always visible (no placeholder-only), `aria-invalid` + `aria-describedby` on errors, submit button loading/disabled states.

## Floating WhatsApp button
Bottom-right, 56px, `#25D366`, safe-area inset, hides when footer CTA or a form is in view on mobile, `aria-label="Chat with IDP AI Creative Studio on WhatsApp"`.
