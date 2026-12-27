# TechSMG (`techsmg.in`) — Developer & AI Agent Reference

End-to-end digital product studio, client showcase, and senior software freelancing website for **TechSMG** (`techsmg.in`), built as a **Next.js static export** hosted on **GitHub Pages**.

This document is structured so human developers and AI coding agents can understand the architecture, constraints, conventions, and update workflows without guesswork.

---

## 1. Tech Stack & Core Constraints

| Layer | Choice | Notes / Constraints |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) | Static export only (`output: "export"` in `next.config.ts`). **No** server actions, API routes, SSR, or runtime Node server. |
| **UI Library** | React 19 + TypeScript | Strict TypeScript (`tsconfig.json`). Avoid `setState` synchronously inside `useEffect` (enforced by ESLint `react-hooks/set-state-in-effect`). |
| **Styling** | Vanilla CSS + CSS Modules | Design tokens in `src/app/globals.css`. **Do not add Tailwind** unless explicitly requested. Light + `[data-theme="dark"]` supported. |
| **Icons** | `lucide-react` | Vector icons across UI sections. |
| **Linting** | ESLint 9 Flat Config | Configured in `eslint.config.mjs` (`docs/**` is ignored). |
| **Hosting** | GitHub Pages + GitHub Actions | Deployed via `.github/workflows/deploy.yml` from `main`. Custom domain: `techsmg.in` (`public/CNAME`). |
| **Lead Backend** | Google Apps Script + Sheets | `docs/google-apps-script.js` receives CORS-safe `text/plain` `POST`s from `QueryBuilderSection.tsx` via `NEXT_PUBLIC_QUERY_SCRIPT_URL`. |

---

## 2. Critical Static Export & GitHub Pages Rules

When modifying this repository, **always** preserve these rules:

1. **Dynamic `basePath` via `assetPath()`**:
   - In GitHub Actions, `actions/configure-pages@v5` outputs `steps.pages.outputs.base_path` (`/techsmghome` on `techsmgin.github.io/techsmghome/`, or `""` once `techsmg.in` custom domain is active).
   - `next.config.ts` sets `basePath` and `assetPrefix` from `process.env.NEXT_PUBLIC_BASE_PATH`.
   - Plain `<img>` tags do **not** automatically prepend Next.js `basePath`. **Always** wrap local image paths in `assetPath("/images/...")` from `src/data/siteConfig.ts`.
2. **Static Route Segments**:
   - `src/app/sitemap.ts` and `src/app/robots.ts` must keep `export const dynamic = "force-static";`.
3. **Images**:
   - `images: { unoptimized: true }` is required in `next.config.ts` for static export.
   - Ensure all files in `public/images/` have world-readable permissions (`chmod 644`).
4. **Files Required in `public/`**:
   - `public/CNAME` (`techsmg.in`) — preserves custom domain binding on every deploy.
   - `public/.nojekyll` — prevents GitHub Pages from ignoring `_next/` directories.
5. **Analytics (Must Preserve on All Pages/Layouts)**:
   - `src/app/layout.tsx` includes both:
     - **Cloudflare Web Analytics** (`https://static.cloudflareinsights.com/beacon.min.js`, token `321e2f038e3142c5b51f36b50e86a6b6`)
     - **Google Tag Manager / Analytics** (`https://www.googletagmanager.com/gtm.js?id=GTM-KXML5ZG5` + `dataLayer` initialization)
   - All routes under `src/app/` inherit `RootLayout` automatically; if any new standalone HTML page or custom layout is added in the future, **always include** both analytics snippets.

---

## 3. Repository Structure

```text
techsmghome/
├── .github/workflows/
│   └── deploy.yml                  # CI/CD: configure-pages -> npm ci -> next build -> deploy-pages
├── docs/
│   └── google-apps-script.js       # Google Apps Script doPost() handler for Sheets + Email alerts
├── public/
│   ├── CNAME                       # Custom domain: techsmg.in
│   ├── .nojekyll                   # Bypass Jekyll on GitHub Pages
│   └── images/                     # Static images (always reference via assetPath("/images/..."))
│       ├── techsmg-logo.png        # Business logo used in Navbar & Footer
│       ├── hero-studio-showcase.jpg
│       ├── client-puc-physicspeptalk.png
│       ├── client-physicspeptalk.png
│       ├── case-app-fintech.jpg
│       ├── case-web-commerce.jpg
│       └── case-seo-growth.jpg
├── src/
│   ├── app/
│   │   ├── globals.css             # Design tokens (light/dark), typography, shared button primitives
│   │   ├── icon.png                # Browser tab favicon (192x192, auto-linked by Next.js App Router)
│   │   ├── layout.tsx              # Google Fonts, SEO metadata, OpenGraph, JSON-LD, theme-init script
│   │   ├── not-found.tsx           # Branded static 404 page
│   │   ├── page.tsx                # Main single-page composition + cross-section Query state
│   │   ├── robots.ts               # Static robots.txt generator
│   │   └── sitemap.ts              # Static sitemap.xml generator
│   ├── components/
│   │   ├── Navbar.tsx / .module.css
│   │   ├── HeroSection.tsx / .module.css
│   │   ├── ServicesSection.tsx / .module.css
│   │   ├── ProcessSection.tsx / .module.css
│   │   ├── WorkSection.tsx / .module.css
│   │   ├── FreelancingSection.tsx / .module.css
│   │   ├── FaqSection.tsx / .module.css
│   │   ├── QueryBuilderSection.tsx / .module.css
│   │   └── Footer.tsx / .module.css
│   └── data/
│       ├── siteConfig.ts           # Brand config, contact channels, lead engineers, assetPath()
│       ├── servicesData.ts         # 4 service pillars + 4-phase delivery process
│       ├── caseStudiesData.ts      # Live clients & case studies rendered in WorkSection
│       ├── freelanceData.ts        # Tech stack matrix, 4 engagement models, principles
│       └── faqData.ts              # FAQs (also powers FAQPage JSON-LD in layout.tsx)
├── .env.example
├── eslint.config.mjs
├── next.config.ts
└── package.json
```

---

## 4. Common Update Workflows (Quick Reference)

| Task | Files to Edit | Notes |
| :--- | :--- | :--- |
| **Update phone, WhatsApp, email, or socials** | `src/data/siteConfig.ts` | Updates Navbar/Footer/Query Builder/JSON-LD automatically. |
| **Update Lead Engineers** | `src/data/siteConfig.ts` (`leadEngineers`) | Reflected in `FreelancingSection.tsx` and `Person` JSON-LD in `layout.tsx`. |
| **Add a new client or case study** | `public/images/<file>` + `src/data/caseStudiesData.ts` | Set `isFeaturedClient: true` and `liveUrl` for live client links. |
| **Edit services or delivery phases** | `src/data/servicesData.ts` | `queryKey` values must match `SERVICE_OPTIONS` in `QueryBuilderSection.tsx`. |
| **Edit freelance stack or engagement models** | `src/data/freelanceData.ts` | Each model routes into `#query` with `Software Freelancing` pre-selected. |
| **Edit FAQs** | `src/data/faqData.ts` | Automatically updates both `FaqSection.tsx` and `FAQPage` JSON-LD. |
| **Update logo or browser tab icon** | `public/images/techsmg-logo.png` + `src/app/icon.png` | Keep both optimized PNGs; `icon.png` is auto-served as favicon. |
| **Adjust colors / theme tokens** | `src/app/globals.css` | Edit `:root` (light) and `[data-theme="dark"]` variables. |

---

## 5. Lead Capture Architecture (`QueryBuilderSection` + Google Sheets)

`src/components/QueryBuilderSection.tsx` implements a 3-step interactive Scope & Query Builder (`#query`):

1. **Cross-Section Pre-Filling**:
   - `src/app/page.tsx` passes `preselectedServices`, `preselectedFreelanceMode`, and `key={presetVersion}` to `QueryBuilderSection` so clicking any Service CTA, Case Study `"Build Similar"`, or Freelancing `"Request Custom Quote"` resets and pre-fills Step 1 cleanly without `useEffect`.
2. **CORS-Safe Submission**:
   - Posts JSON with `Content-Type: text/plain;charset=utf-8` to `siteConfig.queryEndpoint` (`process.env.NEXT_PUBLIC_QUERY_SCRIPT_URL`) to avoid CORS preflight failures on `script.google.com`.
   - Includes a hidden honeypot input (`company_fax`) to filter bots.
3. **Graceful Fallbacks**:
   - Regardless of whether the Apps Script endpoint succeeds or is unset, the user receives a generated Reference ID (`TSMG-XXXXXX`) plus one-click **Send via WhatsApp**, **Open in Email Client**, and **Copy Brief** buttons.
4. **Google Apps Script (`docs/google-apps-script.js`)**:
   - Must be deployed as a Web App with **Execute as: `Me`** and **Who has access: `Anyone`** (otherwise browsers receive `HTTP 401`).
   - Automatically creates and populates the `Leads` tab in the attached Google Sheet (`TechSMG Leads`) and sends an email notification via `MailApp.sendEmail`.

---

## 6. Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server (http://localhost:3000)
npm run dev

# Full static verification (run before every commit/push)
npx tsc --noEmit
npm run lint
npm run build

# Test GitHub Pages subpath build locally
NEXT_PUBLIC_BASE_PATH="/techsmghome" npm run build
npx serve out
```

---

## 7. Deployment & Custom Domain (`techsmg.in`)

- **Automatic Deploy**: Every push to `main` or `initial-design` runs `.github/workflows/deploy.yml` and deploys `out/` to GitHub Pages.
- **Repository Variable (no Secrets required)**:
  - `NEXT_PUBLIC_QUERY_SCRIPT_URL` in **Settings → Secrets and variables → Actions → Variables** holds the Google Apps Script `/exec` URL.
- **GoDaddy DNS for `techsmg.in`**:
  - Root `@` `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `www` `CNAME` record: `techsmgin.github.io`
  - In GitHub **Settings → Pages → Custom domain**, enter `techsmg.in`, save, and enable **Enforce HTTPS** once DNS propagates.
