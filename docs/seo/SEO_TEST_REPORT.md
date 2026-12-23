# A² Academy — SEO Validation & Test Report

**Test Date:** December 23, 2026  
**Canonical Domain:** `https://a2academy.online`

---

## 1. Automated Code & Lint Checks

| Check | Scope | Result |
| --- | --- | --- |
| `npx eslint` | `src/app/**`, `src/components/**` | Run after final edits (see final report for exact command & output) |
| `npx next build` (Sandbox) | Full production build | Blocked in offline sandbox only by `next/font/google` fetching `Plus Jakarta Sans` from `fonts.googleapis.com`; must be verified in networked environment / Vercel |

## 2. Technical SEO Verification Matrix

- **Unique Metadata per Route**:
  - `/` (`src/app/layout.tsx`) — canonical `/`
  - `/about` (`src/app/about/layout.tsx`) — canonical `/about`
  - `/courses` (`src/app/courses/layout.tsx`) — canonical `/courses`
  - `/contact` (`src/app/contact/layout.tsx`) — canonical `/contact`
  - `/privacy-policy` (`src/app/privacy-policy/layout.tsx`) — canonical `/privacy-policy`
  - `/terms` (`src/app/terms/layout.tsx`) — canonical `/terms`
  - 404 (`src/app/not-found.tsx`) — `robots: { index: false, follow: true }`
- **Structured Data (`application/ld+json`)**:
  - `EducationalOrganization`, `WebSite`, `ContactPoint`, `ImageObject`, `Person` (4 faculty) in `src/app/layout.tsx`
  - `FAQPage` (8 questions) in `src/components/FaqSection.tsx`
  - `ItemList` / `Course` / `CourseInstance` in `src/app/courses/layout.tsx`
  - `BreadcrumbList` in `src/components/Breadcrumbs.tsx`
- **Crawlers & Security**:
  - `src/app/robots.ts` allows search & AI retrieval crawlers on `/`, disallows `/api/`.
  - `src/app/sitemap.ts` includes all 6 public routes on `https://a2academy.online`.
  - `public/llms.txt` present and aligned with site data.
  - `next.config.ts` enforces `www.a2academy.online` → `https://a2academy.online` permanent redirect, `X-Robots-Tag: noindex, nofollow` on `/api/:path*`, and security headers.

## 3. Post-Deployment Checks to Run Live

1. Run Google Rich Results Test on `https://a2academy.online`, `https://a2academy.online/courses`, and `https://a2academy.online/about`.
2. Run PageSpeed Insights / Lighthouse (Mobile & Desktop) on the live Vercel URL.
3. Verify `curl -I https://www.a2academy.online` returns `308` → `https://a2academy.online/`.
