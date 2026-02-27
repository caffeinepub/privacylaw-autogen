# PrivacyLaw AutoGen

## Current State
The app has a working AI Website Privacy Inspector (InspectorPage.tsx) with 14 rule-based checks covering GDPR, CCPA, Cookie Law, Security, Transparency, and Children Safety. The backend fetches live HTML via IC HTTP outcalls. The inspector is country-agnostic — it applies the same rule set regardless of which country the website is from.

## Requested Changes (Diff)

### Add
- Country/jurisdiction auto-detection from URL TLD (.in → India, .uk → UK, .eu → EU, .de/.fr/.es/.it etc → GDPR, .ca → Canada, .au → Australia, .br → Brazil, .sg → Singapore, .jp → Japan, .us/.com → GDPR + CCPA depending on context)
- Manual country/jurisdiction override dropdown for when TLD is ambiguous (.com sites)
- 50+ granular inspection checks organized into country-specific and global rule sets:
  - **Global (all countries)**: Privacy policy presence, HTTPS, contact info, forms with notice, cookie disclosure, ToS, data retention, DPO/contact, sub-processor disclosure, children's data, AI/profiling disclosure, right to erasure mention, data portability mention
  - **GDPR (EU + EEA + UK)**: Art. 6 lawful basis, Art. 7 consent withdrawal, Art. 13/14 full transparency, Art. 17 right to erasure, Art. 20 data portability, Art. 22 automated decision-making, Art. 25 privacy by design mention, Art. 30 records of processing, Art. 32 security measures, Art. 33 breach notification, DPO appointment, supervisory authority reference, international transfer clause (Art. 46/49), ePrivacy consent, SCC/BCR mention for transfers
  - **UK GDPR / DPA 2018**: ICO registration number, ICO contact reference, UK adequacy decision mention, PECR compliance for emails, UK-specific supervisory authority
  - **India DPDP 2023**: Data fiduciary disclosure, consent manager reference, Data Protection Board mention, significant data fiduciary indicators, children's digital rights (§9), cross-border data transfer restrictions
  - **CCPA/CPRA (California)**: "Do Not Sell My Personal Information" link, opt-out mechanism, California Consumer Privacy Rights, data broker disclosure, sensitive PI categories
  - **Canada PIPEDA**: PIPEDA compliance statement, Privacy Commissioner reference, accountability principle
  - **Australia Privacy Act**: Privacy Commissioner of Australia reference, APP entities disclosure, cross-border disclosure requirement
  - **Brazil LGPD**: ANPD reference, legal basis under Art. 7, DPO appointment, international transfer consent
  - **Singapore PDPA**: PDPC reference, DPO mandatory notice, 3-day breach notification, DNC registry compliance
  - **Japan APPI**: PPC reference, third-party provision disclosure, cross-border transfer rules
  - **HIPAA (US Healthcare)**: Notice of Privacy Practices, PHI definition, BAA requirement indicators
  - **Global security checks**: CSP headers hint, HSTS indication, mixed content, outdated JS libraries known for vulnerabilities
  - **Global tracker detection**: 20+ ad/analytics networks including TikTok, Twitter, LinkedIn, Pinterest, Snapchat, Criteo, DoubleClick, Bing UET, Hotjar, FullStory, LogRocket, Clarity
- "Generate Complete Fix Package" button per issue — deep-links to generator page pre-populated with detected country + business type
- "Generate All Fixes" master button that opens generator with the most critical detected country/framework
- Enhanced compliance score with letter grade (A-F) and breakdown by category
- "Applicable Laws" section showing all frameworks detected as relevant for the inspected website
- Estimated fine range per critical issue (e.g., "GDPR fines up to €20M or 4% global turnover")
- PDF report download option in addition to TXT
- Re-inspect button to re-run after making changes

### Modify
- InspectorPage.tsx: full rewrite of analyzeHtml() to use the country-aware, 50+ check engine
- InspectorPage.tsx: add jurisdiction detection logic and manual override UI
- InspectorPage.tsx: upgrade IssueCard to show fine range + "Fix This" button
- InspectorPage.tsx: upgrade score display to show letter grade (A=90+, B=75+, C=60+, D=45+, F=<45)
- InspectorPage.tsx: add "Applicable Frameworks" summary panel
- backend/main.mo: improve inspectWebsite to send realistic browser headers to reduce bot-blocking
- Loading steps: expand to 12 steps reflecting new depth of analysis
- Report generation: include country-specific context, fine ranges, applicable laws

### Remove
- Nothing removed — all existing features preserved

## Implementation Plan
1. Create `src/frontend/src/lib/inspectionEngine.ts` — full 50+ check engine with country-aware rule sets, jurisdiction detection from TLD, fine ranges, fix suggestions
2. Rewrite `InspectorPage.tsx` — integrate new engine, add jurisdiction UI, upgraded scoring, "Generate Fix" buttons, PDF report, applicable frameworks panel
3. Upgrade `src/backend/main.mo` — improve HTTP headers in inspectWebsite outcall to mimic real browser and improve fetch success rate across global TLDs
4. Validate (tsc + eslint + build)
