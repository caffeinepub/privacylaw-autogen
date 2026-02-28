# PrivacyLaw AutoGen

## Current State

Version 9 is live. The app includes:
- Smart country → compliance flow with 10 frameworks (GDPR, UK DPA, India DPDP, CCPA, PIPEDA, Australia, LGPD, PDPA, APPI, HIPAA)
- Business type selector with auto-clauses
- Live two-column preview with section-level editor, saved drafts, multi-language output
- Export: PDF, DOC, TXT, copy; logo upload for PDF
- Internet Identity login + 5 pricing tiers (Free, Starter $12/yr, Professional $29/yr, Team $79/yr, Enterprise $199/yr) with multi-currency INR/USD/EUR/GBP
- AI Website Inspector with 60+ checks across 13 jurisdictions, domain-based fallback
- Landing page: hero, features, pricing, FAQ, testimonials, trust badges, footer
- Missing: China PIPL/CSL/DSL generator framework, South Africa POPIA generator framework, France CNIL and Germany BDSG country-specific generator content, 7-principles global compliance block in documents, ISO standards references, industry-specific clause injection, SCC data transfer clauses, data breach templates

## Requested Changes (Diff)

### Add
- **New pricing model**: replace annual-only with 4 billing cycles: Monthly, 3-Month, 6-Month, Annual (with discount badges showing savings vs monthly)
- **4 new plan tiers**: Basic, Premium, Pro, Ultra (replaces Free/Starter/Professional/Team/Enterprise)
- **China (PIPL)** framework data file added to generator country list
- **South Africa (POPIA)** framework data file added to generator country list
- **France (CNIL/GDPR)** and **Germany (BDSG)** country-specific addendum clauses inside GDPR framework
- **Global Compliance Statement block** prepended to every generated document (7 core principles)
- **ISO 27701 / ISO 27018 / SOC 2 / NIST** references in generated document security sections
- **Industry-specific clause injection**: Schools/Driving Schools → children's data + parental consent; Hospitals → health data + HIPAA NPP; E-commerce → PCI DSS + refund policy; Travel → location consent + PNR; FinTech → AML/KYC + PCI DSS
- **Standard Contractual Clauses (SCC)** section added for cross-border data transfer when user selects "stores data outside country"
- **Data Breach Response template** as new document type tab (alongside Privacy Policy, ToS, Cookie Policy)
- **Pricing section UI**: billing cycle toggle (Monthly / 3-Month / 6-Month / Annual), plan cards with savings badges, comprehensive comparison table updated for 4 new tiers

### Modify
- `planConfig.ts`: Replace 5 old tiers (free/starter/professional/team/enterprise) with 4 new tiers (basic/premium/pro/ultra), each with 4 billing cycle price points per currency
- `PricingSection.tsx`: Full rebuild with billing cycle toggle, discount badges, proper plan feature lists per tier, updated comparison table
- `countryFrameworkMapping.ts`: Add China (CN) and South Africa (ZA) with new framework IDs `china-pipl` and `south-africa-popia`
- `documentEngine.ts`: Inject global 7-principles block at document start, industry clauses based on business type, SCC clause if cross-border flag set
- Backend `main.mo`: Update subscription tier names and billing cycle support (basic/premium/pro/ultra + monthly/quarterly/biannual/annual)

### Remove
- Old 5-tier plan structure (free/starter/professional/team/enterprise) from planConfig and all UI references
- Annual-only pricing display — replaced by 4-cycle selector

## Implementation Plan

1. Create `src/frontend/src/data/countries/china-pipl.ts` — full PIPL/CSL/DSL framework data
2. Create `src/frontend/src/data/countries/south-africa-popia.ts` — full POPIA framework data
3. Update `countryFrameworkMapping.ts` — add CN (China) and ZA (South Africa) entries with new framework IDs
4. Update `planConfig.ts` — new 4-tier structure (Basic/Premium/Pro/Ultra) × 4 billing cycles × 4 currencies = 64 Stripe link slots, discount multipliers per cycle
5. Rebuild `PricingSection.tsx` — billing cycle toggle with savings badges, new plan cards, new comparison table
6. Update `documentEngine.ts` — global 7-principles intro block, industry-specific clause injection, SCC cross-border clause, ISO/SOC2/NIST references in security sections
7. Add Data Breach Response to `DocumentTypeTabs.tsx` and create `src/frontend/src/lib/breachEngine.ts`
8. Update backend `main.mo` — new tier names and billing cycle enum
9. Update `DashboardPage.tsx` — reflect new tier names and billing display
10. Update `Navigation.tsx` and plan badge styles for new 4 tiers
