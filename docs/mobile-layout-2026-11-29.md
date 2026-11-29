# AllBee public website mobile layout repair — 29 November 2026

## Confirmed issues and fixes

- Shared site-core CSS loaded after the page-specific CSS, overriding responsive service and feature card grids. At a 390px CSS viewport, the home service cards were three 94px tracks and text/CTAs clipped. The shared sheet now maintains one column through 600px and two columns on tablets through 1024px; desktop styles remain unchanged. Card padding, readable body copy and 44px CTA targets improve narrow-screen usability.
- Migrated inline styles had ID-level specificity that defeated the responsive layout for the home invitations showcase, digital marketing process and course photo gallery. Added media-query variants at matching specificity rather than relaxing CSP or reintroducing inline CSS.
- Invitation collection preview laptops and card action rows now fit narrow phones. Fixed misplaced closing tags on Housewarming and Business Launch collections so all catalogue cards share the intended grid and the collection CTA follows it.
- Narrow order-event choices use equal minmax columns, flexible text, smaller padding and sensible controls. Long portfolio preview URLs can wrap on mobile; header branding has flexible text and nonshrinking menu controls.
- Privacy settings are positioned away from the assistant mascot on phones. Consent remains opt-in; no tracking rules or customer data changed.
- Updated cache versions for the shared marketing and invitation CSS.

## Verification

`scripts/mobile-layout-check.mjs` uses Chrome DevTools device metrics instead of Chrome's minimum desktop-window size. A local server blocks external vendors and uses stubbed APIs; the test asserts the actual CSS viewport, checks the document and repaired grid/card boundaries, checks CTA text, invitation previews, collection structure, event choices, mobile menu, quote dialog and assistant visibility without submitting customer data. It exercises all 24 branded public HTML routes at 320, 375, 390, 414, 430, 768 and 820 CSS pixels (168 combinations). The static CSP and existing strict-CSP browser suites provide independent security/interaction regression coverage. Real iOS Safari/Android hardware, browser text scaling and third-party payment modal acceptance are not certified by Chromium emulation. Admin dashboards and invitation artwork are not redesigned.
