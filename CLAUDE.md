# IDP AI Creative Studio — Website (WebNxt)

@AGENTS.md

Read these before any build work. They are the source of truth for this project.

| File | What it holds |
|---|---|
| [docs/01-PROJECT-BRIEF.md](docs/01-PROJECT-BRIEF.md) | Client, scope, phases (website first, landing page later), tone rules |
| [docs/02-SERVICES-AND-PRICING.md](docs/02-SERVICES-AND-PRICING.md) | Every package, price, deliverable. Single source of truth for numbers |
| [docs/03-SITEMAP-AND-PAGES.md](docs/03-SITEMAP-AND-PAGES.md) | Section-by-section structure of Home, Projects, Contact (+ landing later) |
| [docs/04-COPY-DECK.md](docs/04-COPY-DECK.md) | Proposed website wording (our own, not copied) |
| [docs/05-DESIGN-DIRECTION.md](docs/05-DESIGN-DIRECTION.md) | 3 inspiration sites (70/20/10), tokens, typography, animation system |
| [docs/06-WHATSAPP-AND-FORMS.md](docs/06-WHATSAPP-AND-FORMS.md) | WhatsApp links, prefilled messages, form flow + validation |
| [docs/07-SEO.md](docs/07-SEO.md) | Titles, meta, keywords, schema, sitemap/robots |
| [docs/08-BUILD-PLAN.md](docs/08-BUILD-PLAN.md) | Ordered build steps + done checklist |
| [docs/09-OPEN-QUESTIONS.md](docs/09-OPEN-QUESTIONS.md) | Things the client must confirm. Never invent answers to these |
| [TASK.md](TASK.md) | One-line change log. Update after every meaningful change |
| `docs/reference/` | Client files: old HTML proposal, improvement report PDF, pricing PDF |

## Non-negotiables
- Follow the `webnxt-project-standards` skill. **Exception: no Supabase / no backend** for now. Forms hand off to WhatsApp.
- Next.js 16 App Router, `output: "export"`, `trailingSlash: true`, `images.unoptimized`. `npm run build` must produce `out/`.
- This Next.js version differs from training data: check `node_modules/next/dist/docs/` before using an API.
- Hosting: Hostinger (`out/` + `.htaccess`) and Vercel (`vercel.json`).
- Pages: `/` Home, `/projects/` Projects, `/contact/` Contact. Nav = Home · Projects · Contact Us (+ "Start a project" CTA).
- Every route change starts at scroll top (Lenis must be reset too). Hash links (`/#pricing`) still jump to their section.
- Footer credit: "Design and Developed By [WebNxt](https://webnxt.co)".
- Name field strips digits. Phone: country-code select (default +971) + digits only + exact length per country (UAE 9, KSA 9, Oman 8, UK 10 …, table in docs/06). This overrides WebNxt's fixed 10-digit rule.
- GSAP for all animation (ScrollTrigger, SplitText, Flip are free in GSAP 3.13+). Lenis for smooth scroll. Respect `prefers-reduced-motion`.
- Never invent testimonials, stats, awards, client logos or office claims. Use only what is in docs/ or confirmed by the client.
- Copy must be plain, confident, marketing-led. No AI-buzzword phrasing ("unleash", "revolutionise", "seamless", "cutting-edge", "elevate").

## Installed skills (project, from skills.sh)
frontend-design · ui-ux-pro-max · impeccable · gsap-core / scrolltrigger / timeline / plugins / react / performance / utils · seo · ponytail · caveman
