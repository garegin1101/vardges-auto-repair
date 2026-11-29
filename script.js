/* ============================================================
   SCRIPT.JS – Starline Collision Center
============================================================ */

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
otherMakeOpt.value = otherMakeOpt.textContent = "Other";
makeSelect.appendChild(otherMakeOpt);

makeSelect.addEventListener("change", () => {
  modelSelect.innerHTML = '<option value="">Select model...</option>';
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
    otherOpt.value = otherOpt.textContent = "Other";
    modelSelect.appendChild(otherOpt);
    modelSelect.disabled = false;
  } else {
    modelSelect.disabled = true;
  }
});

// ── Contact form (client-side validation + mock submit) ───
const form = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");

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

let preparedPhotos = null;

const photoPicker = document.getElementById("damage-photos");
let selectedPhotos = [];
const camera=document.createElement("input");camera.type="file";camera.accept="image/*";camera.setAttribute("capture","environment");camera.hidden=true;
photoPicker.hidden=true;photoPicker.style.display="none";camera.style.display="none";
const oldLabel=document.querySelector('label[for="damage-photos"]');if(oldLabel)oldLabel.hidden=true;
const actions=document.createElement("div");actions.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0";
function photoButton(label,picker){const btn=document.createElement("button");btn.type="button";btn.textContent=label;btn.style.cssText="padding:12px 6px;border:1px solid #d4af37;border-radius:8px;background:#211e16;color:#f3c45f;font-size:14px;font-weight:600;cursor:pointer";btn.onclick=()=>picker.click();actions.append(btn);return btn;}
const take=photoButton("📷 Take Photo",camera),add=photoButton("+ Add Photos",photoPicker);
const gallery=document.createElement("div");gallery.style.cssText="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0";
const count=document.createElement("p");count.setAttribute("aria-live","polite");count.style.cssText="font-size:12px;margin:6px 0";
photoPicker.after(camera,actions,count,gallery);
function renderPhotos(){
 gallery.querySelectorAll("img").forEach(img=>URL.revokeObjectURL(img.src));gallery.replaceChildren();
 count.textContent=selectedPhotos.length+" / 10 photos selected";take.disabled=add.disabled=selectedPhotos.length>=10;
 selectedPhotos.forEach((file,i)=>{
 const tile=document.createElement("div");tile.style.cssText="position:relative;aspect-ratio:1;min-width:0;overflow:hidden;border-radius:8px";
 const img=document.createElement("img");img.src=URL.createObjectURL(file);img.alt="Photo "+(i+1);img.style.cssText="width:100%;height:100%;object-fit:cover;display:block";
 const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove photo "+(i+1));remove.style.cssText="position:absolute;top:4px;right:4px;width:30px;height:30px;border:1px solid #fff;border-radius:50%;background:#111d;color:white;font-size:22px;line-height:1;padding:0;cursor:pointer";remove.onclick=()=>{selectedPhotos.splice(i,1);renderPhotos();};tile.append(img,remove);gallery.append(tile);
 });
}
function collect(picker){for(const file of Array.from(picker.files)){if(selectedPhotos.length>=10)break;selectedPhotos.push(file);}picker.value="";renderPhotos();}
photoPicker.addEventListener("change",()=>collect(photoPicker));camera.addEventListener("change",()=>collect(camera));
form.addEventListener("reset",()=>{selectedPhotos=[];renderPhotos();});renderPhotos();

const guideSteps=["Front view","Rear view","Driver side","Passenger side","VIN door sticker","Damage overview","Damage close-up","Additional damage","Additional damage","Additional damage"];
const guide=document.createElement("dialog");guide.style.cssText="width:min(94vw,520px);max-height:92vh;background:#171717;color:white;border:1px solid #d4af37;border-radius:14px;padding:14px;box-sizing:border-box";
guide.innerHTML='<p style="color:#d4af37;font-weight:bold" data-step></p><p data-hint></p><video autoplay muted playsinline style="width:100%;max-height:50vh;background:#222;border-radius:8px"></video><p role="status" data-status></p><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-shot>📷 Capture</button><button type="button" data-skip>Skip</button><button type="button" data-finish>Finish</button></div>';
document.body.append(guide);
guide.querySelectorAll("button").forEach(b=>b.style.cssText="flex:1;padding:14px 8px;border:1px solid #d4af37;border-radius:8px;background:#252018;color:#f3c45f;font-size:15px");
const video=guide.querySelector("video"),shot=guide.querySelector("[data-shot]"),status=guide.querySelector("[data-status]");
let stream=null,step=0,session=0;
function stopCamera(){session++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;}
function updateGuide(){guide.querySelector("[data-step]").textContent=guideSteps[step]+" · "+selectedPhotos.length+"/10 captured";guide.querySelector("[data-hint]").textContent=step<4?"Keep the entire vehicle visible in the frame.":step===4?"Photograph the VIN label inside the driver door.":"Show the damaged area clearly in good light.";}
function finishGuide(){stopCamera();if(guide.open)guide.close();renderPhotos();}
guide.addEventListener("close",stopCamera);guide.addEventListener("cancel",stopCamera);
guide.querySelector("[data-finish]").onclick=finishGuide;
guide.querySelector("[data-skip]").onclick=()=>{if(++step>=guideSteps.length)finishGuide();else updateGuide();};
take.onclick=async()=>{if(!navigator.mediaDevices?.getUserMedia||!guide.showModal){camera.click();return;}step=0;updateGuide();status.textContent="Opening camera…";shot.disabled=true;guide.showModal();const token=++session;try{const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1920}},audio:false});if(token!==session){media.getTracks().forEach(t=>t.stop());return;}stream=media;video.srcObject=stream;await video.play();if(token!==session)return;shot.disabled=false;status.textContent="";}catch(e){if(token!==session)return;status.textContent="Camera unavailable. Finish and use Add Photos, or use the phone camera below.";shot.disabled=false;shot.textContent="Open phone camera";}};
shot.onclick=()=>{if(!stream){finishGuide();camera.click();return;}if(!video.videoWidth||selectedPhotos.length>=10)return;shot.disabled=true;const token=session;const canvas=document.createElement("canvas");canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext("2d").drawImage(video,0,0);canvas.toBlob(blob=>{if(token!==session)return;shot.disabled=false;if(!blob){status.textContent="Please try again.";return;}selectedPhotos.push(new File([blob],"damage-"+(selectedPhotos.length+1)+".jpg",{type:"image/jpeg"}));renderPhotos();if(++step>=guideSteps.length||selectedPhotos.length>=10)finishGuide();else updateGuide();},"image/jpeg",.85);};
guide.addEventListener("close",()=>{shot.textContent="📷 Capture";});
window.addEventListener("pagehide",stopCamera);

const yearInput=document.createElement("input");
yearInput.type="number";yearInput.name="Vehicle Year";yearInput.min="1886";yearInput.max=String(new Date().getFullYear()+2);yearInput.placeholder="e.g. 1983 or 2026";yearInput.id="vehicle-year";
const yearLabel=document.createElement("label");yearLabel.htmlFor=yearInput.id;yearLabel.textContent="Vehicle Year";
const yearWrap=document.createElement("div");yearWrap.className="form-group";yearWrap.append(yearLabel,yearInput);
makeSelect.closest(".form-row").before(yearWrap);
function manualField(select,label){
 const field=document.createElement("input");field.name=label;field.placeholder=label;field.hidden=true;field.disabled=true;select.after(field);
 select.addEventListener("change",()=>{field.hidden=select.value!=="Other";field.disabled=field.hidden;field.required=!field.hidden;});
 form.addEventListener("reset",()=>{field.hidden=true;field.disabled=true;field.required=false;});
 return field;
}
manualField(makeSelect,"Other vehicle make");
const manualModel=manualField(modelSelect,"Other vehicle model");
makeSelect.addEventListener("change",()=>{manualModel.hidden=true;manualModel.disabled=true;manualModel.required=false;});
const trim=document.createElement("input");trim.name="Vehicle Trim or Type";trim.placeholder="e.g. SE, Hybrid, SUV, Coupe (optional)";trim.id="vehicle-trim";
const trimLabel=document.createElement("label");trimLabel.htmlFor=trim.id;trimLabel.textContent="Vehicle Trim / Type";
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
  const photos = preparedPhotos || selectedPhotos;
  event.formData.delete("attachment[]");
  Array.from(photos).forEach((photo, index) => {
    const field = index === 0 ? "attachment" : "attachment" + (index + 1);
    const ext = (photo.name.match(/\.[a-z0-9]+$/i)||[".jpg"])[0];
    event.formData.append(field, photo, "damage-photo-"+String(index+1).padStart(2,"0")+ext.toLowerCase());
  });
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
      setFieldError(field, `${name} is required.`);
      valid = false;
    }
  });

  // Email format
  const emailField = form.querySelector("#email");
  if (
    emailField.value &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)
  ) {
    setFieldError(
      emailField,
      "Please enter a valid email address (e.g. john@example.com).",
    );
    valid = false;
  }

  // Phone format (must be complete US number)
  const phoneField = form.querySelector("#phone");
  const phoneDigits = phoneField.value.replace(/\D/g, "");
  if (phoneField.value && phoneDigits.length !== 10) {
    setFieldError(phoneField, "Please enter a complete 10-digit phone number.");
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
      "VIN must be exactly 17 characters (letters and digits, excluding I, O, Q).",
    );
    valid = false;
  }

  if (!valid) return;

  // Set Reply-To so the owner can reply directly to the customer with one click
  document.getElementById("_replyto").value = emailField.value;

  const submitBtn = form.querySelector('[type="submit"]');
  if (submitBtn.disabled) return;
  submitBtn.disabled = true;
  const picker = document.getElementById("damage-photos");
  const files = selectedPhotos.slice();
  if (files.reduce((sum, file) => sum + file.size, 0) > 10000000) {
    submitBtn.textContent = "Preparing photos…";
    picker.disabled = true;
    preparedPhotos = [];
    try {
      const budget = Math.floor(9800000 / files.length);
      for (const file of files) preparedPhotos.push(await resizeEstimatePhoto(file, budget));
    } catch {
      preparedPhotos = null;
      setFieldError(picker, "Your browser could not resize these photos. Choose fewer photos or smaller JPEG copies.");
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Request";
      return;
    } finally {
      picker.disabled = false;
    }
  }
  submitBtn.textContent = "Sending…";

  try {
    const payload = new FormData(form);
    const response = await fetch(form.action.replace("formsubmit.co/","formsubmit.co/ajax/"), {method:"POST",headers:{Accept:"application/json"},body:payload});
    const result = await response.json();
    if(!response.ok || !(result.success === true || result.success === "true")) throw new Error(result.message || "Submission rejected");
    form.reset();
    modelSelect.disabled=true;
    successMsg.textContent="✔ Request accepted. Our team will contact you shortly.";
    successMsg.style.color="";
    successMsg.classList.add("show");
  } catch(error) {
    successMsg.textContent="We could not confirm your request was received. Your details and photos are still here. Please call (323) 677-4777 before retrying.";
    successMsg.style.color="#ffb4a9";
    successMsg.classList.add("show");
  } finally {
    preparedPhotos=null;
    submitBtn.disabled=false;
    submitBtn.textContent="Send Request";
  }
});

// ── Smooth-scroll for hash links ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 8;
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
