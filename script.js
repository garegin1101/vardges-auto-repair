/* ============================================================
   SCRIPT.JS – Starline Collision Center
============================================================ */

const spanish = document.documentElement.lang.startsWith("es");
const copy = (english, spanishText) => spanish ? spanishText : english;

// ── Year ──────────────────────────────────────────────────
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// ── Navbar scroll shadow ──────────────────────────────────
const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// ── Mobile hamburger ──────────────────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
  navLinks.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  const bars = hamburger.querySelectorAll("span");
  bars[0].style.transform = "";
  bars[1].style.opacity = "";
  bars[2].style.transform = "";
}

function openMenu() {
  navLinks.classList.add("open");
  hamburger.setAttribute("aria-expanded", "true");
  const bars = hamburger.querySelectorAll("span");
  bars[0].style.transform = "translateY(7px) rotate(45deg)";
  bars[1].style.opacity = "0";
  bars[2].style.transform = "translateY(-7px) rotate(-45deg)";
}

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.contains("open") ? closeMenu() : openMenu();
  });

  // Close on nav link tap
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      hamburger.focus();
    }
  });
}

// ── Scroll-reveal (fade-up) ───────────────────────────────
const fadeEls = document.querySelectorAll(
  ".service-card, .feature, .stat-card, .about-text, .section-header, .contact-info, .contact-form-wrap",
);
if ("IntersectionObserver" in window) {
  fadeEls.forEach((el) => el.classList.add("fade-up"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  fadeEls.forEach((el) => observer.observe(el));
}

// ── Vehicle Make / Model dropdowns ───────────────────────
const CAR_DATA = {
  Acura: ["ILX", "Integra", "MDX", "RDX", "TLX", "NSX"],
  "Alfa Romeo": ["Giulia", "Stelvio", "Tonale"],
  "Aston Martin": ["DB11", "DBS", "DBX", "Vantage"],
  Audi: [
    "A3",
    "A4",
    "A5",
    "A6",
    "A7",
    "A8",
    "Q3",
    "Q4 e-tron",
    "Q5",
    "Q7",
    "Q8",
    "TT",
    "R8",
    "e-tron GT",
  ],
  Bentley: ["Bentayga", "Continental GT", "Flying Spur"],
  BMW: [
    "2 Series",
    "3 Series",
    "4 Series",
    "5 Series",
    "7 Series",
    "8 Series",
    "X1",
    "X2",
    "X3",
    "X4",
    "X5",
    "X6",
    "X7",
    "M3",
    "M4",
    "M5",
    "i4",
    "iX",
  ],
  Buick: ["Enclave", "Encore", "Encore GX", "Envision"],
  Cadillac: [
    "CT4",
    "CT5",
    "Escalade",
    "Escalade ESV",
    "XT4",
    "XT5",
    "XT6",
    "LYRIQ",
  ],
  Chevrolet: [
    "Blazer",
    "Bolt EV",
    "Camaro",
    "Colorado",
    "Corvette",
    "Equinox",
    "Express",
    "Malibu",
    "Silverado 1500",
    "Silverado 2500",
    "Spark",
    "Suburban",
    "Tahoe",
    "Trailblazer",
    "Traverse",
    "Trax",
  ],
  Chrysler: ["300", "Pacifica", "Voyager"],
  Dodge: ["Challenger", "Charger", "Durango", "Hornet"],
  Ferrari: ["296 GTB", "F8 Tributo", "Roma", "SF90 Stradale", "Portofino M"],
  Fiat: ["500", "500X"],
  Ford: [
    "Bronco",
    "Bronco Sport",
    "Edge",
    "Escape",
    "Expedition",
    "Explorer",
    "F-150",
    "F-250",
    "F-350",
    "Maverick",
    "Mustang",
    "Mustang Mach-E",
    "Ranger",
    "Transit",
  ],
  Genesis: ["G70", "G80", "G90", "GV70", "GV80"],
  GMC: [
    "Acadia",
    "Canyon",
    "Sierra 1500",
    "Sierra 2500",
    "Sierra 3500",
    "Terrain",
    "Yukon",
    "Yukon XL",
  ],
  Honda: [
    "Accord",
    "Civic",
    "CR-V",
    "HR-V",
    "Odyssey",
    "Passport",
    "Pilot",
    "Ridgeline",
  ],
  Hyundai: [
    "Elantra",
    "Ioniq 5",
    "Ioniq 6",
    "Kona",
    "Palisade",
    "Santa Cruz",
    "Santa Fe",
    "Sonata",
    "Tucson",
    "Venue",
  ],
  Infiniti: ["Q50", "Q60", "QX50", "QX55", "QX60", "QX80"],
  Jaguar: ["E-Pace", "F-Pace", "F-Type", "I-Pace", "XE", "XF"],
  Jeep: [
    "Cherokee",
    "Compass",
    "Gladiator",
    "Grand Cherokee",
    "Grand Wagoneer",
    "Renegade",
    "Wagoneer",
    "Wrangler",
  ],
  Kia: [
    "Carnival",
    "EV6",
    "EV9",
    "Forte",
    "K5",
    "Niro",
    "Seltos",
    "Soul",
    "Sorento",
    "Sportage",
    "Stinger",
    "Telluride",
  ],
  Lamborghini: ["Huracán", "Revuelto", "Urus"],
  "Land Rover": [
    "Defender",
    "Discovery",
    "Discovery Sport",
    "Range Rover",
    "Range Rover Evoque",
    "Range Rover Sport",
    "Range Rover Velar",
  ],
  Lexus: ["ES", "GS", "GX", "IS", "LC", "LS", "LX", "NX", "RX", "UX"],
  Lincoln: ["Aviator", "Corsair", "Navigator", "Nautilus"],
  Maserati: ["Ghibli", "GranTurismo", "Grecale", "Levante", "Quattroporte"],
  Mazda: [
    "CX-30",
    "CX-5",
    "CX-50",
    "CX-90",
    "Mazda3",
    "Mazda6",
    "MX-5 Miata",
    "MX-30",
  ],
  McLaren: ["720S", "Artura", "GT"],
  "Mercedes-Benz": [
    "A-Class",
    "C-Class",
    "CLA",
    "CLS",
    "E-Class",
    "EQB",
    "EQC",
    "EQE",
    "EQS",
    "G-Class",
    "GLA",
    "GLB",
    "GLC",
    "GLE",
    "GLS",
    "S-Class",
    "SL",
    "AMG GT",
  ],
  MINI: [
    "Clubman",
    "Convertible",
    "Countryman",
    "Hardtop 2 Door",
    "Hardtop 4 Door",
  ],
  Mitsubishi: ["Eclipse Cross", "Mirage", "Outlander", "Outlander Sport"],
  Nissan: [
    "Altima",
    "Armada",
    "Frontier",
    "Kicks",
    "Leaf",
    "Maxima",
    "Murano",
    "Pathfinder",
    "Rogue",
    "Sentra",
    "Titan",
    "Versa",
    "Z",
  ],
  Porsche: [
    "718 Boxster",
    "718 Cayman",
    "911",
    "Cayenne",
    "Macan",
    "Panamera",
    "Taycan",
  ],
  Ram: ["1500", "2500", "3500", "ProMaster", "ProMaster City"],
  Rivian: ["R1S", "R1T"],
  "Rolls-Royce": ["Cullinan", "Ghost", "Phantom", "Spectre", "Wraith"],
  Subaru: [
    "Ascent",
    "BRZ",
    "Crosstrek",
    "Forester",
    "Impreza",
    "Legacy",
    "Outback",
    "Solterra",
    "WRX",
  ],
  Tesla: ["Cybertruck", "Model 3", "Model S", "Model X", "Model Y"],
  Toyota: [
    "4Runner",
    "Camry",
    "Corolla",
    "GR86",
    "Highlander",
    "Land Cruiser",
    "Prius",
    "RAV4",
    "Sequoia",
    "Sienna",
    "Supra",
    "Tacoma",
    "Tundra",
    "Venza",
  ],
  Volkswagen: [
    "Atlas",
    "Atlas Cross Sport",
    "Golf",
    "ID.4",
    "Jetta",
    "Passat",
    "Taos",
    "Tiguan",
  ],
  Volvo: ["C40 Recharge", "S60", "S90", "V60", "V90", "XC40", "XC60", "XC90"],
};

const makeSelect = document.getElementById("make");
const modelSelect = document.getElementById("model");

// Populate makes (alphabetical; Other at end)
Object.keys(CAR_DATA)
  .sort()
  .forEach((make) => {
    const opt = document.createElement("option");
    opt.value = opt.textContent = make;
    makeSelect.appendChild(opt);
  });
const otherMakeOpt = document.createElement("option");
otherMakeOpt.value = "Other";
otherMakeOpt.textContent = copy("Other", "Otra marca");
makeSelect.appendChild(otherMakeOpt);

makeSelect.addEventListener("change", () => {
  modelSelect.options.length = 0;
  modelSelect.add(new Option(copy("Select model...", "Seleccione modelo…"), ""));
  const models = CAR_DATA[makeSelect.value];
  if (models) {
    models.forEach((model) => {
      const opt = document.createElement("option");
      opt.value = opt.textContent = model;
      modelSelect.appendChild(opt);
    });
  }
  if (makeSelect.value) {
    const otherOpt = document.createElement("option");
    otherOpt.value = "Other";
    otherOpt.textContent = copy("Other", "Otro modelo");
    modelSelect.appendChild(otherOpt);
    modelSelect.disabled = false;
  } else {
    modelSelect.disabled = true;
  }
});

// ── Contact form (client-side validation + mock submit) ───
const form = document.getElementById("contact-form");

// Phone auto-format as user types → (XXX) XXX-XXXX
document.getElementById("phone").addEventListener("input", (e) => {
  let digits = e.target.value.replace(/\D/g, "").slice(0, 10);
  let formatted = "";
  if (digits.length > 0) formatted = "(" + digits.slice(0, 3);
  if (digits.length >= 4) formatted += ") " + digits.slice(3, 6);
  if (digits.length >= 7) formatted += "-" + digits.slice(6, 10);
  e.target.value = formatted;
});

// Clear field error on input/change
form.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("error");
    const errEl = field.parentElement.querySelector(".field-error");
    if (errEl) errEl.remove();
  });
  field.addEventListener("change", () => {
    field.classList.remove("error");
    const errEl = field.parentElement.querySelector(".field-error");
    if (errEl) errEl.remove();
  });
});

// ── Google Apps Script – customer confirmation email ────
// Paste your deployed web app URL below after deploying the GAS project
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbzgSjx0ZG78ITXLXaT2sbSOtERF1mPft-tNz2-iDbCnMxnrBZIC69M2UUApLbYFhZPnzQ/exec";

function setFieldError(field, message) {
  field.classList.add("error");
  let errEl = field.parentElement.querySelector(".field-error");
  if (!errEl) {
    errEl = document.createElement("span");
    errEl.className = "field-error";
    field.after(errEl);
  }
  errEl.textContent = message;
}

function clearFieldErrors() {
  form.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));
  form.querySelectorAll(".field-error").forEach((el) => el.remove());
}

let photoAttachment = null;

const photoPicker = document.getElementById("damage-photos");
let selectedPhotos = [];
const camera=document.createElement("input");camera.type="file";camera.accept="image/*";camera.setAttribute("capture","environment");camera.hidden=true;
photoPicker.hidden=true;photoPicker.style.display="none";camera.style.display="none";
const oldLabel=document.querySelector('label[for="damage-photos"]');if(oldLabel)oldLabel.hidden=true;
const actions=document.createElement("div");actions.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0";
function photoButton(label,picker){const btn=document.createElement("button");btn.type="button";btn.textContent=label;btn.style.cssText="padding:12px 6px;border:1px solid #d4af37;border-radius:8px;background:#211e16;color:#f3c45f;font-size:14px;font-weight:600;cursor:pointer";btn.onclick=()=>picker.click();actions.append(btn);return btn;}
const take=photoButton(copy("📷 Take Photo", "📷 Tomar foto"),camera),add=photoButton(copy("+ Add Photos", "+ Agregar fotos"),photoPicker);
const gallery=document.createElement("div");gallery.style.cssText="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0";
const count=document.createElement("p");count.setAttribute("aria-live","polite");count.style.cssText="font-size:12px;margin:6px 0";
photoPicker.after(camera,actions,count,gallery);
function renderPhotos(){
 gallery.querySelectorAll("img").forEach(img=>URL.revokeObjectURL(img.src));gallery.textContent="";
 count.textContent=selectedPhotos.length+copy(" / 10 photos selected", " / 10 fotos seleccionadas");take.disabled=add.disabled=selectedPhotos.length>=10;
 selectedPhotos.forEach((file,i)=>{
 const tile=document.createElement("div");tile.style.cssText="position:relative;aspect-ratio:1;min-width:0;overflow:hidden;border-radius:8px";
 const img=document.createElement("img");img.src=URL.createObjectURL(file);img.alt=copy("Photo ", "Foto ")+(i+1);img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";
 const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label",copy("Remove photo ", "Eliminar foto ")+(i+1));remove.style.cssText="position:absolute;top:4px;right:4px;width:30px;height:30px;border:1px solid #fff;border-radius:50%;background:#111d;color:white;font-size:22px;line-height:1;padding:0;cursor:pointer";remove.onclick=()=>{selectedPhotos.splice(i,1);renderPhotos();};tile.append(img,remove);gallery.append(tile);
 });
}
function collect(picker){for(const file of Array.from(picker.files)){if(selectedPhotos.length>=10)break;selectedPhotos.push(file);}picker.value="";renderPhotos();}
photoPicker.addEventListener("change",()=>collect(photoPicker));camera.addEventListener("change",()=>collect(camera));
form.addEventListener("reset",()=>{selectedPhotos=[];renderPhotos();});renderPhotos();

const guideSteps=spanish ? ["Vista delantera","Vista trasera","Lado del conductor","Lado del pasajero","Etiqueta del VIN","Vista general de los daños","Detalle de los daños","Daño adicional","Daño adicional","Daño adicional"] : ["Front view","Rear view","Driver side","Passenger side","VIN door sticker","Damage overview","Damage close-up","Additional damage","Additional damage","Additional damage"];
const guide=document.createElement("dialog");guide.style.cssText="width:min(94vw,520px);max-height:92vh;background:#171717;color:white;border:1px solid #d4af37;border-radius:14px;padding:14px;box-sizing:border-box";
guide.innerHTML='<p style="color:#d4af37;font-weight:bold" data-step></p><p data-hint></p><video autoplay muted playsinline style="width:100%;max-height:50vh;background:#222;border-radius:8px"></video><p role="status" data-status></p><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-shot>📷 Capture</button><button type="button" data-skip>Skip</button><button type="button" data-finish>Finish</button></div>';
document.body.append(guide);
guide.querySelectorAll("button").forEach(b=>b.style.cssText="flex:1;padding:14px 8px;border:1px solid #d4af37;border-radius:8px;background:#252018;color:#f3c45f;font-size:15px");
if (spanish) {
  guide.querySelector("[data-shot]").textContent = "📷 Capturar";
  guide.querySelector("[data-skip]").textContent = "Omitir";
  guide.querySelector("[data-finish]").textContent = "Finalizar";
}
const video=guide.querySelector("video"),shot=guide.querySelector("[data-shot]"),status=guide.querySelector("[data-status]");
let stream=null,step=0,session=0;
function stopCamera(){session++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;}
function updateGuide(){guide.querySelector("[data-step]").textContent=guideSteps[step]+" · "+selectedPhotos.length+copy("/10 captured", "/10 tomadas");guide.querySelector("[data-hint]").textContent=step<4?copy("Keep the entire vehicle visible in the frame.", "Mantenga todo el vehículo dentro del encuadre."):step===4?copy("Photograph the VIN label inside the driver door.", "Fotografíe la etiqueta del VIN dentro de la puerta del conductor."):copy("Show the damaged area clearly in good light.", "Muestre el área dañada con buena iluminación.");}
function finishGuide(){stopCamera();if(guide.open)guide.close();renderPhotos();}
guide.addEventListener("close",stopCamera);guide.addEventListener("cancel",stopCamera);
guide.querySelector("[data-finish]").onclick=finishGuide;
guide.querySelector("[data-skip]").onclick=()=>{if(++step>=guideSteps.length)finishGuide();else updateGuide();};
take.onclick=async()=>{if((!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)||!guide.showModal){camera.click();return;}step=0;updateGuide();status.textContent=copy("Opening camera…", "Abriendo la cámara…");shot.disabled=true;guide.showModal();const token=++session;try{const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920}},audio:false});if(token!==session){media.getTracks().forEach(t=>t.stop());return;}stream=media;video.srcObject=stream;await video.play();if(token!==session)return;shot.disabled=false;status.textContent="";}catch(e){if(token!==session)return;status.textContent=copy("Camera unavailable. Finish and use Add Photos, or use the phone camera below.", "La cámara no está disponible. Agregue fotos o abra la cámara del teléfono.");shot.disabled=false;shot.textContent=copy("Open phone camera", "Abrir cámara del teléfono");}};
shot.onclick=()=>{if(!stream){finishGuide();camera.click();return;}if(!video.videoWidth||selectedPhotos.length>=10)return;shot.disabled=true;const token=session;const canvas=document.createElement("canvas");canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext("2d").drawImage(video,0,0);canvas.toBlob(blob=>{if(token!==session)return;shot.disabled=false;if(!blob){status.textContent=copy("Please try again.", "Intente de nuevo.");return;}selectedPhotos.push(new File([blob],"damage-"+(selectedPhotos.length+1)+".jpg",{type:"image/jpeg"}));renderPhotos();if(++step>=guideSteps.length||selectedPhotos.length>=10)finishGuide();else updateGuide();},"image/jpeg",.85);};
guide.addEventListener("close",()=>{shot.textContent=copy("📷 Capture", "📷 Capturar");});
window.addEventListener("pagehide",stopCamera);

const yearInput=document.createElement("input");
yearInput.type="number";yearInput.name="Vehicle Year";yearInput.min="1886";yearInput.max=String(new Date().getFullYear()+2);yearInput.placeholder=copy("e.g. 1983 or 2026", "Ej.: 1983 o 2026");yearInput.id="vehicle-year";
const yearLabel=document.createElement("label");yearLabel.htmlFor=yearInput.id;yearLabel.textContent=copy("Vehicle Year", "Año del vehículo");
const yearWrap=document.createElement("div");yearWrap.className="form-group";yearWrap.append(yearLabel,yearInput);
makeSelect.closest(".form-row").before(yearWrap);
function manualField(select,label){
 const field=document.createElement("input");field.name=label;field.placeholder=copy(label, label === "Other vehicle make" ? "Otra marca del vehículo" : "Otro modelo del vehículo");field.hidden=true;field.disabled=true;select.after(field);
 select.addEventListener("change",()=>{field.hidden=select.value!=="Other";field.disabled=field.hidden;field.required=!field.hidden;});
 form.addEventListener("reset",()=>{field.hidden=true;field.disabled=true;field.required=false;});
 return field;
}
manualField(makeSelect,"Other vehicle make");
const manualModel=manualField(modelSelect,"Other vehicle model");
makeSelect.addEventListener("change",()=>{manualModel.hidden=true;manualModel.disabled=true;manualModel.required=false;});
const trim=document.createElement("input");trim.name="Vehicle Trim or Type";trim.placeholder=copy("e.g. SE, Hybrid, SUV, Coupe (optional)", "Ej.: SE, híbrido, SUV o cupé (opcional)");trim.id="vehicle-trim";
const trimLabel=document.createElement("label");trimLabel.htmlFor=trim.id;trimLabel.textContent=copy("Vehicle Trim / Type", "Versión o tipo de vehículo");
const trimWrap=document.createElement("div");trimWrap.className="form-group";trimWrap.append(trimLabel,trim);modelSelect.closest(".form-row").after(trimWrap);


async function resizeEstimatePhoto(file, budget) {
  if (file.size <= budget) return file;
  const url = URL.createObjectURL(file);
  const canvas = document.createElement("canvas");
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    let scale = Math.min(1, 2560 / Math.max(image.width, image.height));
    for (let attempt = 0; attempt < 9; attempt++) {
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "white";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.86));
      if (!blob) throw new Error("Encoding failed");
      if (blob.size <= budget) {
        return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", {type: "image/jpeg"});
      }
      scale *= Math.min(0.85, Math.sqrt(budget / blob.size) * 0.94);
    }
    throw new Error("Photo too large");
  } finally {
    URL.revokeObjectURL(url);
    canvas.width = canvas.height = 1;
  }
}

form.addEventListener("formdata", (event) => {
  event.formData.delete("attachment[]");
  if (photoAttachment) event.formData.append("attachment", photoAttachment);
});

const emailField = form.querySelector("#email");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailTypos = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "yaho.com": "yahoo.com",
  "hotnail.com": "hotmail.com",
  "outlok.com": "outlook.com",
};
let mailCheck;

function checkEmailDomain(address) {
  const domain = address.slice(address.lastIndexOf("@") + 1).toLowerCase();
  const suggestion = Object.prototype.hasOwnProperty.call(emailTypos, domain) && emailTypos[domain];
  if (suggestion) return Promise.resolve(copy(
    `Did you mean ${suggestion}? Please check your email address.`,
    `¿Quiso decir ${suggestion}? Revise su correo electrónico.`,
  ));
  if (mailCheck && mailCheck.domain === domain) return mailCheck.result;
  const result = Promise.race([
    fetch("/api/email-domain?domain=" + encodeURIComponent(domain))
      .then(response => response.json())
      .then(data => data.status === "no-mail" ? copy(
        "This email domain does not accept mail. Please check your address.",
        "Este dominio no recibe correo. Revise su dirección.",
      ) : "")
      .catch(() => ""),
    new Promise(resolve => setTimeout(() => resolve(""), 1500)),
  ]);
  mailCheck = { domain, result };
  return result;
}

emailField.addEventListener("blur", async () => {
  const address = emailField.value.trim();
  if (!emailPattern.test(address)) return;
  const error = await checkEmailDomain(address);
  if (error && emailField.value.trim() === address) setFieldError(emailField, error);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let valid = true;

  clearFieldErrors();

  // Required fields
  const required = form.querySelectorAll("[required]:not(:disabled)");
  required.forEach((field) => {
    if (!field.value.trim()) {
      const label = form.querySelector(`label[for="${field.id}"]`);
      const name = label
        ? label.textContent.replace(" *", "").trim()
        : "This field";
      setFieldError(field, copy(`${name} is required.`, `Complete el campo: ${name}.`));
      valid = false;
    }
  });

  // Email format
  const address = emailField.value.trim();
  if (address && !emailPattern.test(address)) {
    setFieldError(
      emailField,
      copy("Please enter a valid email address (e.g. john@example.com).", "Ingrese un correo electrónico válido."),
    );
    valid = false;
  }

  // Phone format (must be complete US number)
  const phoneField = form.querySelector("#phone");
  const phoneDigits = phoneField.value.replace(/\D/g, "");
  if (phoneField.value && phoneDigits.length !== 10) {
    setFieldError(phoneField, copy("Please enter a complete 10-digit phone number.", "Ingrese un número de teléfono de 10 dígitos."));
    valid = false;
  } else if (
    !phoneField.value.trim() &&
    !phoneField.classList.contains("error")
  ) {
    // already caught by required check above
  }

  // VIN format (optional – 17 chars, no I/O/Q)
  const vinField = form.querySelector("#vin");
  if (
    vinField.value.trim() &&
    !/^[A-HJ-NPR-Z0-9]{17}$/i.test(vinField.value.trim())
  ) {
    setFieldError(
      vinField,
      copy("VIN must be exactly 17 characters (letters and digits, excluding I, O, Q).", "El VIN debe tener 17 caracteres, sin las letras I, O ni Q."),
    );
    valid = false;
  }

  if (!valid) return;

  // Set Reply-To so the owner can reply directly to the customer with one click
  document.getElementById("_replyto").value = emailField.value;

  const submitBtn = form.querySelector('[type="submit"]');
  if (submitBtn.disabled) return;
  submitBtn.disabled = true;
  const originalLabel = submitBtn.textContent;
  submitBtn.textContent = spanish ? "Preparando fotos…" : "Preparing photos…";
  try {
    const emailError = await checkEmailDomain(address);
    if (emailField.value.trim() !== address) {
      setFieldError(emailField, copy("Check the updated email and submit again.", "Revise el correo actualizado y vuelva a enviar."));
      return;
    }
    if (emailError) {
      setFieldError(emailField, emailError);
      emailField.focus();
      return;
    }
    emailField.value = address;
    photoAttachment = await preparePhotoAttachment(selectedPhotos.slice(), resizeEstimatePhoto);
    // The standard FormSubmit POST handles file uploads and shows its response.
    HTMLFormElement.prototype.submit.call(form);
  } catch {
    setFieldError(photoPicker, spanish
      ? "No se pudieron preparar las fotos. Pruebe con imágenes JPEG más pequeñas."
      : "Could not prepare or send these photos. Try smaller JPEG copies.");
  } finally {
    photoAttachment = null;
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});

// ── Smooth-scroll for hash links ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = (navbar ? navbar.offsetHeight : 0) + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ── Active nav link highlight on scroll ──────────────────
const sections = document.querySelectorAll("section[id]");
const allNavLinks = document.querySelectorAll(".nav-links a");

window.addEventListener(
  "scroll",
  () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - navbar.offsetHeight - 80) {
        current = sec.id;
      }
    });
    allNavLinks.forEach((link) => {
      link.style.color = "";
      link.style.borderBottomColor = "";
      if (link.getAttribute("href") === "#" + current) {
        link.style.color = "var(--gold)";
        link.style.borderBottomColor = "var(--gold)";
      }
    });
  },
  { passive: true },
);

// ── Insurance Providers Marquee ───────────────────────────
(function () {
  const marquee = document.getElementById("ip-marquee");
  if (!marquee) return;

  // Pause on touch (hover handled by CSS)
  let resumeTimer;
  marquee.addEventListener(
    "touchstart",
    () => {
      clearTimeout(resumeTimer);
      marquee.classList.add("paused");
    },
    { passive: true },
  );

  marquee.addEventListener(
    "touchend",
    () => {
      resumeTimer = setTimeout(() => marquee.classList.remove("paused"), 1000);
    },
    { passive: true },
  );

  // Respect prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    marquee.style.animationDuration = "120s";
  }
})();

// Promote Apple Maps on Apple devices and Google Maps everywhere else.
const appleDirections = document.getElementById("apple-directions");
const googleDirections = document.getElementById("google-directions");

if (appleDirections && googleDirections) {
  if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) {
    appleDirections.classList.replace("btn-outline", "btn-gold");
    googleDirections.classList.replace("btn-gold", "btn-outline");
  } else {
    appleDirections.before(googleDirections);
  }
}

// Load the reviews feed independently of the Google Maps fallback link.
if (document.getElementById("google-reviews-feed")) {
  const reviewsScript = document.createElement("script");
  reviewsScript.src = "https://elfsightcdn.com/platform.js";
  reviewsScript.async = true;
  reviewsScript.addEventListener("error", () => {
    const fallbackScript = document.createElement("script");
    fallbackScript.src = "https://static.elfsight.com/platform/platform.js";
    fallbackScript.async = true;
    document.head.append(fallbackScript);
  }, { once: true });
  document.head.append(reviewsScript);
}
