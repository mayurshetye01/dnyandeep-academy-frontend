# Dnyandeep Academy – Website

A single-page static website for Dnyandeep Academy, Sankhali, Goa.

---

## 📁 Project Structure

```
dnyandeep-academy-frontend/
│
├── index.html          ← All page content & layout (HTML only)
├── css/
│   └── style.css       ← All styles, colours, fonts, layout
├── js/
│   └── main.js         ← EmailJS setup, mobile menu, animations
└── images/
    ├── hero.jpg        ← Hero section photo  (add yours here)
    └── teacher.jpg     ← About section portrait (add yours here)
```

---

## ✏️ How to Edit Content

Open **`index.html`** in any text editor (VS Code recommended).
Every editable section is marked with a `✏` comment so you can find it quickly.

| What to edit | Where in index.html |
|---|---|
| Page title & SEO description | Top of `<head>`, marked `✏ SEO` |
| Nav links & academy name | `<!-- NAVIGATION -->` |
| Hero headline, sub-text, stats | `<!-- HERO SECTION -->` |
| About bio & highlight cards | `<!-- ABOUT SECTION -->` |
| Subject names & descriptions | `<!-- SUBJECTS SECTION -->` |
| "Why choose me" cards | `<!-- TEACHING APPROACH -->` |
| Testimonial quotes & names | `<!-- TESTIMONIALS -->` |
| Email, WhatsApp, location | `<!-- CONTACT SECTION -->` |
| Google Maps location | `<iframe>` inside the contact section |
| Footer tagline & social links | `<!-- FOOTER -->` |
| Colours & fonts | `css/style.css` → Section 1 (CSS Variables) |

---

## 🖼️ How to Add Your Photos

### Hero photo  (`images/hero.jpg`)
1. Copy your photo into the `images/` folder and name it `hero.jpg`
   - Ideal size: **800 × 1000 px**, JPG or WebP
2. In `index.html`, find the `<!-- 🖼 HOW TO ADD YOUR PHOTO -->` comment inside `#home`
3. **Delete** the `<div class="hero-img-placeholder">` block
4. **Paste** in its place:
   ```html
   <img src="images/hero.jpg"
        alt="Teacher with student"
        style="width:100%;height:100%;object-fit:cover;"
        loading="eager" />
   ```

### Teacher portrait  (`images/teacher.jpg`)
1. Copy your photo into `images/` and name it `teacher.jpg`
   - Ideal size: **600 × 600 px** square crop, JPG or WebP
2. In `index.html`, find the `<!-- 🖼 HOW TO ADD YOUR PORTRAIT -->` comment inside `#about`
3. **Delete** the `<div class="about-img-placeholder">` block
4. **Paste**:
   ```html
   <img src="images/teacher.jpg"
        alt="Your name"
        style="width:100%;height:100%;object-fit:cover;" />
   ```

> **Tip:** Compress photos before adding them.
> Free tools: [Squoosh](https://squoosh.app) or [TinyPNG](https://tinypng.com).
> Target file size: **under 200 KB** per image.

---

## 📧 How to Set Up the Contact Form (EmailJS)

1. Go to [emailjs.com](https://www.emailjs.com) and create a **free** account
2. **Add an Email Service** (Gmail is easiest) → copy the **Service ID**
3. **Create an Email Template** → copy the **Template ID**
4. Go to **Account → API Keys** → copy the **Public Key**
5. Open `js/main.js` and paste the three values at the very top:

```js
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste here
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste here
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste here
```

### EmailJS template variables to use in your template
| Variable | Contains |
|---|---|
| `{{from_name}}` | Parent's full name |
| `{{from_email}}` | Parent's email address |
| `{{phone}}` | Phone / WhatsApp number |
| `{{grade}}` | Grade selected from dropdown |
| `{{message}}` | Message text |

---

## 🗺️ How to Update the Google Map

1. Go to [maps.google.com](https://maps.google.com) and search your exact address
2. Click **Share** → **Embed a map** → copy the full URL inside `src="..."`
3. In `index.html`, find the `<!-- 🗺 HOW TO GET YOUR GOOGLE MAPS EMBED URL -->` comment
4. Replace the `src` value in the `<iframe>` with your copied URL

---

## 🎨 How to Change Colours

Open `css/style.css` and edit the CSS variables at the top of **Section 1**:

```css
:root {
  --teal:    #2a7a6f;   /* main colour — nav CTA, icons, accents */
  --orange:  #e8824a;   /* buttons, labels */
  --navy:    #1a2e3b;   /* dark section backgrounds */
  --cream:   #faf7f2;   /* page background */
}
```

---

## 🚀 Deployment

### Option A – Netlify (free, fastest)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop this entire project folder onto the Netlify dashboard
3. Your site goes live instantly — no account required for a quick test

### Option B – Render (free, GitHub-connected)
1. Push this folder to a GitHub repository
2. Go to [render.com](https://render.com) → New → Static Site
3. Connect your repo → Deploy

### Option C – Hostinger India / GoDaddy India (paid, production)
1. Buy a domain + hosting plan
2. Upload all files via the File Manager in cPanel
3. Point your domain to the hosting provider

