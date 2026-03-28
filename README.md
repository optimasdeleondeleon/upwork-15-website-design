# Apex Strategy Group — Management Consulting Website

A polished, executive-level website for a management consulting and business strategy firm, featuring services, case studies, team profiles, and a client inquiry form. Built as a static HTML/CSS preview with a forest green and gold design system.

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage — hero, services overview, stats strip, case study previews, approach, testimonials, team, CTA |
| `services.html` | Full services page — detailed write-ups for all four practice areas with deliverables lists |
| `case-studies.html` | Case studies with filter tabs and expandable detail sections |
| `about.html` | Firm history, values, full partner bios, global presence, D&I statement, careers teaser |
| `contact.html` | Inquiry form, four office addresses, 3-step "what happens next" process section |

## Design System

**Colors**
- Forest green `#1B4332` — primary brand, nav, CTAs, section accents
- Gold `#D4A017` — labels, dividers, stat numbers, hover accents
- Off-white `#FAFAF8` — page background
- Charcoal `#1C1C1C` — headings and body text

**Typography**
- `Libre Baskerville` (Google Fonts) — headings, pull quotes, stat numbers
- `Nunito Sans` (Google Fonts) — body, navigation, labels, buttons

## JavaScript Features

- Sticky navigation with scroll shadow
- Mobile hamburger drawer with Escape key support
- Scroll-reveal animations via `IntersectionObserver`
- Stats counter animation (counts up on scroll into view)
- Case study expand/collapse toggle
- Industry filter tabs with animated card transitions
- Smooth anchor scrolling
- Contact form validation with UX feedback

## Structure

```
upwork-15-website-design/
├── index.html
├── services.html
├── case-studies.html
├── about.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── README.md
```

## To Use

Open any `.html` file directly in a browser. No build tools or dependencies required. Fonts are loaded from Google Fonts CDN.

To replace image placeholders: swap the `.hero__img-placeholder`, `.case-card__img`, `.service-detail__img`, and similar `div` elements with real `<img>` tags or CSS background images.
