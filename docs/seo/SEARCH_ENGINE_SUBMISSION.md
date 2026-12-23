# A² Academy — Search Engine Submission & Indexing Checklist

**Canonical Production URL:** `https://a2academy.online`  
**Sitemap URL:** `https://a2academy.online/sitemap.xml`  
**Robots URL:** `https://a2academy.online/robots.txt`  
**LLMs Summary URL:** `https://a2academy.online/llms.txt`

> **Status:** Codebase and metadata support are ready. Manual verification and submission must be completed by the site owner after deploying to production.

---

## 1. Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** property (`a2academy.online`) or **URL Prefix** (`https://a2academy.online`).
2. Verify ownership via DNS TXT record (recommended for domain-wide coverage) **or** set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` in Vercel environment variables and redeploy.
3. Submit sitemap: `https://a2academy.online/sitemap.xml`.
4. Use **URL Inspection → Request Indexing** for:
   - `https://a2academy.online/`
   - `https://a2academy.online/courses`
   - `https://a2academy.online/about`
   - `https://a2academy.online/contact`

## 2. Microsoft Bing Webmaster Tools & IndexNow

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import from Google Search Console or verify `a2academy.online` via DNS / `NEXT_PUBLIC_BING_SITE_VERIFICATION=<token>`.
2. Submit `https://a2academy.online/sitemap.xml`.
3. Enable **IndexNow** in Bing Webmaster Tools (or via Vercel/CI post-deploy ping) for faster indexing on Bing, DuckDuckGo, and Yandex.

## 3. Google Analytics 4 & Google Business Profile

- **GA4**: Create a GA4 web data stream for `https://a2academy.online` and track `contact` form submissions and `tel:` / `wa.me` clicks as conversion events.
- **Google Business Profile**: Only create/verify if A² Academy operates an eligible physical tuition center with staffed hours and signage (online-only services are not eligible for a physical pin).
