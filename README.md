# KK CodeVera Website & Custom Admin Panel (Frontend)

Official frontend implementation for **KK CodeVera** (*Code smart. Create impact.*), built to match the `v3 – Clean UI` Figma design and the full Requirements Specification.

## Stack (Frontend Phase)
- **React 19 + TypeScript (strict)** + **Vite 8**
- **Tailwind CSS v4** with exact Figma color & typography tokens (`Montserrat` + `DM Sans`)
- **GSAP + ScrollTrigger & Framer Motion** (`prefers-reduced-motion` compliant)
- **Lucide React** SVG icons & official `KK` vector mark + generated local imagery (zero emojis)
- **Vitest + Testing Library** for unit & integration verification

## Routes Implemented
### Public Website
- `/` — Home (Hero, "What we build" bento, trust promises, featured work, testimonials, newsletter)
- `/services` & `/services/:slug` — Services catalog & detail page with benefits, technologies, FAQ, and inline quote form
- `/industries` — Industries served
- `/work` & `/work/:slug` — Projects portfolio with service/industry filters & Problem/Solution/Result case studies
- `/how-we-work` — 4-step process & interactive FAQ
- `/about` — Company story, values, and team profiles
- `/careers` & `/careers/:slug` — Open roles & job application with PDF/DOCX resume validation (`<= 5 MB`)
- `/contact` & `/contact/sent` — Quote/enquiry form with spam protection + confirmation screen
- `/blog` & `/blog/:slug` — Categorized articles
- `/privacy`, `/terms`, `*` (404)

### Custom Manual Admin Panel (`/admin`)
Built completely from scratch in React (no default Django admin UI) with role-based access (`Admin`, `Sales`, `Editor`, `HR`):
- `/admin/login` — Staff sign-in with 1-click role preview
- `/admin` — Dashboard KPIs, 7-day visits/submissions chart, lead funnel
- `/admin/leads` — Leads CRM (`New -> Contacted -> Proposal sent -> Won / Lost`), staff assignment, notes, CSV export
- `/admin/catalog` — Services & Industries CRUD, visibility toggles, up/down ordering
- `/admin/portfolio` — Projects & Testimonials CRUD + image upload
- `/admin/content` — Team members, FAQs, and Blog posts CRUD
- `/admin/careers` — Jobs CRUD & Applications pipeline (`New -> Shortlisted -> Interview -> Selected / Rejected`)
- `/admin/settings` — Company contact details, legal text, and staff accounts

## Scripts
```bash
npm install
npm run dev
npm run build
npx vitest run
npm run lint
```
