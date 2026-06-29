# Conri Coding — Premium Cosmetic Dentistry (Demo Template)

A front-end concept for an ultra-minimalist, boutique cosmetic dentistry platform. Built as a standalone showcase: no frameworks, no build step, no backend.

> **Note:** This is a fictional design template created for demonstration purposes. It does not represent a real business.

## Live Structure

```
.
├── index.html      Markup, content, semantic structure
├── styles.css      Design system, layout, responsive rules
├── script.js       Before/After slider, multi-step form, mobile nav
└── README.md       This file
```

## Features

- **Before & After Showcase** — canvas-based comparison slider with mouse, touch, and keyboard (arrow keys) support
- **VIP Concierge Form** — 4-step form with live progress indicator and `aria-live` step announcements for screen readers
- **Bento Grid** — asymmetric feature grid with custom inline SVG iconography
- **Mobile-first responsive layout** — single-column flow on mobile, multi-column grid from `768px` up
- **Accessible by design** — semantic landmarks, heading hierarchy, focus states, WCAG-AA color contrast

## Design System

| Token | Value |
|---|---|
| Primary background | `#04140f` (Deep Emerald) |
| Accent | `#c9a24b` (Metallic Gold) |
| Display font | Playfair Display |
| Body font | Inter |

## Usage

Open `index.html` directly in a browser — no installation or build tools required. All three files must stay in the same directory.

## Tech Notes

- Vanilla HTML/CSS/JavaScript, no dependencies
- Before/After imagery is procedurally generated as placeholder canvases; swap in real photography via the `createPlaceholderImage` calls in `script.js`
- No inline code comments by design standard — naming and structure are kept self-explanatory

## License

For demonstration and portfolio purposes only.
