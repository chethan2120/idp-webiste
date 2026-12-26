# 07 — SEO

Production domain: **https://aistudio.idp-int.com** (confirm this site replaces the current one at the same domain). Set once as `SITE_URL` in `src/config/site.ts`; use `metadataBase`.

## Page metadata
| Page | Title | Description |
|---|---|---|
| `/` | AI Property Video Production UAE \| IDP AI Creative Studio | Turn property photos and architectural renders into cinematic marketing films in 24–48 hours. Property reels from AED 950, launch campaigns and concept visuals. |
| `/projects/` | Property Films & Architectural Animation Projects \| IDP AI Creative Studio | Watch property films we've made for residential, hospitality, mixed-use, commercial and education projects across the UAE, Oman, KSA and beyond. |
| `/contact/` | Contact IDP AI Creative Studio \| Property Video Studio in Dubai | Start your property film on WhatsApp or send an enquiry. Studio HQ in Al Barsha, Dubai, with offices in Riyadh, London, Johannesburg and Muscat. |
| `/property-videos/` (B) | Property Videos for UAE Developers & Brokers \| IDP AI Creative Studio | Finished property reels from your renders or photos in 24–48h. From AED 950, free 10-second preview. |

Each page: canonical, OG title/description/image (1200×630 per page), og:url, twitter `summary_large_image`, robots index/follow. 404 = noindex.

## Headings (Home)
H1: "Your property. Made cinematic." — keep keyword support in the sub-line ("cinematic property marketing videos from your photos and renders"). Then one H2 per section (from 03/04). One H1 per page.

## Keywords (relevance, volumes unverified)
Primary: real estate video production Dubai · property video production UAE · AI property video production · architectural animation Dubai · real estate marketing videos · cinematic property videos · architectural renders to video · property photo to video service.
Secondary: real estate reels Dubai · off-plan property marketing · architectural visualisation UAE · 3D rendering to video · hotel marketing videos · masterplan fly-through · Arabic property marketing videos · real estate video production Saudi Arabia · AI video production Oman.
Placement: hero sub (cinematic property videos) · before/after (renders to video) · process (photos to video) · styles (luxury property videos) · pricing (real estate video packages) · campaigns (off-plan launch films) · studio (architectural creative production) · footer (Dubai, UAE & GCC).

## Structured data (JSON-LD, only true facts)
- `Organization` (+ `parentOrganization` IDP Engineering Consultancy, logo, sameAs socials when supplied)
- `LocalBusiness`/`ProfessionalService` for Dubai HQ (address, phone, email) — no ratings
- `WebSite`
- `Service` + `Offer` per package (AED prices from packages.ts)
- `FAQPage` for Home FAQ
- `VideoObject` per public film on /projects/ (name, thumbnailUrl, duration ISO 8601, uploadDate) once video URLs exist
- `BreadcrumbList` on /projects/ and /contact/

## Files
`src/app/sitemap.ts` + `src/app/robots.ts` (both work with static export — confirm with `node_modules/next/dist/docs`), canonical URLs with trailing slash. Image alt text describes the project ("Aerial film still of Salalah Resort, Oman").

## Targets
Lighthouse ≥ 90 on all four categories · LCP ≤ 2.5s (hero poster as LCP, video after) · CLS ≤ 0.1 · INP ≤ 200ms.
