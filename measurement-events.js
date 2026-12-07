/* Direct GA4 measurement. No GTM dependency. Consent required before loading Google. */
(function () {
"use strict";
// Keep analytics disabled until the correct property/stream ID is independently verified.
var ID="", key="starline_analytics_consent_v1", loaded=false;
if(!/^G-[A-Z0-9]+$/.test(ID))return;
if(!["starlinecollision.com","www.starlinecollision.com"].includes(window.location.hostname))return;
if(window.__starlineMeasurementInitialized)return;
window.__starlineMeasurementInitialized=true;
function consent(){try{return localStorage.getItem(key)}catch(e){return null}}
function store(v){try{localStorage.setItem(key,v)}catch(e){}}
function load(){
 if(loaded||consent()!=="yes")return;
 loaded=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 window.gtag("js",new Date());
 window.gtag("config",ID,{send_page_view:true});
 var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(ID);document.head.appendChild(s);
}
function banner(){
 if(consent()!==null)return;
 var es=document.documentElement.lang.toLowerCase().startsWith("es");
 var b=document.createElement("div");
 b.setAttribute("role","region");b.setAttribute("aria-label",es?"Preferencias de analítica":"Analytics preferences");
 b.style.cssText="position:fixed;bottom:0;left:0;right:0;z-index:2147483647;background:#202020;color:white;padding:14px;font:14px Arial,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 -2px 12px #0006";
 var t=document.createElement("span");t.textContent=es?"¿Permitir analítica opcional para mejorar nuestro sitio?":"Allow optional analytics to help improve our website?";b.appendChild(t);
 [["no",es?"Rechazar":"Decline"],["yes",es?"Aceptar":"Accept"]].forEach(function(item){
 var btn=document.createElement("button");btn.type="button";btn.textContent=item[1];btn.style.cssText="padding:8px 14px;cursor:pointer;color:#111;background:#fff;border:0;border-radius:4px";
 btn.addEventListener("click",function(){store(item[0]);b.remove();if(item[0]==="yes")load()});b.appendChild(btn);
 });document.body.appendChild(b);
}
document.addEventListener("click",function(e){
 var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');if(!a||!loaded)return;
 var d=(a.getAttribute("href")||"").replace(/\D/g,"");
 if(d==="13236774777"||d==="3236774777")window.gtag("event","starline_phone_click",{contact_method:"telephone",page_path:location.pathname});
});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){load();banner()});else{load();banner()}
})();