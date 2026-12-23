# A² Academy — Answer Engine Optimization (AEO) Strategy

## Objective

Structure A² Academy's content so search engines (Google Featured Snippets, AI Overviews) and answer engines (ChatGPT Search, Perplexity, Gemini, Copilot) can extract accurate, direct answers without distortion.

## Implemented AEO Elements

1. **Question-Based FAQ Architecture (`src/components/FaqSection.tsx`)**:
   - Placed directly below the Hero section on `/` for immediate extractability.
   - Paired with `FAQPage` JSON-LD structured data matching visible text 1:1.
   - Covers core user-intent questions:
     - *What is A² Academy and which classes do you teach?*
     - *Are live interactive online classes available across Kerala and for Gulf NRI students?*
     - *Is one-to-one (1-on-1) online mathematics tuition available?*
     - *How does A² Academy help students who struggle with Mathematics?*
     - *What qualifications do the mathematics faculty have?*
     - *Do you provide KTU B.Tech Engineering Maths (M1, M2, M3) coaching?*
     - *How can students book a free trial class and enroll?*
     - *How are parents updated on their child's progress?*

2. **Structured Course & Syllabus Data (`src/data/tuitionStandards.ts`)**:
   - Clear grade/level, supported boards (`SSLC`, `CBSE`, `ICSE`, `IGCSE`, `DHSE`, `KTU`), schedule, and bulleted topic lists for every standard from Below 7th through Engineering & M.Sc Mathematics.

3. **Factual Grounding**:
   - All answers strictly reflect verified academy services, faculty credentials, and contact channels (`+91 94969 82826`, `contact@asquareacademy.com`).
