# A² Academy — Ongoing SEO, AEO & GEO Maintenance Plan

## Monthly Checks

1. **Google Search Console & Bing Webmaster Tools**:
   - Review Index Coverage / Page Indexing for any `404`, soft `404`, or redirect errors.
   - Check Enhancements → **FAQ** and **Breadcrumbs** rich results for structured data warnings.
   - Monitor top queries across Kerala & Gulf NRI locations.
2. **Core Web Vitals**:
   - Check Mobile LCP, INP, and CLS in Search Console and PageSpeed Insights after any UI or image updates.

## When Adding or Updating Content

- **New Courses/Batches**: Add entries to `src/data/tuitionStandards.ts` (automatically updates `StandardsGrid` and `/courses` `Course` JSON-LD).
- **New Faculty**: Update `src/components/TutorsSection.tsx`, the `Person` entries in `src/app/layout.tsx`, and `public/llms.txt` together so entity data stays 100% consistent.
- **New Public Pages**:
  1. Add a route `layout.tsx` (or Server Component `metadata` export) with unique `title`, `description`, and self-referencing `alternates.canonical`.
  2. Add `<Breadcrumbs items={[...]} />` to the page.
  3. Add the route to `src/app/sitemap.ts` and `public/llms.txt`.
- **AI Crawler Policy**: Review `src/app/robots.ts` quarterly if you wish to change permissions for AI training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Meta-ExternalAgent`).
