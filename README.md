# TechSMG (`techsmg.in`)

End-to-end digital product studio & senior software freelancing website built with **Next.js static export** (`output: 'export'`), designed for **free hosting on GitHub Pages** under custom domain **`techsmg.in`**.

## Key Features

- **Digital Business Capabilities**: App Development, Custom Websites & SaaS, Technical SEO & Core Web Vitals, and Online Business Transformation.
- **Integrated Software Freelancing Section**: Senior engineering profile, categorized tech stack matrix, and 4 engagement models with direct **Request Custom Quote** workflows.
- **3-Step End-to-End Scope & Query Builder**: Pre-fills automatically when clicking any service, case study, or freelance engagement CTA, and logs inquiries to **Google Sheets + Email** via Google Apps Script (with instant WhatsApp and `mailto:` fallbacks).
- **Technical SEO Built-In**: Static pre-rendered HTML, OpenGraph & Twitter cards, JSON-LD (`ProfessionalService`, `Person`, `FAQPage`), `sitemap.xml`, `robots.txt`, and `CNAME` (`techsmg.in`).
- **Editorial Light & Dark Themes**: Warm alabaster editorial light mode with an optional obsidian dark mode toggle persisted in `localStorage`.

---

## Local Development

```bash
npm install
npm run dev
```

To verify the production static export locally:

```bash
npm run build
npx serve out
```

---

## Customizing Content & Contact Details

All business details, services, case studies, freelance stack, and FAQs live in `src/data/`:

- `src/data/siteConfig.ts` — Brand name, email (`hello@techsmg.in`), WhatsApp number, GitHub, LinkedIn, and `NEXT_PUBLIC_QUERY_SCRIPT_URL`.
- `src/data/servicesData.ts` — Core digital service pillars and 4-phase delivery process.
- `src/data/caseStudiesData.ts` — Case study cards, impact metrics, and preview images (`public/images/`).
- `src/data/freelanceData.ts` — Tech stack matrix, engagement models, and engineering principles.
- `src/data/faqData.ts` — Frequently asked questions (also drives the `FAQPage` JSON-LD schema).

---

## Free Google Sheets Query Setup

1. Create a new Google Sheet (e.g., **TechSMG Leads**).
2. Go to **Extensions → Apps Script**.
3. Copy the contents of [`docs/google-apps-script.js`](docs/google-apps-script.js) into `Code.gs` and save.
4. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Copy the Web App URL (ending in `/exec`).
6. In your GitHub repo, go to **Settings → Secrets and variables → Actions → Variables** and create:
   - Name: `NEXT_PUBLIC_QUERY_SCRIPT_URL`
   - Value: your Apps Script `/exec` URL

For local testing, copy `.env.example` to `.env.local` and paste the same URL.

---

## Free GitHub Pages & `techsmg.in` Custom Domain Setup

1. **Make Repository Public** *(required for free GitHub Pages on a free GitHub account)*:
   - Repo **Settings → Danger Zone → Change repository visibility → Make public**.
2. **Enable GitHub Pages**:
   - Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Configure DNS for `techsmg.in`** at your domain registrar:
   - Add four `A` records for `@` pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add a `CNAME` record for `www` pointing to `techsmgin.github.io`.
4. **Enforce HTTPS** in **Settings → Pages** once DNS propagates (`public/CNAME` automatically binds `techsmg.in` on every build).
