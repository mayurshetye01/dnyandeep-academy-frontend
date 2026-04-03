# AGENT.md — Dnyandeep Academy Website

> **Purpose of this file:** Complete context for AI coding agents (Claude, ChatGPT, Copilot) to
> understand, maintain, and extend this project without needing to read the full plan or ask
> clarifying questions. Read this file first before touching any code.

---

## 1. Project Summary

**Dnyandeep Academy** is a static, single-page website for a private tuition teacher based in
**Sankhali, North Goa, India**. The teacher offers one-to-one tuition (in-person and online) for
students in **Grades 1–12** in Mathematics, Science, and English.

### Goals
- Establish an online presence and build a brand
- Attract parents/students searching "tuition in Sankhali" or "private tutor Goa"
- Let parents contact the teacher easily via a form (EmailJS) or WhatsApp
- Be fully static — no backend, no database, no build step required

### What this site is NOT
- Not an LMS or student portal
- No pricing page
- No online payment or booking system
- No newsletter or blog
- No admin dashboard

---

## 2. Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | HTML5 | Semantic elements (`<section>`, `<nav>`, `<footer>`) |
| Styles | Vanilla CSS3 | No framework; all in `css/style.css` |
| Scripts | Vanilla JS (ES6) | No framework/bundler; all in `js/main.js` |
| Icons | [Lucide](https://lucide.dev) via CDN | `lucide.createIcons()` called at end of `main.js` |
| Fonts | Google Fonts | DM Serif Display (headings) + Plus Jakarta Sans (body) |
| Form | [EmailJS](https://www.emailjs.com) via CDN | Browser SDK v4; keys stored in `js/main.js` |
| Maps | Google Maps `<iframe>` embed | Static embed, no API key needed |
| Hosting | Static (Netlify / Render / Hostinger) | Any static host works; no server needed |

### CDN scripts loaded in `<head>` of `index.html`
```html
<script src="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
```

> ⚠️ **Important:** Both CDN scripts must load before `js/main.js` (which is deferred to end of
> `<body>`). Do not move or reorder these script tags.

---

## 3. File Structure

```
dnyandeep-academy-frontend/
│
├── index.html          ← Page content & HTML structure ONLY
├── css/
│   └── style.css       ← ALL styles (761 lines, 13 sections)
├── js/
│   └── main.js         ← ALL JavaScript (128 lines, 6 sections)
├── images/             ← Drop image files here (currently empty)
│   ├── hero.jpg        ← (pending) Hero section photo
│   └── teacher.jpg     ← (pending) About section portrait
├── AGENT.md            ← This file
└── README.md           ← End-user guide (how to edit content, add images, deploy)
```

### File responsibilities — strictly enforced
| File | Owns | Never put here |
|---|---|---|
| `index.html` | All HTML structure and page content text | CSS rules, JS logic |
| `css/style.css` | All visual styling | Inline styles (except one-off overrides inside sections already doing so) |
| `js/main.js` | All interactivity and EmailJS config | HTML generation, CSS rules |

---

## 4. Design System

### Colour Palette (CSS custom properties in `css/style.css` Section 1)

```css
--cream:     #faf7f2   /* page background */
--warm:      #f5efe6   /* alternate section background */
--sand:      #e8ddd0   /* borders, dividers */
--teal:      #2a7a6f   /* primary brand colour: nav CTA, icons, accents */
--teal-lt:   #3a9e91   /* lighter teal: footer logo, hover states */
--teal-dk:   #1d5c54   /* darker teal: hover on nav CTA */
--orange:    #e8824a   /* CTA buttons, section labels */
--orange-lt: #f0a070   /* approach section icons, tagline */
--navy:      #1a2e3b   /* dark section backgrounds, headings */
--text:      #2d3748   /* body text */
--muted:     #718096   /* subtitles, descriptions */
--white:     #ffffff
--radius:    16px       /* standard border-radius */
--shadow:    0 4px 24px rgba(26,46,59,0.10)
--shadow-lg: 0 12px 48px rgba(26,46,59,0.16)
```

> When adding new UI elements, always use these variables — never hardcode colour hex values.

### Typography

| Use | Font | Weight |
|---|---|---|
| All headings (`h1`–`h4`) | DM Serif Display | 400 (regular & italic) |
| Body, labels, buttons, nav | Plus Jakarta Sans | 400 / 500 / 600 / 700 |

### Spacing & Layout
- Max content width: `1100px` (applied via `.container` or inline `max-width` on section inners)
- Section padding: `96px 24px` (desktop), collapses on mobile
- Standard card border-radius: `var(--radius)` = 16px
- Mobile breakpoints: `≤ 900px` (tablet/mobile) and `≤ 600px` (small mobile)

### Section background pattern
| Section | Background |
|---|---|
| Hero (`#home`) | `var(--cream)` |
| About (`#about`) | `var(--warm)` |
| Subjects (`#subjects`) | `var(--navy)` |
| Approach (`#approach`) | `var(--navy)` |
| Testimonials (`#testimonials`) | `var(--warm)` |
| Contact (`#contact`) | `var(--cream)` |
| Footer | `var(--navy)` |

---

## 5. Page Sections (in scroll order)

### 5.1 Navigation (`<nav>`)
- Sticky, `z-index: 100`, frosted glass effect via `backdrop-filter: blur(12px)`
- Logo: `Dnyandeep<span> Academy</span>` — the `<span>` is teal
- Nav links: Home | About | Subjects | Testimonials | Contact (CTA pill)
- Mobile: hamburger button (`#hamburger`) opens fullscreen overlay (`#mobileMenu`)
- Active link highlighted teal via scroll listener in `main.js`

### 5.2 Hero (`#home`)
- Two-column grid (text left, image right); collapses to single column on mobile
- Image area: `.hero-img-wrap` — currently shows placeholder SVG; replace with `<img>` once
  `images/hero.jpg` is available
- Two floating badges overlay the image: `.hero-badge` (bottom-left) and `.hero-badge2` (top-right)
- Stats row: three `.stat` blocks showing headline numbers

### 5.3 About (`#about`)
- Two-column grid (image left, text right); collapses to single column on mobile
- Image: `.about-img-wrap` — currently shows placeholder SVG; replace with `<img>` once
  `images/teacher.jpg` is available. Shape is `border-radius: 50% 20px 50% 20px` (organic blob)
- Three `.highlight` cards with Lucide icons

### 5.4 Subjects (`#subjects`)
- Dark navy background with radial gradient decorations via `::before` / `::after`
- Three `.subject-card` elements in a 3-column grid
- Cards use `:nth-child` for unique gradient backgrounds (teal / orange / blue)
- Each card: icon wrap, subject name, grades badge, description, divider, mode pills

### 5.5 Teaching Approach (`#approach`)
- Dark navy background, continues visually from Subjects
- Italic tagline in `var(--orange-lt)`
- Three `.approach-card` elements in a 3-column grid with glassmorphism style

### 5.6 Testimonials (`#testimonials`)
- Warm background (`var(--warm)`)
- Three `.testi-card` elements in a 3-column grid
- Each card: large quote mark, star rating, italic quote, author avatar + name + role
- Avatars use initials and a background colour (teal default, orange and blue-grey variants)

### 5.7 Contact (`#contact`)
- Two-column grid: left = contact details + Google Maps iframe; right = contact form
- Contact form fields: name, phone, email, grade (select), message (textarea)
- Form submission handled by EmailJS in `main.js`
- Success/error feedback shown in `#formMsg` div

### 5.8 Footer (`<footer>`)
- Dark navy background
- Logo, tagline, three social links (WhatsApp / Instagram / Facebook using Lucide icons)
- Copyright line

---

## 6. JavaScript (`js/main.js`) — Section Map

| Section | What it does |
|---|---|
| 1 | EmailJS init — three `const` values at the top must be replaced with real keys |
| 2 | Mobile menu open/close via class `open` on `#mobileMenu` |
| 3 | `IntersectionObserver` adds `.visible` to `.fade-up` elements when they enter viewport |
| 4 | Contact form: validation → EmailJS send → success/error feedback |
| 5 | Scroll listener highlights active nav link |
| 6 | `lucide.createIcons()` call — must run after DOM is ready |

### EmailJS configuration (currently placeholder)
```js
// js/main.js  —  top of file
const EMAILJS_PUBLIC_KEY   = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID   = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID  = 'YOUR_TEMPLATE_ID';
```
EmailJS template must accept these variables: `from_name`, `from_email`, `phone`, `grade`, `message`.

---

## 7. CSS (`css/style.css`) — Section Map

| Section # | Title | Key selectors |
|---|---|---|
| 1 | CSS Variables | `:root` |
| 2 | Reset & Base | `*`, `body`, `img`, `a`, `h1-h4` |
| 3 | Shared Utilities | `.container`, `.section-label`, `.section-title`, `.section-sub` |
| 4 | Navigation | `nav`, `.nav-inner`, `.nav-logo`, `.nav-links`, `.hamburger`, `.mobile-menu` |
| 5 | Hero | `#home`, `.hero-*`, `.btn-primary`, `.btn-secondary`, `.hero-stats` |
| 6 | About | `#about`, `.about-inner`, `.about-img-wrap`, `.highlight` |
| 7 | Subjects | `#subjects`, `.subject-card`, `.mode-pill` |
| 8 | Teaching Approach | `#approach`, `.approach-card` |
| 9 | Testimonials | `#testimonials`, `.testi-card`, `.testi-avatar` |
| 10 | Contact | `#contact`, `.contact-form`, `.form-group`, `.form-msg` |
| 11 | Footer | `footer`, `.social-link` |
| 12 | Animations | `.fade-up`, `.fade-up.visible` |
| 13 | Responsive | `@media (max-width: 900px)`, `@media (max-width: 600px)` |

---

## 8. Animation System

All animated elements carry the class `.fade-up`:
```css
.fade-up          { opacity: 0; transform: translateY(28px); transition: 0.65s ease; }
.fade-up.visible  { opacity: 1; transform: translateY(0); }
```
The `IntersectionObserver` in `main.js` (threshold 0.12) adds `.visible` once the element
enters the viewport. Once triggered, the element is unobserved (animation plays once only).

Stagger delays on sibling cards use inline `style="transition-delay: 0.1s"` / `0.2s`.

> When adding new sections with animated elements, add class `fade-up` to the element.
> No JS changes needed — the existing observer picks it up automatically.

---

## 9. Image Placeholders

Both image slots currently render SVG placeholder silhouettes. They are replaced like this:

**Hero image** — inside `.hero-img-wrap` in `#home`:
```html
<!-- DELETE the div.hero-img-placeholder block, REPLACE with: -->
<img src="images/hero.jpg"
     alt="Teacher with student"
     style="width:100%;height:100%;object-fit:cover;"
     loading="eager" />
```

**Teacher portrait** — inside `.about-img-wrap` in `#about`:
```html
<!-- DELETE the div.about-img-placeholder block, REPLACE with: -->
<img src="images/teacher.jpg"
     alt="[Teacher's name]"
     style="width:100%;height:100%;object-fit:cover;" />
```

Recommended image specs:
| Image | Dimensions | Format | Max size |
|---|---|---|---|
| `hero.jpg` | 800 × 1000 px (4:5) | JPG or WebP | 200 KB |
| `teacher.jpg` | 600 × 600 px (1:1) | JPG or WebP | 150 KB |

---

## 10. SEO Setup

- Semantic HTML: `<nav>`, `<section id="...">`, `<footer>`, heading hierarchy h1 → h2 → h3
- Meta tags in `<head>`: `description`, `keywords`, `robots`, Open Graph
- Local keywords used: "tuition in Sankhali", "private tutor Goa", "home tuition Sankhali"
- `alt` text must be added to all `<img>` tags when images are added
- Google Maps embed is static (no API key, no JS)
- No `og:image` yet — add one when a suitable photo is available

---

## 11. Pending / To-Do

| # | Task | File(s) to edit |
|---|---|---|
| 1 | Add real hero photo | `images/hero.jpg` + `index.html` (swap placeholder) |
| 2 | Add real teacher portrait | `images/teacher.jpg` + `index.html` (swap placeholder) |
| 3 | Set up EmailJS and replace placeholder keys | `js/main.js` |
| 4 | Replace `your@email.com` with real email | `index.html` → Contact section |
| 5 | Replace `+91 XXXXX XXXXX` with real WhatsApp | `index.html` → Contact section |
| 6 | Replace WhatsApp `href` in footer with real link | `index.html` → Footer |
| 7 | Replace Instagram / Facebook `href` with real links | `index.html` → Footer |
| 8 | Update Google Maps `<iframe src>` to exact address | `index.html` → Contact section |
| 9 | Add `og:image` meta tag once hero photo is available | `index.html` → `<head>` |
| 10 | (Optional) Add Google Analytics or Plausible script | `index.html` → `<head>` |
| 11 | (Optional) Add Google Sheets logging via Apps Script | `js/main.js` → form submit handler |

---

## 12. Constraints & Rules for Agents

1. **No backend.** This is a 100% static site. Do not introduce Node.js, Python, PHP, or any
   server-side code.
2. **No build tools.** No Webpack, Vite, Parcel, npm scripts, or transpilation. Files are served
   as-is.
3. **No CSS frameworks.** Do not add Tailwind, Bootstrap, or any utility-class framework. All
   styles go in `css/style.css` using the existing variable system.
4. **No JS frameworks.** Do not introduce React, Vue, Alpine.js, or any component library.
5. **Honour the file split.** CSS in `css/style.css`. JS in `js/main.js`. Content in `index.html`.
6. **Use CSS variables.** Never hardcode hex colours. Always use `var(--variable-name)`.
7. **Mobile-first responsive.** Any new section must include rules in both the `≤ 900px` and
   `≤ 600px` media queries at the bottom of `style.css`.
8. **Animate new sections.** Add `class="fade-up"` to new section wrappers so they animate in
   on scroll — no JS change required.
9. **Use Lucide icons.** For any new icon needs, use a `<i data-lucide="icon-name">` element.
   The existing CDN and `lucide.createIcons()` call will handle rendering automatically.
   Browse icons at [lucide.dev/icons](https://lucide.dev/icons).
10. **Don't add pricing, booking, payments, newsletter, or a blog.** These are explicitly out of
    scope per the original project plan.
11. **Preserve section order.** The scroll order (Nav → Hero → About → Subjects → Approach →
    Testimonials → Contact → Footer) should not change unless explicitly requested.
12. **Test responsive layout** at 1280px (desktop), 900px (tablet), and 375px (mobile) after
    any layout changes.

---

## 13. Common Change Patterns

### Add a new section
1. Create the HTML block in `index.html` at the correct scroll position with `<section id="new-section">`
2. Add a nav link in both the desktop `<ul class="nav-links">` and the `.mobile-menu` div
3. Add CSS in `css/style.css` under a new numbered section comment
4. Add responsive rules in the `@media (max-width: 900px)` block at the bottom
5. Add `class="fade-up"` to the section's main inner container

### Add a new subject card
1. Copy an existing `.subject-card` block in `index.html`
2. Update the `data-lucide` icon, subject name, grades text, description, mode pills
3. The `:nth-child` gradient rule in `css/style.css` Section 7 controls each card's colour —
   add a new `:nth-child(n)` rule for any card beyond the third

### Add a new testimonial
1. Copy an existing `.testi-card` block in `index.html`
2. Update the quote text, avatar initials, avatar background colour, name, and role
3. Add `style="transition-delay: 0.Xs"` for stagger effect (increment by 0.1s)
4. If adding a 4th+ card, change `.testi-grid` in `css/style.css` to a 2-column layout on
   desktop by updating `grid-template-columns`

### Change brand colours
Edit only the `:root` block at the top of `css/style.css`. All values cascade automatically.

### Add Google Analytics
Paste the GA4 `<script>` snippet inside `<head>` in `index.html`, below the existing CDN links.

