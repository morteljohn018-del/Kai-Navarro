// ===== MOBILE MENU =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "Close" : "Menu";
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder social links do nothing until you add real URLs in index.html
document.querySelectorAll("[data-demo]").forEach(a =>
  a.addEventListener("click", e => { if (a.getAttribute("href") === "#") e.preventDefault(); }));

// ===== PROJECT MOCKUPS (drawn website previews) =====
// Real photos in /images (work1.jpg, work2.jpg, work3.jpg) replace these automatically.
const WORK_ART = {
  a1: `<svg viewBox="0 0 400 250" aria-hidden="true"><rect width="400" height="250" fill="#F5F1E8"/>
    <rect width="400" height="26" fill="#171717"/><rect x="14" y="9" width="40" height="8" fill="#FF5A1F"/><g fill="#F5F1E8"><rect x="260" y="10" width="26" height="6"/><rect x="296" y="10" width="26" height="6"/><rect x="332" y="10" width="26" height="6"/></g>
    <rect x="24" y="52" width="210" height="26" fill="#171717"/><rect x="24" y="84" width="150" height="26" fill="#FF5A1F"/><rect x="24" y="124" width="160" height="6" fill="#77736C"/><rect x="24" y="138" width="120" height="6" fill="#77736C"/>
    <rect x="24" y="160" width="70" height="20" fill="#FF5A1F" stroke="#171717" stroke-width="2"/>
    <rect x="250" y="52" width="126" height="128" fill="#171717"/><circle cx="313" cy="116" r="34" fill="#FF5A1F"/>
    <g fill="#E8E2D6" stroke="#171717" stroke-width="2"><rect x="24" y="198" width="104" height="38"/><rect x="148" y="198" width="104" height="38"/><rect x="272" y="198" width="104" height="38"/></g></svg>`,
  a2: `<svg viewBox="0 0 320 400" aria-hidden="true"><rect width="320" height="400" fill="#FF5A1F"/>
    <rect x="24" y="24" width="60" height="10" fill="#171717"/><circle cx="160" cy="130" r="58" fill="#F5F1E8"/><path d="M70 270c0-60 40-96 90-96s90 36 90 96z" fill="#171717"/>
    <rect x="24" y="290" width="200" height="28" fill="#171717"/><rect x="24" y="324" width="140" height="28" fill="#F5F1E8"/>
    <g fill="#171717"><rect x="24" y="366" width="40" height="8"/><rect x="74" y="366" width="40" height="8"/><rect x="124" y="366" width="40" height="8"/></g></svg>`,
  a3: `<svg viewBox="0 0 320 320" aria-hidden="true"><rect width="320" height="320" fill="#171717"/>
    <circle cx="240" cy="90" r="70" fill="#FF5A1F"/><rect x="24" y="60" width="180" height="20" fill="#F5F1E8"/><rect x="24" y="88" width="130" height="20" fill="#F5F1E8"/><rect x="24" y="116" width="150" height="20" fill="#FF5A1F"/>
    <rect x="24" y="160" width="170" height="6" fill="#77736C"/><rect x="24" y="174" width="120" height="6" fill="#77736C"/>
    <rect x="24" y="200" width="100" height="34" fill="#FF5A1F"/><rect x="24" y="262" width="272" height="34" fill="none" stroke="#F5F1E8" stroke-width="2"/><circle cx="44" cy="279" r="6" fill="#FF5A1F"/></svg>`
};
Object.keys(WORK_ART).forEach(k => {
  const box = document.querySelector(".art." + k);
  if (box) box.innerHTML = WORK_ART[k];
});

// ===== OPTIONAL REAL PHOTOS =====
// Add files to an "images" folder: portrait.jpg, work1.jpg, work2.jpg, work3.jpg
// A found photo replaces the drawing. A missing file leaves the drawing, so nothing breaks.
document.querySelectorAll("[data-shot]").forEach(box => {
  const img = new Image();
  img.alt = box.dataset.alt;
  img.onload = () => box.replaceChildren(img);
  img.src = box.dataset.shot;
});

// ===== SCROLL ANIMATIONS =====
document.documentElement.classList.add("js");
document.querySelectorAll(".about > *, .work, .svc li, .skills li, .contact > *")
  .forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 3) * 0.08 + "s"; });
const seen = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));

// ===== BACK-TO-TOP BUTTON =====
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600));

// ===== CONTACT FORM =====
// Opens the visitor's email app. Change the address below to your own.
const CONTACT_EMAIL = "hello@kainavarro.example";
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), text = form.message.value.trim();
  if (!name || !email || !text || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = "Please fill in every field with a valid email address.";
    msg.className = "form-msg error";
    return;
  }
  const body = "Name: " + name + "\nEmail: " + email + "\n\n" + text;
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Portfolio enquiry from " + name) + "&body=" + encodeURIComponent(body);
  msg.textContent = "Thank you! Your email app is opening. Press send there to finish.";
  msg.className = "form-msg ok";
  form.reset();
});
