# A² Academy — SEO Implementation Summary

**Production Domain:** `https://a2academy.online`

---

## 1. Metadata & Server Rendering

- Converted `src/app/page.tsx` to a Server Component by removing unnecessary `"use client"`.
- Added route-level `layout.tsx` metadata exports for all public subpages:
  - `src/app/about/layout.tsx` (`canonical: /about`)
  - `src/app/courses/layout.tsx` (`canonical: /courses` + `ItemList`/`Course` JSON-LD)
  - `src/app/contact/layout.tsx` (`canonical: /contact`)
  - `src/app/privacy-policy/layout.tsx` (`canonical: /privacy-policy`)
  - `src/app/terms/layout.tsx` (`canonical: /terms`)
- Updated `src/app/layout.tsx` with:
  - `metadataBase: new URL("https://a2academy.online")`
  - Open Graph & Twitter card images (`/a2-academy-logo.png`)
  - Optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` support.

## 2. Technical SEO, Redirects & Security

- Added `src/app/not-found.tsx` with `noindex, follow` robots directive and navigation links.
- Added `src/components/Breadcrumbs.tsx` with visible breadcrumb pills and `BreadcrumbList` JSON-LD across `/about`, `/courses`, `/contact`, `/privacy-policy`, and `/terms`.
- Updated `next.config.ts`:
  - `images.formats: ["image/avif", "image/webp"]`
  - Permanent redirect (`308`) from `www.a2academy.online` → `https://a2academy.online/:path*`
  - Security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
  - `X-Robots-Tag: noindex, nofollow` on `/api/:path*`.

## 3. Structured Data (Schema.org)

- **Root (`src/app/layout.tsx`)**: `@graph` with `EducationalOrganization`, `WebSite`, `ContactPoint`, `ImageObject` (logo), and `Person` profiles for verified faculty (`Anjana S`, `Abhijith T U`, `Anand Mohan`, `Hari Krishnan G`).
- **Home (`src/components/FaqSection.tsx`)**: `FAQPage` JSON-LD matching the 8 visible FAQ items.
- **Courses (`src/app/courses/layout.tsx`)**: `ItemList` of `Course` and `CourseInstance` entries generated from `src/data/tuitionStandards.ts`.
- **Subpages (`src/components/Breadcrumbs.tsx`)**: `BreadcrumbList` JSON-LD.
