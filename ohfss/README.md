# Al Fatah Business & Tax Consultant - Professional Website

A modern, high-performance website for Al Fatah Business & Tax Consultant - Pakistan's trusted FBR-registered tax consultancy firm. Built with HTML, CSS, and vanilla JavaScript featuring advanced 3D animations, conversion optimization, and professional branding.

## 📋 Project Overview

**Website**: [alfatahconsulting.netlify.app](https://alfatahconsulting.netlify.app)  
**Firm**: Al Fatah Business & Tax Consultant  
**Location**: Islamabad, Pakistan  
**Contact**: +92 314 8013720 | alfatahconsulting.pk@gmail.com  

## ✨ Features

- **3D Hero Background** — Three.js animated geometric shapes with parallax effect
- **Service Cards** — Vanilla-Tilt 3D hover effects with glare
- **Dynamic Counters** — CountUp.js with 3D flip-in animations
- **Auto-Rotating Testimonials** — CSS slider with manual navigation
- **Interactive FAQ** — Smooth accordion with expandable answers
- **Contact Form** — WhatsApp integration for instant messaging
- **Responsive Design** — Mobile-first approach (375px → 1440px+)
- **Scroll Animations** — AOS.js fade-up, fade-left effects
- **Sticky Navigation** — Dynamic navbar with scroll detection
- **WhatsApp Floating Button** — Always-accessible contact CTA with pulse animation

## 🎨 Brand Identity

- **Color Palette**:
  - Primary Navy: `#0A1F44`
  - Accent Gold: `#C9A84C`
  - Light Background: `#F4F6FA`
  - Text Dark: `#1A1A2E`

- **Typography**:
  - Headings: Playfair Display (serif) — authority & prestige
  - Body: Inter (sans-serif) — modern & readable

- **Logo**: `/Images/Bilal Logo(AL FATAH) transparent.png`

## 📦 Tech Stack

### Core
- **HTML5** — Semantic markup with meta tags for SEO
- **CSS3** — Modern layout (CSS Grid/Flexbox), animations, responsive design
- **JavaScript (ES6)** — Vanilla JS, no build tools required

### External Libraries (CDN)
- **Three.js (r128)** — 3D graphics for hero background
- **Vanilla-Tilt.js (1.8.1)** — 3D card hover effects
- **AOS.js (2.3.1)** — Scroll-triggered animations
- **CountUp.js (2.6.2)** — Animated number counters
- **Google Fonts** — Playfair Display + Inter
- **Font Awesome 6** — Professional icons

## 📂 Project Structure

```
ohfss/
├── index.html           # Main HTML file - all sections & content
├── style.css           # Complete styling, animations, responsive design
├── main.js             # JavaScript - interactions, 3D, forms
├── vercel.json         # Vercel deployment config
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── Images/
    └── Bilal Logo(AL FATAH) transparent.png
```

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Al Fatah website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/alfatah-website.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Import as-is (no build step required)
   - Click "Deploy"
   - Live URL generated automatically!

3. **Custom Domain** (Optional):
   - In Vercel dashboard → Project Settings → Domains
   - Add your custom domain (e.g., `alfatahconsulting.com`)

### Option 2: Netlify

1. Push to GitHub (steps 1 above)
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Leave build settings blank
6. Click "Deploy"

### Option 3: GitHub Pages

```bash
git branch -M main
git push -u origin main
```

Enable in GitHub Settings → Pages → Deploy from branch (main)

## 📱 Responsive Breakpoints

- **Mobile**: 375px
- **Tablet**: 768px
- **Laptop**: 1024px
- **Desktop**: 1440px+

## 🔧 Configuration

### Logo
Replace `/Images/Bilal Logo(AL FATAH) transparent.png` with your actual logo file.

### Contact Details
Update in `index.html`:
- Phone: `+92 314 8013720`
- WhatsApp: `+92 314 8013720`
- Email: `alfatahconsulting.pk@gmail.com`
- Hours: Monday – Saturday, 9am – 6pm
- Location: Islamabad, Pakistan

### Services
Edit service cards in the SERVICES SECTION (6 services with icons, titles, descriptions).

### Testimonials
Update client testimonials in the TESTIMONIALS SECTION with real client feedback.

### FAQ
Modify FAQs in the FAQ SECTION with Pakistan tax-specific questions & answers.

## 🎯 SEO & Meta Tags

- **Title**: Al Fatah Business & Tax Consultant - Islamabad, Pakistan
- **Description**: FBR-registered practitioners delivering tax compliance, NTN registration, and financial advisory
- **Keywords**: FBR, NTN registration, income tax filing Pakistan, tax consultant Islamabad, sales tax, business advisory
- **OG Tags**: For social media sharing

## 🔒 Security

- Content Security Policy headers configured
- XSS Protection enabled
- Frame options set to SAMEORIGIN
- Secure headers included in `vercel.json`

## 📊 Performance

- **No build step** — Instant deployment
- **Zero dependencies** — No npm packages required
- **Lazy loading** — Images load on demand
- **Optimized animations** — RequestAnimationFrame for smooth 60fps
- **Page Visibility API** — Pauses 3D animations when tab is hidden
- **Mobile-optimized** — Touch-friendly interactive elements

## 🎬 Animation Details

### 1. Hero Three.js Background
- Floating geometric shapes (icosahedron, octahedron, torus)
- 200 gold particles drifting upward
- Mouse parallax effect
- Auto-pauses on page hidden (performance optimization)

### 2. Service Card Tilt
- Vanilla-Tilt 3D effect (max 8° tilt)
- Glare effect matching brand accent
- Scale 1.03 on hover
- Smooth 400ms transition

### 3. Counter 3D Flip-in
- IntersectionObserver triggers on scroll
- CSS 3D flip animation (rotateX)
- CountUp.js numeric animation
- Staggered 150ms delays per counter

### 4. Process Steps
- CSS perspective(1000px) with rotateY effect
- "Turning to face you" hover effect
- Gold border accent on hover

### 5. Testimonials Depth
- Box-shadow layering for 3D effect
- Auto-rotation every 5 seconds
- Manual dot navigation
- Smooth fade transitions

## 📞 Contact Integration

All contact links route to WhatsApp for instant communication:
- "Book Free Consultation" button
- "Inquire" links on service cards
- Contact form submission
- WhatsApp floating action button
- Footer contact links

WhatsApp pre-filled message format:
```
https://wa.me/923148013720?text=URL_ENCODED_MESSAGE
```

## 📝 Sections

1. **Navigation Bar** — Sticky, responsive hamburger menu
2. **Hero** — Full viewport with 3D background & CTAs
3. **Marquee Trust Bar** — Infinite scroll of credentials
4. **Services** — 6 cards with 3D tilt effect
5. **About** — Company pillars & credentials
6. **Why Choose Us** — 4 key differentiators (dark section)
7. **Process** — 3-step timeline with 3D cards
8. **Testimonials** — Auto-rotating client feedback
9. **FAQ** — 6 Pakistan tax-specific questions
10. **Contact** — Info cards + WhatsApp form
11. **Footer** — Logo, links, contact info

## ✅ Checklist for Launch

- [ ] Update logo image path
- [ ] Verify all contact details (phone, email, WhatsApp)
- [ ] Update testimonials with real client quotes
- [ ] Customize FAQ answers for your specific services
- [ ] Test on mobile (iOS Safari, Android Chrome)
- [ ] Test 3D animations in Chrome, Firefox, Safari
- [ ] Verify WhatsApp links work
- [ ] Set up Google Analytics (optional)
- [ ] Submit sitemap to Google Search Console
- [ ] Test Lighthouse performance score
- [ ] Deploy to Vercel / Netlify

## 🐛 Troubleshooting

### Three.js Background Not Showing
- Check if WebGL is supported in browser
- Verify `three.min.js` CDN link loads correctly
- Check browser console for errors

### Vanilla-Tilt Not Working
- Ensure `vanilla-tilt.min.js` loads from CDN
- Service cards must have `data-tilt` or class selector
- Check for JavaScript console errors

### WhatsApp Links Not Opening
- Verify phone number format: `+92 314 8013720`
- Test URL encoding of message text
- On desktop, may require WhatsApp Web

### Responsive Design Issues
- Check CSS media queries at breakpoints: 768px, 1024px, 1440px
- Test on actual devices or DevTools device emulation
- Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)

## 📄 License

All code, design, and content © 2026 Al Fatah Business & Tax Consultant. All rights reserved.

## 👨‍💼 About Al Fatah

**Al Fatah Business & Tax Consultant** is an FBR-registered professional tax consultancy firm based in Islamabad, Pakistan. We specialize in:

- Income tax filing (IRIS-compliant)
- NTN registration (individual & corporate)
- Sales tax registration & monthly/quarterly filing
- Business advisory & tax planning
- Audit representation & FBR compliance
- One-on-one tax consultation

**Founded**: 2024  
**Based**: Islamabad, Pakistan  
**Team**: FBR-registered practitioners with deep regulatory expertise  
**Commitment**: Zero-error policy, 100% confidentiality, reliable service  

---

**Ready to launch?** Deploy to Vercel in 60 seconds — zero build step, instant live! 🚀

For support or questions: **+92 314 8013720** | [WhatsApp Chat](https://wa.me/923148013720) | Email: alfatahconsulting.pk@gmail.com
