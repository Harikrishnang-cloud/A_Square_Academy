# A² Academy — LLM & AI Crawler Optimization

## 1. Crawler Distinction (`src/app/robots.ts`)

`robots.ts` separates crawlers into distinct policy groups while keeping `/api/` and `/_next/static/media/` disallowed:

| Category | User Agents | Policy on Public Pages |
| --- | --- | --- |
| Search Engines | `Googlebot`, `Bingbot`, `DuckDuckBot`, `Applebot`, `Slurp`, `Yandex`, `Baiduspider` | `Allow: /` |
| AI Search & Retrieval Agents | `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User` | `Allow: /` |
| AI Model Training Crawlers | `GPTBot`, `ClaudeBot`, `Google-Extended`, `Meta-ExternalAgent` | `Allow: /` (owner-controlled; can be switched to `Disallow: /` independently) |

> **Important Note:** Allowing a crawler in `robots.txt` permits retrieval/indexing, not guaranteed inclusion in AI-generated answers. Also, `robots.txt` is never used as a security boundary; `/api/enquiry` is protected by rate limiting, honeypot validation, and `X-Robots-Tag: noindex, nofollow`.

## 2. `/llms.txt` (`public/llms.txt`)

- Provides a concise, machine-readable markdown summary of A² Academy, official URL (`https://a2academy.online`), public routes, supported syllabuses, verified faculty, and contact channels.
- Treated as an experimental discovery aid rather than a ranking guarantee.
- `/llms-full.txt` was omitted to avoid duplicating content already cleanly structured across `/courses` and `/about`.
