# Minio Studio — Design System

## Brand & Style

Bold, award-winning creative advertising agency inspired by European editorial design houses. Energetic, artistic, and strategically chaotic — blending magazine-editorial precision with playful creative disruption.

## Colors

| Token | Hex | Usage |
|:---|:---|:---|
| Yellow Accent | `#FFD600` | Primary accent, highlight blocks, CTAs, full-bleed sections |
| Pink Accent | `#FF1493` | Graffiti/handwritten accents, scribbles, decorative overlays |
| Black BG | `#1a1a1a` | Contrast sections, footer, press section, strong typography |
| White | `#ffffff` | Page background |
| Teal Accent | `#00BCD4` | Secondary accent for campaign cards |

## Typography

- **Display:** DM Sans Extra Bold 800, tracking `-0.03em`
- **Body:** Inter, 400/700 weight
- **Labels:** Inter 700, 12px, `0.15em` letter-spacing, uppercase

## Layout

- 12-column fluid grid on desktop
- Asymmetric compositions with intentional visual tension
- Color blocking with full-width sections
- Overlapping content blocks and typography
- Section gaps of 120px+ for breathing room

## Key Components

1. **Navbar:** Sticky, transparent → white/backdrop-blur on scroll, uppercase tracking nav links
2. **Hero:** Asymmetric 2-col grid, oversized DM Sans headlines, pink italic "creative" over yellow highlight, hard-shadow CTA buttons, floating geometric decorations, circular "20+ Creatives" badge
3. **Client Logos:** Full-width black with grain overlay, white logo names
4. **Featured Work:** 6-card grid (2-col md, 3-col lg), colorful backgrounds, hover overlay reveal
5. **Campaign Spotlight:** Full-bleed yellow banner, diagonal stripe pattern, oversized typography, rotating decorative circles
6. **Blog:** 3-column editorial cards with yellow/pink/teal tints, tag chips, hover effects
7. **Press:** Black bg with grain, white publication names
8. **Contact:** Full yellow section, 120px headline, bottom-border form fields, hard-shadow-white CTA
9. **Footer:** Black with grain, yellow logo, 3-column grid, social links

## Animations

- Framer Motion fade-in + slide for section entries
- Floating geometric elements (6s float keyframes)
- Hover scale/translate on cards
- Smooth scroll behavior
- Spring transitions on badges

## Tech Stack

- React 19 + TypeScript
- TailwindCSS v4
- Framer Motion
- Vite
