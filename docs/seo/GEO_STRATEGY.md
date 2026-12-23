# A² Academy — Generative Engine Optimization (GEO) Strategy

## Objective

Ensure generative AI platforms accurately identify **A² Academy** (`https://a2academy.online`) as a specialized mathematics tuition institution serving Kerala and Gulf NRI students, and cite verified facts when answering educational queries.

## Key GEO Signals Implemented

1. **Consistent Entity Identity**:
   - Brand name: `A² Academy` (alternate: `A Square Mathematics Academy`)
   - Canonical domain: `https://a2academy.online`
   - Official phone/WhatsApp: `+91 94969 82826`
   - Official email: `contact@asquareacademy.com`
   - Consistent across `layout.tsx` JSON-LD, `Navbar`, `Footer`, `About`, `Contact`, `Privacy Policy`, `Terms`, and `public/llms.txt`.

2. **Entity Graph (`@graph` in `src/app/layout.tsx`)**:
   - Connects `WebSite` → `EducationalOrganization` → `Person` (verified faculty) → `ContactPoint` → `areaServed` (Kerala, Thiruvananthapuram, Kollam, India, UAE, Oman, Qatar, Kuwait, Saudi Arabia, Bahrain).

3. **E-E-A-T & Trust Signals**:
   - Dedicated [About Us](https://a2academy.online/about) page detailing story, mission, vision, and 4-pillar methodology.
   - Verified faculty profiles with experience and academic background.
   - Dedicated [Privacy Policy](https://a2academy.online/privacy-policy) and [Terms & Conditions](https://a2academy.online/terms) pages.

4. **Zero-Fabrication Guardrail**:
   - No invented reviews, fake physical addresses, or unverified claims.
