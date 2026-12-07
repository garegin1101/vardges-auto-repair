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
