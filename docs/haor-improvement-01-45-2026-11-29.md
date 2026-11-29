# AllBee website HAOR 01–45 — execution checkpoint
Baseline: 3c05b65, 29 November 2026. Worktree: /Users/hajihaz/projects/.haor/allbee-improvement45-20261129. Scope: existing HVD identity and functionality, no live customer writes or financial transactions during tests.
Status key: V = implemented or regression-verified within stated scope; P = partial, acceptance outstanding; G = external owner/access/evidence gate; O = open.
| Item | Status | Evidence / next action |
|---|---|---|
|01 Payment integration|G|Razorpay and webhook readiness false; honest request-only fallback; owner merchant credentials and sandbox acceptance.|
|02 Payment webhook/refund|P|Synthetic signatures, amount binding and deduplication pass; sandbox merchant tests required.|
|03 Invitation E2E|P|Browser reaches request-only confirmation; no real customer submission, payment or fulfillment.|
|04 Admin MFA|G|36 synthetic checks pass; production legacy; owner enrollment and recovery before cutover.|
|05 CRM lead capture|P|Allowlisted interests and guarded form; live capture/notifications not tested.|
|06 WAF/rate limits|G|Existing application rate guards; Vercel team authorization required for edge policy.|
|07 Backup/restore|G|Synthetic encrypted restore passes; production private backup and restore drill require access and isolated target.|
|08 Physical device test|G|210 browser-emulated layouts pass; physical device acceptance outstanding.|
|09 Mobile performance|P|Mobile static hero, bounded retries, offscreen/hidden pause; measured Core Web Vitals pending.|
|10 Accessibility|P|Focus, labels, keyboard order options and landmarks; full assistive technology audit pending.|
|11 Homepage positioning|V|Build. Learn. Grow. and updated public copy.|
|12 HVD spacing/type|P|Typography regression passes; further design review pending.|
|13 Standard controls|P|Shared compare/search/quote controls; full consistency review pending.|
|14 Navigation|P|Existing navigation preserved, new course links; full navigation review pending.|
|15 Animation/clutter|P|Heavy mobile motion disabled, visibility/reduced-motion handling; remaining visual review.|
|16 Dark consistency|P|New shared controls use existing tokens; full dark-theme audit pending.|
|17 Guided quote|V|Service-dependent project scope and prefilled contact form.|
|18 Package comparison|V|Website and marketing comparison with quote boundaries.|
|19 Dedicated courses|V|Six published-price/duration course detail pages; canonical routes and sitemap.|
|20 Admission/batches|P|Course-specific enquiry; actual dates/trainers/availability require verified information.|
|21 About/team|P|Responsive photos and mobile names; identity and content verification outstanding.|
|22 Portfolio filtering|V|Search plus existing category filters and result count.|
|23 Case studies|P|Existing project details preserved; separate verified outcome pages outstanding.|
|24 Contact/support|V|Structured business, course, APN, and support enquiries; actual live submissions excluded.|
|25 Invitation filters|V|Existing category/package controls plus saved-only view.|
|26 Client logos|G|Need approved client identities and logo permission.|
|27 Testimonials|G|Need real, approved customer reviews; no fabricated proof.|
|28 Registration|G|Need verified business registration details.|
|29 Google Business|G|Need verified profile and owner access.|
|30 Service FAQs|V|Nine source-based service FAQs across services, web development and digital marketing; course FAQs retained.|
|31 Local SEO|P|Nagore context and six canonical course routes; verified GBP/local evidence pending.|
|32 Titles/descriptions|V|Eight major pages refined; new pages have individual metadata.|
|33 Search content|P|Six course detail pages; broader source-backed service content pending.|
|34 Privacy-safe analytics|V|Direct legacy dispatch removed; opt-in tracker tests pass, no customer/form details sent. Conversion measurement remains limited to approved public actions.|
|35 CRM reporting|V|Recorded paid value excludes failed/refunded/cancelled and conflicting payments; deduplicated payment IDs and distinct linked-lead conversion tested. Not reconciled net revenue.|
|36 Contextual AI|V|Public course knowledge, normalized routes and page-specific prompt suggestions.|
|37 Guided AI selection|V|Non-sensitive guidance and contact handoff; synthetic provider checks, live provider acceptance pending.|
|38 APN enquiry|V|Approved category and contact routing; no invented commissions or account access.|
|39 Order/delivery UX|P|Honest payment state and bounded retry; real fulfillment test pending.|
|40 Favorites|V|Local template IDs only, saved-only filter.|
|41 Compare invitations|V|Maximum two designs, tags and packages, keyboard accessible controls.|
|42 PWA|P|Manifest shortcuts; physical install test pending. No private data caching.|
|43 Performance regression|V|Five source asset size budgets and six course price/duration/route checks integrated in CI; not field Core Web Vitals.|
|44 Monitoring|V|Scheduled read-only production monitoring verified successful on 28 November (run 46135648257); alert delivery not independently verified.|
|45 Final acceptance|P|Local suite passed; deployment and remaining gates outstanding.|
## Verification
75 HTML files, 124 images; static audit zero issues. 30 public pages x seven CSS widths = 210 pairs. 27 strict-CSP representative browser interactions; 71 synthetic security checks, 36 MFA checks, 15 analytics tests; pricing, API, template, reference upload/sink, synthetic backup and migration checks pass. No real orders, payments, customer records or production credentials altered. HVD fonts unchanged; demo HTML untouched. Second batch modifies two admin pages only for reporting scripts/labels. User's separate original checkout is not modified.
## Recovery
Mac disk exhaustion recovered by removing only the identified orphaned synthetic Chrome profile. Do not remove user data. Production Vercel team allbee requires authorization (403). Continue from this isolated branch / deployed main with remaining safe tasks first; verify GitHub CI and production routes before release acceptance.

## Release evidence
First release f355f6f deployed successfully by Vercel. GitHub static audit run 46239686141 and Pages run 46239685736 succeeded. Production 47 read-only smoke checks and six new course routes passed. Second batch: reporting accuracy, source-backed service FAQs, stale disabled form field exclusion and CI asset/customer-journey budgets. Full local mobile/CSP/security/analytics regressions passed. Production payment and webhook still false; Apps Script/CRM/email/tracking configured but live flows not certified. Remaining P items are not owner gates unless explicitly identified.
