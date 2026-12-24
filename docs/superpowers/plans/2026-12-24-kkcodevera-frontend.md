# KK CodeVera Website & Custom Admin Panel (Frontend) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete, responsive, animated KK CodeVera IT company public website and custom manual Admin Panel in React + TypeScript matching the Figma `v3 – Clean UI` design system and all Requirements PDF features (frontend-only with `localStorage`-persisted repository layer ready for Django REST API + SQLite integration).

**Architecture:** Single React + TypeScript + Vite + Tailwind CSS v4 SPA split into two route surfaces (`PublicLayout` for marketing/enquiry/career pages and `AdminLayout` for the custom role-aware back-office CRM/CMS). All domain data (leads, services, industries, projects, testimonials, jobs, applications, team, FAQs, blog posts, site settings, analytics) flows through a typed store/repository (`src/data/store.tsx`) backed by `localStorage` so edits in `/admin` reflect live across the public site. Motion uses GSAP + ScrollTrigger + Framer Motion with `prefers-reduced-motion` compliance.

**Tech Stack:** React 19, TypeScript (strict), Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, GSAP + `@gsap/react`, Framer Motion, Lucide React (zero emojis), Vitest + Testing Library.

## Global Constraints
- Visual fidelity to Figma `v3 – Clean UI` (`17:25`): `Montserrat` Bold headings + `DM Sans` Regular/Medium body, palette `#06244C`, `#073A78`, `#8DBB26`, `#3F6609`, `#B7DB62`, `#EEF3FA`, `#F1F7E4`, `#4E5D75`, `#C9D8EF`, `#D9E2EF`, `1200px` centered container, `20px` card radius, `12px` button radius.
- **Zero emojis anywhere** in public UI or Admin UI — use `lucide-react` SVG icons, custom `KK` SVG marks, and real local imagery (`public/images/`).
- **No Django default admin**: `/admin` is a custom-built manual React UI supporting role-based views (`Admin`, `Sales`, `Editor`, `HR`).
- Accessibility & Motion: >= 4.5:1 contrast, visible focus rings, keyboard-accessible menu drawer/modals, `prefers-reduced-motion` respected, responsive across `375px`, `768px`, `1024px`, `1440px`.

## Review Focus
- Form spam protection & rate limit: repeated quote/contact submissions within cooldown window must show clear feedback without losing user input.
- Resume file validation: only `.pdf` and `.docx` files `<= 5 MB` are accepted; oversized or invalid file types show inline error near the input.
- Live Admin <-> Public sync: hiding/reordering a service or publishing a project/job in `/admin` immediately updates public pages without reload.
- Role-based Admin views: Sales sees Dashboard + Leads; HR sees Dashboard + Jobs/Applications; Editor sees Content modules; Admin sees everything including Settings & Staff Users.
- No horizontal overflow or clipped drawer/navbar on `375px` mobile viewports.

---

## Phases

### Phase 1: Foundation, Design Tokens, Real Assets & Core Shell
- Configure Tailwind v4 + Google Fonts (`Montserrat`, `DM Sans`) + CSS custom properties matching Figma tokens.
- Store typed domain models & initial realistic seed data (`src/types/domain.ts`, `src/data/seed.ts`, `src/data/store.tsx`) with `localStorage` persistence and reset capability.
- Build reusable brand marks (`KKMark`, `KKLogoFull` using `public/images/kk-logo-full.jpg` & Figma SVGs), `PrimaryButton`, `AccentBar`, `PageBanner`, `Navbar` (with active state + `v4` responsive Slide-Out Menu Drawer), `Footer`, `WhatsAppButton`, and `ScrollProgress` / GSAP `MotionSection` primitives.
- Configure Vitest + `tsconfig` + initial store/navigation unit tests.

### Phase 2: Core Figma Public Pages & Smooth Motion
- `HomePage` (`/`): Hero with gradient `#EEF3FA -> #F1F7E4`, animated `KKMark`, `"What we build"` 1+2 bento grid (`Web development` `#06244C`, `Mobile apps` `#F1F7E4`, `Custom software` `#EEF3FA`), 3 trust cards (`See it first`, `Weekly updates`, `Support after launch`), plus smooth Testimonials strip & Newsletter CTA.
- `ServicesPage` (`/services`): Banner + 6-card grid from store (visible + ordered), linking to `/services/:slug`.
- `IndustriesPage` (`/industries`): Banner + 6 industry cards from store.
- `WorkPage` (`/work`): Banner + filterable by service/industry + real project images linking to `/work/:slug`.
- `ProcessPage` (`/how-we-work`): Banner + 4 numbered steps + expandable FAQ accordion + Common questions cards.
- `AboutPage` (`/about`): Banner + `"What we care about"` + `"Our team"` with real portraits.
- `CareersPage` (`/careers`): Banner + open roles list + quick apply flow.
- `ContactPage` (`/contact`) & `RequestSentPage` (`/contact/sent`): Quote form + `"What happens next"` card.

### Phase 3: PDF Public Flows, Detail Views, Forms & Legal Pages
- `ServiceDetailPage` (`/services/:slug`): Benefits, technologies, service-specific FAQ, inline quote form.
- `ProjectDetailPage` (`/work/:slug`): Problem, solution, result metrics, real screenshots gallery.
- `JobDetailPage` (`/careers/:slug`): Role overview + Resume upload (`.pdf`/`.docx` `<= 5 MB` validation) + creates `Application` in store.
- `BlogPage` (`/blog`) & `BlogDetailPage` (`/blog/:slug`): Category filter + search + articles.
- `SearchModal` / `SiteSearch`: Global quick search across services, projects, and blog posts (`Cmd/Ctrl+K` or header trigger).
- `PrivacyPage` (`/privacy`), `TermsPage` (`/terms`), `NotFoundPage` (`*`), and SEO `usePageMeta` hook (clean titles & meta descriptions per route).
- Spam protection: math/interactive CAPTCHA + cooldown rate-limiter on quote & application forms.

### Phase 4: Custom Manual Admin Panel (`/admin`)
- `AdminLoginPage` (`/admin/login`): Branded KK CodeVera login with demo role quick-fill (`Admin`, `Sales`, `Editor`, `HR`).
- `AdminLayout`: Custom high-craft sidebar shell, role-gated navigation, search, notifications badge, live link back to public site.
- `DashboardOverview` (`/admin`): Visits & form submission analytics charts (SVG/CSS), recent leads & applications, conversion funnel.
- `LeadsManager` (`/admin/leads`): Filterable table, status pipeline (`New -> Contacted -> Proposal sent -> Won / Lost`), detail drawer, staff assignment, internal notes, CSV export.
- `CatalogManager` (`/admin/catalog`): Services & Industries CRUD, visibility toggle, up/down ordering.
- `PortfolioManager` (`/admin/portfolio`): Projects & Testimonials CRUD, image upload/preview, publish toggle.
- `ContentManager` (`/admin/content`): Team members, FAQs, and Blog posts CRUD.
- `CareersManager` (`/admin/careers`): Open/Closed jobs CRUD + Applications pipeline (`New -> Shortlisted -> Interview -> Selected / Rejected`), notes, resume download/preview.
- `SettingsUsersManager` (`/admin/settings`): Company contact details (email, phone, WhatsApp, city, address), social links, legal pages text, and Staff user accounts + roles.

### Phase 5: QA, Accessibility, Verification & GitHub Push
- Full TypeScript check (`npx tsc --noEmit`), Vitest suite (`npx vitest run`), production build (`npm run build`), and live browser visual & responsive check via browser/devtools if available.
- Commit cleanly and push `main` to `https://github.com/devam6744/KKcodevera.git`.
