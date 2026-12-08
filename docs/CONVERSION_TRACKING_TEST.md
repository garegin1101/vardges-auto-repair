# Conversion measurement validation (staged, not deployed)

## What has been prepared
- `measurement-events.js` listens for clicks on `tel:+13236774777` across homepage, booking, free-estimate, and thank-you pages.
- If `window.dataLayer` already exists, it pushes `starline_phone_click` with `contact_method` and `page_path`.
- This event is **phone-link intent**, NOT a connected phone call, qualified lead, or Google Ads conversion.
- No Google tag ID has been found in reviewed source files; the listener alone cannot send an event to GA4/Ads.
- Free-estimate form uses FormSubmit and redirects to `/estimate-received/`. Do not count a mere page visit as a confirmed lead without verifying the form succeeded.

## Blockers for an end-to-end confirmation
1. Identify and verify the **actual GA4 measurement ID / GTM container ID** authorized for starlinecollision.com and the intended Ads conversion actions. Do not guess IDs.
2. Confirm a consent-compliant tag is installed and loads on all applicable pages, and that the correct container receives `starline_phone_click`.
3. In Tag Assistant preview, tap a phone link without making a paid ad click. Confirm the event is received once, with page path, on desktop and mobile.
4. Inspect GA4 DebugView / Realtime to confirm event ingestion, and Google Ads conversion import / mapping if appropriate. Keep click-intent separate from connected call conversions.
5. To measure **actual calls**, verify Google Ads call reporting / forwarding number and minimum duration, or a lawful call tracking provider. Do not infer completed calls from `tel:` taps.
6. Verify photo estimate success with a controlled form submission, actual receipt and redirect; only then configure `generate_lead` or an equivalent once-per-submission event. Do not submit customer data to analytics.
7. After deployment, test EN/ES and all phone CTAs, duplicates, privacy, and consent; do not enable Ads.

## Known Ads baseline
Dec 3-5, 2026: 28 clicks, $100.46 spend, 0 primary conversions, 3 all conversions, 0 reported phone calls. Both campaigns PAUSED / ENDED. Zero reported calls does not establish zero real calls.

## Status
Code staged on `audit/call-conversion-tracking-20261207`, **not live**. No end-to-end measurement confirmation, no advertising activation or spend.

## 2026-12-07 follow-up — supersedes the older implementation description above
- Direct gtag integration exists in this isolated branch, but its candidate measurement ID is **not independently verified**. The executable ID is deliberately blank until the GA4 Admin stream is confirmed. A production-host allowlist prevents this script from transmitting from arbitrary preview hosts. Do not merge or set an ID until verified.
- The earlier review branch uses `G-JRWRWJJ5C5`; the previous audit branch code used `G-GRWRWGG5C5`. A Windsor account-metadata query for measurement_id returned zero rows; neither ID is independently established.
- Add the shared listener to Spanish estimate and confirmation pages and EN/ES collision repair pages. Four HTML edits verified to insert exactly one deferred script tag without changing other content.
- Node VM mock tests: 9/9 passed (unverified ID disabled, preview host blocked, no consent, reject, accept, unrelated clicks ignored, duplicate initialization, ES consent UI, event contains only contact method/page path). A fabricated ID was used only in a mock; no Google network request. This is not an end-to-end test or proof of any real call or new estimate delivery.
- `generate_lead` remains unimplemented until a real successful form-delivery confirmation is available; do not count visits to confirmation pages as leads.

## 2026-12-07 coverage audit
- Enumerated all 25 HTML pages at c762d041: 12 already included the shared listener and 13 did not, although every page had telephone links. Added exactly one deferred `/measurement-events.js` reference to the remaining 13 pages on this draft branch. Each edit was checked to be reversible to the exact fetched HTML by removing only the inserted tag; no layout or form configuration changed.
- EN/ES estimate forms both use the same FormSubmit destination and different language-specific confirmation URLs. A confirmation page is not proof of delivery; no new live submission was sent in this run.
- Metadata-only Windsor query for Dec 7 returned no rows. The two candidate IDs remain unverified. The executable ID stays blank; no live analytics transmission or Ads activation.

## 2026-12-07 06:32 PST — photo packaging verification
- Ran fetched `photo-attachment.js` with the repository's actual JSZip 3.10.1, synthetic byte arrays, a File adapter and a timer polyfill; ZIPs were decoded again with JSZip. Six functional cases passed: no photos, single photo unchanged, two photos with exact byte/name round-trip, ten photos, resize-budget callback, and oversized ZIP rejection. The initial harness lacked setImmediate; rerun supplied a timer adapter. No actual customer photos or network delivery were involved.
- One extra defensive test failed when a deliberately noncompliant resize stub returned an oversized single image. The actual `resizeEstimatePhoto` in script.js returns only at/below budget or throws, so this does not establish a production defect. Browser canvas resizing and actual FormSubmit receipt remain untested in this run.
- EN/ES estimate forms POST multipart data to the same FormSubmit destination. The formdata handler removes raw attachment[] and adds the packaged attachment; when no email is supplied, it removes autoresponse and reply-to. The native POST does not expose delivery confirmation to the analytics script; direct thank-you visits must not count as delivered leads.
- Windsor metadata query for Dec 7 (measurement_id, account_name, property_timezone) returned zero rows. PR #16 is open, draft, unmerged; comparison before this documentation update was 39 commits ahead, zero behind main. No production changes, actual calls, form submissions, Ads changes or additional costs in this run.

## 2026-12-07 07:39 PST — single-image size guard
- Added a hard 10,000,000-byte limit to the single-photo return path in `photo-attachment.js`, matching the existing ZIP guard. This addresses the prior deliberately noncompliant resize-stub failure without altering the normal resize path. The existing form submit handler catches this error before native POST.
- Node syntax check passed; five focused VM cases passed (empty selection, unchanged single at resize budget, successful resize, exact hard limit, oversized resize output rejected). These use synthetic file metadata only; no browser canvas or external POST was tested.
- Google Analytics onboarding email confirms property creation but contains no stream ID. Neither candidate ID independently verified; no GA4 event delivery confirmed. PR #16 remains isolated. No paid actions or live deployment performed.

## 2026-12-07 09:11 PST — reporting compatibility and historical configuration audit
- The older saved marketing-report template filters GA4 for `click_to_call,free_estimate_submit,booking_submit`; this branch emits `starline_phone_click` instead of `click_to_call`. Without a mapping or a coordinated rename, that report would omit the new phone-click event. Before activation, update the reporting filter and aggregation to recognize the canonical name `starline_phone_click` as phone-click intent; do not emit both names for one click. Do not count old thank-you-page visits as verified delivery.
- A historical saved tracking script also initializes an Ads tag and counts confirmation page loads. Do not reuse that older script for this rollout; the isolated branch deliberately does neither. The n8n connector returned no matching Marketing workflow or Google Analytics OAuth credential, so no deployed report or credential was changed.
- Historical files mention a different candidate ID and a numeric stream ID, but do not establish a link to the currently connected GA4 property. Direct Google tag script reads were unavailable; no ID independently verified. Current listener remains disabled and main unmodified. No new call or form delivery test, Ads action, or paid action.


## 2026-12-07 10:24 PST — consent withdrawal and event routing
- Found that the staged consent banner allowed the initial choice only; there was no persistent way to change it. Added an EN/ES analytics-preferences button (footer or body fallback), explicit opt-out with GA disable flag, cross-tab withdrawal detection and fail-closed storage behavior. Added explicit `send_to` routing for the phone-click event, disabled Google signals/ad personalization signals in config, and stripped query/hash from the explicitly supplied page_location. This is not a comprehensive privacy audit; GA4 stream settings, automatic/enhanced events, referrers and browser behavior still require verification before activation.
- Nine JavaScript mock checks passed: blank ID, preview-host guard, decline, consent+event routing/sanitized URL, revoke, re-grant reload, cross-tab revoke, storage failure, Spanish preference. No real browser, Google network request, call or form submission occurred. Code commit 93112245; the executable ID stays blank.
- Windsor query for stream_id, stream_name and measurement_id for property 567009871, Dec 1–7, completed with zero rows. No independent stream verification. Do not merge, deploy production, activate Ads or pay for upgrades.

## 2026-12-07 — historical delivery evidence (not a new submission)
- Gmail confirms two explicitly labeled internal tests from Dec 3: ST estimate test 0242 (Spanish, no attachment) and ST form photo test 0243 (English, attached vehicle-damage-photos.zip, 7,536 bytes). The actual received archive was downloaded and inspected locally: ZIP CRC validation succeeded, two JPEGs (`damage-photo-01.jpg` and `damage-photo-02.jpg`, each 480x320) decoded and passed Pillow verification. This establishes historical delivery and attachment integrity, not a new submission from PR #16, a verified redirect, or GA4 ingestion.
- Both current staged estimate pages use the live FormSubmit destination and production confirmation URLs. A preview POST is therefore not an isolated delivery test; do not use real customer data. No new POST was issued in this run.
- Vercel commit status for b34c79ad is success; source still deliberately has blank GA4 ID. Historical delivery PASS; new staged end-to-end delivery and GA4 ingestion NOT VERIFIED; release remains NO-GO.
