# 03 — Sitemap & Page Structure

```
/                 Home (services, packages, pricing, preview, enquiry)
/projects/        Projects (all films, filter by category, video modal)
/contact/         Contact Us (enquiry form → WhatsApp, offices, direct lines)
/404              Custom branded 404
-- Phase B --
(landing page lives in its own repo: ../landing/)
-- Pending client --
/privacy/ /terms/ (report flags both as missing; add when client supplies text)
```
Section ids on Home for hash links: `#work #process #preview #styles #pricing #campaigns #studio #faq`.

Header (all pages): Logo (→ `/`, top) · Home · Projects · Contact Us · [Start a project] button (→ WhatsApp) · mobile menu.
Footer (all pages): logo, one-line studio description, Explore (Home, Projects, Pricing, Contact), Contact (WhatsApp, email, phone, address), offices, socials (when supplied), © 2026 IDP AI Creative Studio, "Design and Developed By WebNxt".
Floating WhatsApp button on all pages (safe-area aware, never covers CTAs on mobile).

---

## Page 1 — Home `/`
Rhythm: alternate dark (#151713) and ivory (#F1F0E9) sections. Lime only on buttons/details.

| # | Section | Bg | Content | Main animation |
|---|---|---|---|---|
| 1 | Hero | dark | Eyebrow, H1, subline, 2 CTAs, 3 proof chips (24–48h · From AED 950 · Architect-led). Full-bleed muted showreel loop with timecode + "Scroll" cue | Loader → SplitText line reveal, video mask expands from a frame to full-bleed |
| 2 | Proof strip | dark | Save time · No site shoot · Design kept faithful · Ready to publish | Slow marquee (pauses on hover/reduced-motion) |
| 3 | Before → After (`#work`) | ivory | Original render vs finished film, labelled. 15-sec sample | Pinned section, scrubbed clip-path wipe from still to video |
| 4 | What we make | ivory | 3 service pillars: Property Films · Concept Visuals · Launch Campaigns (+ link to wider studio services) | Cards rise with stagger; hover plays muted preview |
| 5 | How it works (`#process`) | dark | 3 steps + "one revision included" + CTA | Pinned horizontal step track (desktop), vertical on mobile |
| 6 | Free preview (`#preview`) | dark→lime accent | Offer bullets + short form (→ WhatsApp) | Form panel slides in; success state |
| 7 | Styles (`#styles`) | ivory | 6 playable silent clips: Architecture Facade Reveal · Architecture Flythrough · Cinematic · Detailed Interior Walkthrough · Dynamic Space Transition · Lifestyle and Human Experience | Hover-expand accordion (Flip) |
| 8 | Packages (`#pricing`) | ivory | Reel vs Reel Plus (2 cards) + 5/10 bundles row | Cards draw borders in, prices count up once |
| 9 | Visuals + Campaigns (`#campaigns`) | dark | Concept Visuals 6/10, Launch Campaign, Signature Campaign, custom work strip | Split layout, image parallax |
| 10 | Selected projects | dark | 4–6 featured films → "See all projects" `/projects/` | Horizontal drag/scroll gallery, cursor "Play" |
| 11 | Studio (`#studio`) | ivory | Creativity meets architecture. IDP parent, award, offices map-list, director photo (pending) | Image reveal, office list stagger |
| 12 | FAQ (`#faq`) | ivory | 10 questions, accordion | Height tween |
| 13 | Final CTA | dark | Big statement + Start my project / Chat on WhatsApp + off-plan strip in lime | Text scale on scroll |
| 14 | Footer | dark | as above | — |

## Page 2 — Projects `/projects/`
| # | Section | Content |
|---|---|---|
| 1 | Hero | H1 + one line + count of films + category chips |
| 2 | Filter bar | All · Residential · Hospitality · Mixed-Use · Commercial · Educational · Marketing (sticky) |
| 3 | Film grid | Cards: poster, title, location, year, duration, category. Hover = muted preview; click = full-screen video modal with controls |
| 4 | Featured case (optional) | One project told as "Original renders → Final film" |
| 5 | CTA band | "Have renders ready? Let's make the film." → WhatsApp + /contact/ |

Grid re-order on filter uses GSAP Flip. Categories as query-free client filter (static export safe). Optional later: `/projects/[slug]/` pages via `generateStaticParams`.

### Known projects (from live site — titles/locations as shown there, fix typos on our side)
| Film | Location | Date | Length | Category |
|---|---|---|---|---|
| Azura Marasi | Fujairah, UAE | Jul 2026 | 1:38 | Marketing |
| Millennium Hotel | Salalah, Oman | Jul 2026 | 1:25 | Marketing |
| ABA School | Salalah, Oman | Jul 2026 | 1:54 | Marketing |
| Nurseries | UAE | Oct 2026 | 2:51 | Marketing / Educational |
| Ghana Mixed-Use Development | Accra, Ghana | Sep 2026 | 1:59 | Hospitality / Mixed-Use |
| RAK Mixed-Use Development | Ras Al Khaimah, UAE | Mar 2026 | 1:45 | Hospitality / Mixed-Use |
| Najd Tower | Riyadh, KSA | Aug 2026 | 0:30 | Hospitality |
| Salalah Resort | Oman | Jul 2026 | 2:12 | Hospitality |
| Resort & Wellness Center | Uganda | Sep 2026 | 1:55 | Hospitality |
| PPP Schools | Abu Dhabi, UAE | Jul 2026 | 1:19 | Educational |
| Welwitchia University | Swakopmund, Namibia | 2024 | 1:10 | Educational |
| Mixed-Use Development UK | Birmingham, UK | Jan 2026 | 1:12 | Mixed-Use |
| Azaiba Mixed-Use Development | Muscat, Oman | May 2026 | 3:51 | Mixed-Use |
| Villa 4BHK | Dubai Hills, UAE | 2024 | 1:14 | Residential |
| Villa 5BHK | Jumeirah, UAE | 2024 | 0:34 | Residential |
| Kathban | Muscat, Oman | Jun 2026 | 1:14 | Residential |
| Dawn Properties | Dubai, UAE | 2024 | 1:34 | Residential |
| Fujairah Residential Tower | Fujairah, UAE | 2025 | 0:30 | Residential |
| 75 Villas Community Development | Oman | May 2026 | 1:18 | Residential |
| UK Villa | Birmingham, UK | Feb 2026 | 0:48 | Residential |
| Diriyah Gate 1 | Riyadh, KSA | Aug 2025 | 1:17 | Commercial |
| Al Namaa Business Park | Muscat, Oman | Jul 2026 | 1:14 | Commercial |

Posters and films were copied from the current site's public API (`/api/projects`, `/api/media/...`) into `public/media/projects/<slug>.{jpg,mp4}`; `src/config/projects.ts` points every project at them. Public use still needs client sign-off (docs/09).
Data file: `src/config/projects.ts` (typed array). Never hard-code projects in components.

## Page 3 — Contact Us `/contact/`
| # | Section | Content |
|---|---|---|
| 1 | Hero | H1 "Let's talk about your project" + 3 quick-action cards: WhatsApp (primary) · Call · Email |
| 2 | Enquiry form | Name, Company, WhatsApp/Mobile (country code + digits), Email, Service (dropdown from packages), Project type, Message, image/file link (optional), consent checkbox → opens WhatsApp with a filled message (+ "Email instead" fallback via mailto) |
| 3 | What happens next | 3 small steps: we reply (English/Arabic) → we confirm scope & price → production starts |
| 4 | Offices | Dubai HQ address (with Google Maps link), Riyadh, London, Johannesburg, Muscat |
| 5 | Mini FAQ | 3–4 pre-sale questions (delivery, VAT, revisions, file sharing) |

## Phase B — Landing (separate repo `../landing/`)
Vidimize order: hero → 15-sec example → 3 steps → free preview form → styles → 2 reel cards → bundles → visuals/campaign teaser → studio note → FAQ → CTA. No main nav distractions (logo + WhatsApp only). Every CTA → WhatsApp with its own prefilled text.
