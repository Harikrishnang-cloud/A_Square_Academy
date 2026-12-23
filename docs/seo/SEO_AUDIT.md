# A² Academy — Initial SEO, AEO, GEO & Technical Audit

**Production Domain:** `https://a2academy.online`  
**Framework:** Next.js 16.4.3 (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)  
**Audit Date:** December 23, 2026

---

## 1. Architecture & Public Routes

| Route | Purpose | Initial Rendering Mode |
| --- | --- | --- |
| `/` | Home (Hero, FAQ, Services, Popular Classes, Partners, Tutors) | Client Component (`"use client"`) |
| `/courses` | Full curriculum & batch explorer (`StandardsGrid`) | Client Component (`"use client"`) |
| `/about` | Academy story, mission, vision, methodology, faculty | Client Component (`"use client"`) |
| `/contact` | Enquiry form, trial class booking, phone/WhatsApp/email | Client Component (`"use client"`) |
| `/privacy-policy` | Student & parent data protection policy | Client Component (`"use client"`) |
| `/terms` | Enrollment, fee, conduct, and IP terms | Client Component (`"use client"`) |
| `/api/enquiry` | POST endpoint for enquiry form (rate-limited + honeypot) | API Route Handler |

---

## 2. Issues Identified During Audit

1. **Missing Page-Level Metadata & Canonicals**: Subpages (`/courses`, `/about`, `/contact`, `/privacy-policy`, `/terms`) were `"use client"` pages without route `layout.tsx` metadata exports, causing every route to inherit `/` title, description, and canonical `/`.
2. **Home Page Client Directive**: `src/app/page.tsx` had `"use client"` at the top despite using no client hooks directly.
3. **Missing Custom 404 Page**: No `src/app/not-found.tsx` existed for unmatched URLs.
4. **Incomplete Structured Data**:
   - Root `layout.tsx` only had `EducationalOrganization` without `WebSite`, `ContactPoint`, `Person` (faculty), or Gulf NRI `areaServed` entries.
   - `/courses` lacked `ItemList` / `Course` / `CourseInstance` JSON-LD.
   - Subpages lacked `BreadcrumbList` navigation and JSON-LD.
5. **Crawler & AI Discovery**:
   - `robots.ts` had only a generic `*` rule without explicit directives for search engines, AI retrieval agents, and AI training bots.
   - No `/llms.txt` file existed.
6. **Canonical Host Redirects & Security Headers**:
   - `next.config.ts` lacked `www.a2academy.online` → `https://a2academy.online` permanent redirect, `X-Robots-Tag: noindex, nofollow` on `/api/:path*`, and HTTP security headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
7. **Verification Metadata**: No `verification` config in `layout.tsx` for Google Search Console or Bing Webmaster Tools.
8. **Image Format Config**: `next.config.ts` did not explicitly enable `["image/avif", "image/webp"]`.
