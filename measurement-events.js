/* Starline phone-link intent instrumentation (staged only).
 * Does not track completed calls or send data without a separately installed
 * and consent-configured Google tag / GTM container.
 * Intended GA4 web stream measurement ID (owner dictated): G-GRWRWGG5C5.
 * Verify against GA4 Admin before enabling a tag; this identifier alone
 * does not transmit events. Never put personal information in events.
 */
(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (target && target.nodeType === 3) target = target.parentElement;
    var anchor = target && target.closest && target.closest('a[href^="tel:"]');
    if (!anchor) return;
    var digits = (anchor.getAttribute("href") || "").replace(/[^0-9]/g, "");
    if (digits !== "13236774777" && digits !== "3236774777") return;
    window.dataLayer.push({
      event: "starline_phone_click",
      contact_method: "telephone",
      page_path: window.location.pathname
    });
    // A click is not evidence that a phone call connected.
  }, false);
}());
