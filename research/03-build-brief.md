# Phase 3: Master Build Brief — The Pro Man Inc.

## Design Direction

### Color Palette
Grounded in client's existing brand blue, refined with competitive intelligence.

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Primary | Sky Blue | #39A3D1 | CTAs, links, highlights, accents |
| Secondary | Dark Navy | #0B212D | Headers, nav, footer, text overlays |
| Accent | Warm Gold | #D4A843 | Badges, stars, premium accents |
| Background | Off-White | #F8F7F4 | Page backgrounds |
| Surface | White | #FFFFFF | Cards, content sections |
| Text Primary | Near-Black | #1A1E23 | Body copy |
| Text Secondary | Slate Gray | #5A6672 | Captions, metadata |
| Success | Forest Green | #2D8A4E | Trust badges, checkmarks |

### Typography
- **Heading:** Inter (700, 600) — clean, modern, highly legible. Used by top competitor Property Fence.
- **Body:** Inter (400) — consistent pairing for readability
- **Display/Hero:** Bebas Neue (400) — bold impact for hero headlines (carried from existing brand)
- **Scale:** clamp()-based responsive sizing

### Photography Style
- Real project photography from existing Pro Man portfolio (16 fence photos available)
- Warm, natural light — backyard settings
- Supplement with 2-3 professional stock images for hero backgrounds and service headers
- No generic stock photos of smiling contractors

### Animation Approach
- Scroll-triggered reveals via GSAP ScrollTrigger (gsap.set + gsap.to pattern)
- Subtle fade-up (40px, 0.6s) for content sections
- Staggered card reveals
- Hover states on service cards (scale 1.02, shadow elevation)
- Hero: Full-bleed scroll-driven frame animation (placeholder until MP4 provided)
- `prefers-reduced-motion` respected throughout

### What to AVOID
- Generic template look (Mississauga Landscaping, Spring Man)
- Plugin bloat and slow loading
- Stock photography of random contractors
- reCAPTCHA-heavy forms (use honeypot instead)
- Diluting the fencing focus with unrelated services

---

## Site Architecture

Based on competitor analysis, the existing service structure is already strong. We'll maintain 5 service pages and add a gallery and about page for depth.

| Page | Purpose | Priority |
|------|---------|----------|
| **Home** (index.html) | Hero + services overview + process + why us + testimonials + CTA | Primary |
| **Wooden Fence Installation** | Dedicated service page with types, process, benefits, FAQ | Primary |
| **Wooden Deck Installation** | Dedicated service page with process, benefits, FAQ | Primary |
| **Wrought Iron Fence Installation** | Dedicated service page with benefits, FAQ | Primary |
| **Chain Link Fence Installation** | Dedicated service page with benefits, FAQ | Primary |
| **Fence Removal** | Dedicated service page with process, FAQ | Primary |
| **Gallery** | Portfolio showcase — filterable by fence type | Secondary |
| **About** | Founder story, company values, service areas | Secondary |
| **Contact** | Form, map, phone, email, hours | Primary |
| **404** | Helpful error page with navigation back | Utility |

### Navigation Structure
```
Logo                                          [Phone] [Get Free Estimate]
Home | Services ▾ | Gallery | About | Contact
         ├── Wooden Fence Installation
         ├── Wooden Deck Installation
         ├── Wrought Iron Fence Installation
         ├── Chain Link Fence Installation
         └── Fence Removal
```

---

## Content Framework

### Homepage Headline Options
1. **"Mississauga's Owner-Operated Fence Contractor"** — Leads with differentiator
2. **"When You Hire Us, We Show Up. Guaranteed."** — Founder's promise
3. **"Quality Fences Built to Last. No Subcontractors. No Shortcuts."** — Value + differentiator

### Homepage Sections (scroll order)
1. **Hero** — Scroll-driven frame animation + headline + dual CTA ("Get Free Estimate" + "View Our Work")
2. **Trust Bar** — "10+ Years" | "Owner-Operated" | "100% Satisfaction" | "Free Estimates" (icons + text)
3. **Services Grid** — 5 service cards with real photos, brief description, "Learn More" links
4. **How It Works** — 3-step process: Estimate → On-Site Analysis → Build (numbered timeline)
5. **Why Choose Us** — 3 key differentiators with icons: Owner-Operated, Quality Materials, Fast Turnaround
6. **Portfolio Preview** — 6-photo masonry grid with "View Full Gallery" CTA
7. **Testimonials** — Carousel/cards with real customer quotes from Google reviews
8. **Service Areas** — Map or visual showing Mississauga, Etobicoke, Oakville, Bolton
9. **FAQ** — Top 5 questions from across service pages
10. **Contact CTA** — Full-width section with form + phone + email

### SEO Keyword Targets
- fence contractor mississauga (maintain #1)
- fence installation etobicoke (target)
- wood fence installation mississauga (maintain #1)
- deck builder mississauga (improve)
- fence removal mississauga (maintain)
- wrought iron fence mississauga (target)
- chain link fence mississauga (target)

---

## Conversion Playbook

### Primary Conversion Goal
Lead capture via contact form (name, service type, location, email, phone, message)

### CTA Strategy
| Location | Primary CTA | Secondary CTA |
|----------|-------------|---------------|
| Hero | "Get Your Free Estimate" | "View Our Work" |
| Service pages | "Get Your Free Estimate" | "Call (416) 356-5085" |
| Gallery | "Start Your Project" | — |
| About | "Get in Touch" | — |
| Footer (all pages) | "Get Your Free Estimate" | Phone number |

### Social Proof Plan
- Google reviews embedded on homepage and each service page
- Google Maps CID link for review authenticity
- "10+ Years Experience" badge
- "Owner-Operated" badge
- Real customer testimonials with names

### Trust Signals
- [ ] Google review score and link
- [ ] "Free Estimates" prominently displayed
- [ ] Working hours visible in header/footer
- [ ] Phone number clickable (tel: link)
- [ ] Real project photos throughout
- [ ] Founder's personal story on About page
- [ ] Service areas clearly listed

---

## Hero Animation Spec

### Approach
Scroll-driven frame animation using canvas + sticky positioning + GSAP ScrollTrigger.

### Implementation
- Full-bleed container with `height: 350vh` track (desktop), 300vh (tablet), 250vh (mobile)
- Sticky inner container at `top: 0; height: 100vh`
- Canvas element renders extracted video frames
- Frame index calculated from scroll progress: `Math.floor(progress * frameCount)`
- Overlay with gradient for text readability
- Content overlay: badge, headline, subtitle, dual CTA
- Final CTA appears at `progress > 0.85`
- `requestAnimationFrame` for drawing (never draw in scroll handler)
- `devicePixelRatio` for retina displays
- Cover-fit on desktop, 1.2x zoom contain-fit on mobile

### Status: PLACEHOLDER
Awaiting MP4 from client. Hero section will include comment:
`<!-- SCROLL-DRIVEN HERO: Provide MP4 video, frames will be extracted via FFmpeg -->`

---

## Image Sourcing Plan

| Image | Dimensions | Source | Status |
|-------|-----------|--------|--------|
| OG Image | 1200x630 | Generate from hero/logo | Needed |
| Favicon | 64x64 | Extract from existing icon | Available |
| Service hero backgrounds (5) | 1920x800 | Client's existing portfolio photos | Available |
| Gallery images (16+) | Various | Client's existing portfolio | Available |
| Team/founder photo | 800x600 | Stock or client-provided | Needed |
| About page background | 1920x1080 | Stock (residential fence setting) | Needed |

### Image Sources
- Client portfolio: 16 fence photos already on existing site
- Stock: Pexels/Unsplash for 2-3 supplementary backgrounds
- Generated: OG image from logo + brand colors

---

## Technical Specifications

### Tech Stack
- HTML5, CSS3, JavaScript (no frameworks)
- GSAP + ScrollTrigger (CDN, defer)
- Google Fonts (Inter, Bebas Neue)
- Mobile-first responsive
- Semantic HTML5 with full ARIA support

### CSS Architecture
- Design tokens in `:root` (all colors, typography, spacing)
- 8dp spacing rhythm (`--space-1` through `--space-32`)
- Responsive typography with `clamp()`
- `will-change: transform, opacity` on animated elements
- `prefers-reduced-motion` media query

### Schema Markup
- `@type: FenceContractor` (extends HomeAndConstructionBusiness)
- LocalBusiness structured data
- Service schemas per service page
- FAQ schema on pages with FAQs

### Form
- Honeypot spam prevention (no reCAPTCHA)
- `aria-describedby` for validation messages
- Service type dropdown matching 5 services
- Comment in HTML + README section for backend options (Formspree/Netlify/custom)

### Accessibility (built-in from start)
- Skip-to-main link on every page
- `<main id="main">` wrapper
- Semantic landmarks with ARIA roles
- Focus indicators: 3px solid primary outline, 2px offset
- Color contrast WCAG AA (4.5:1 minimum)
- Footer link opacity minimum 0.75

---

## Output Structure
```
site/
├── index.html
├── wooden-fence-installation.html
├── wooden-deck-installation.html
├── wrought-iron-fence-installation.html
├── chain-link-fence-installation.html
├── fence-removal.html
├── gallery.html
├── about.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── css/style.css
├── js/main.js
└── assets/
    ├── frames/           (hero animation — when MP4 provided)
    ├── favicon.png
    ├── og-image.jpg
    └── images/           (portfolio + stock)
```
