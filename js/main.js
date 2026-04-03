/* ─────────────────────────────────────────────────────────────
   main.js  –  Dnyandeep Academy
   ─────────────────────────────────────────────────────────────
   TABLE OF CONTENTS
   1. EmailJS Initialisation  ← CONFIGURE THIS FIRST
   2. Mobile Menu
   3. Scroll Fade-Up Animations
   4. Contact Form + EmailJS Send
   5. Sticky Nav Active State
   6. Lucide Icons Init
   ───────────────────────────────────────────────────────────── */

/* ─── 1. EmailJS Initialisation ───────────────────────────────
   HOW TO SET UP:
   a) Go to https://www.emailjs.com and create a free account
   b) Add an Email Service (Gmail is easiest) → copy the Service ID
   c) Create an Email Template               → copy the Template ID
   d) Go to Account → API Keys              → copy the Public Key
   e) Paste the three values below
   ─────────────────────────────────────────────────────────── */
const EMAILJS_PUBLIC_KEY   = 'YOUR_PUBLIC_KEY';   // ← replace
const EMAILJS_SERVICE_ID   = 'YOUR_SERVICE_ID';   // ← replace
const EMAILJS_TEMPLATE_ID  = 'YOUR_TEMPLATE_ID';  // ← replace

emailjs.init(EMAILJS_PUBLIC_KEY);

/* ─── 2. Mobile Menu ─────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click',  () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

/* ─── 3. Scroll Fade-Up Animations ──────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ─── 4. Contact Form ────────────────────────────────────────── */
const form    = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  formMsg.className = 'form-msg';

  // ── Basic validation ──
  const name  = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const grade = form.grade.value;

  if (!name || !email || !phone || !grade) {
    formMsg.textContent = '⚠ Please fill in all required fields.';
    formMsg.classList.add('error');
    return;
  }
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    formMsg.textContent = '⚠ Please enter a valid email address.';
    formMsg.classList.add('error');
    return;
  }

  // ── Disable button while sending ──
  const btn = form.querySelector('.form-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  // ── EmailJS send ──
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name:  name,
    from_email: email,
    phone:      phone,
    grade:      grade,
    message:    form.message.value.trim()
  }).then(() => {
    formMsg.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
    formMsg.classList.add('success');
    form.reset();
    btn.textContent = 'Send Message ✉';
    btn.disabled = false;
  }).catch((err) => {
    console.error('EmailJS error:', err);
    formMsg.textContent = '❌ Something went wrong. Please try WhatsApp or email directly.';
    formMsg.classList.add('error');
    btn.textContent = 'Send Message ✉';
    btn.disabled = false;
  });
});

/* ─── 5. Sticky Nav Active State ────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 80) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current
      ? 'var(--teal)'
      : '';
  });
}, { passive: true });

/* ─── 6. Lucide Icons Init ───────────────────────────────────── */
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
} else {
  window.addEventListener('load', () => lucide && lucide.createIcons());
}

