// Google Ads tag for starlinecollision.com. Loaded in the <head> of every page.
(function () {
  // Only measure the real site, not local copies or preview links.
  if (!/(^|\.)starlinecollision\.com$/.test(location.hostname)) return;

  var ADS_ID = "AW-18138763964";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ADS_ID);

  // "Call ((323) 677-4777)": calls made from the site after an ad click.
  window.gtag("config", ADS_ID + "/RYgqCKnkhMQdELylnslD", {
    phone_conversion_number: "(323) 677-4777"
  });

  // "Free estimate submitted": the estimate forms land here once they are sent.
  if (/^\/(estimate-received|es\/solicitud-recibida)(\/|$)/.test(location.pathname)) {
    window.gtag("event", "conversion", {
      send_to: ADS_ID + "/TlNHCKPkhMQdELylnslD",
      value: 1.0,
      currency: "USD"
    });
  }

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS_ID;
  document.head.appendChild(tag);
})();
