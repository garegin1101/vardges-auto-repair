/* Starline measurement audit: click intent is NOT a completed call.
   This script is staged on a test branch only. Requires a configured,
   consent-compliant analytics tag and verified destination to record data. */
(function () {
  "use strict";
  document.addEventListener("click", function (event) {
    var anchor = event.target.closest && event.target.closest('a[href^="tel:"]');
    if (!anchor) return;
    var raw = anchor.getAttribute("href") || "";
    if (raw.replace(/[^0-9]/g, "") !== "13236774777") return;
    var payload = { event: "starline_phone_click", contact_method: "telephone", page_path: location.pathname };
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
    // No fake phone-call conversion; event only represents an intentional tap.
  }, false);
}());
