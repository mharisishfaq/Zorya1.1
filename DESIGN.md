---
name: Zoraya Gems
description: Immersive Luxury Astrological Gemstone Boutique
colors:
  primary: "#D4AF37"
  neutral-bg: "#050505"
  neutral-ink: "#FAFAFA"
  neutral-muted: "#FAFAFA80"
  accent-blue: "#0F52BA"
  accent-red: "#E0115F"
typography:
  display:
    fontFamily: "'Cormorant Garamond', Georgia, serif"
    fontSize: "clamp(2.5rem, 7vw, 6rem)"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Montserrat', Helvetica, sans-serif"
    fontSize: "14px"
    fontWeight: 300
    lineHeight: 1.6
    letterSpacing: "0.03em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
---

# Design System: Zoraya Gems

## 1. Overview

**Creative North Star: "The Celestial Altar"**

Zoraya Gems is a luxury brand dedicated to the intersection of deep earth minerals and cosmic astrolabes. Visual systems must prioritize a feeling of celestial mystery, dark glassmorphism, mathematical refinement, and premium craftsmanship.

### Key Characteristics:
- **Obsidian backdrops** combined with low-intensity radiant gas clouds (nebulas).
- **Asymmetric layouts** with high-contrast, editorial serif headers and light, clean body typography.
- **Glassmorphic panels** with thin borders (`border-white/10`) to hold detailed astrology tools and gemstone metadata.
- **Strictly minimal color application**: Primary gold accents are reserved for interactive and focal states.

---

## 2. Colors

The Zoraya palette is defined by high-contrast gold accents highlighting a deep, cosmic obsidian background.

### Primary
- **Zoraya Gold** (#D4AF37): The color of solar energy, astronomical tracks, and bespoke faceting highlights. Used selectively on focus elements, borders, and main headings.

### Neutral
- **Obsidian Black** (#050505): The primary canvas representing deep space and the volcanic crust.
- **Starlight White** (#FAFAFA): Premium clean typography ink.
- **Muted Starlight** (#FAFAFA80): Secondary text and descriptive labels.

### Named Rules
**The 10% Accent Rule.** Gold accents must occupy no more than 10% of any given viewport. The luxury aesthetic is built on restraint; overusing gold makes the brand look cheap.
**The No-Gradient-Text Rule.** Text must remain a solid color. Gradient texts are prohibited; use typographical contrast (weight, size, font pairing) instead.

---

## 3. Typography

**Display Font:** Cormorant Garamond (with Georgia, serif fallback)
**Body Font:** Montserrat (with Helvetica, sans-serif fallback)

### Hierarchy
- **Display** (Light 300, clamp(2.5rem, 7vw, 6rem), 1.1): Used for main page headers (e.g., "MANIFESTO", "CELESTIAL DIAL").
- **Headline** (Light 300, 1.875rem, 1.3): Used for section introductions.
- **Title** (Regular 400, 1.25rem, 1.4): Used for specimen titles and cards.
- **Body** (Light 300, 14px, 1.6): Used for descriptive paragraphs. Line length must be capped at 75ch.
- **Label** (Medium 500, 11px, uppercase, 3px letter-spacing): Used for metadata, filter headers, and nav items.

---

## 4. Elevation

Depth is conveyed through dark background layers, soft, organic radial gradients (nebulas) placed deep in the background stack, and glassmorphic panels with subtle inset highlights.

### Named Rules
**The Flat-Base Rule.** The base page canvas is completely flat. Panels and containers float with thin, starlight-colored borders (`border-white/5` or `border-white/10`) rather than drop shadows.
**Ambient Nebulas.** Organic gradients (e.g., `#D4AF37` at 5% opacity, 100px blur) may float behind key components to guide eye tracking.

---

## 5. Components

### Navigation
- **Style:** Fixed, completely transparent header with generous horizontal spacing. Only text links and the centered emblem show, floating directly over background content.
- **Desktop Links:** Widely-spaced (`gap-8`) uppercase Montserrat labels with bottom-border transitions.
- **Mobile Links:** Controlled via a clean hamburger toggle. Tapping opens a full-screen, high-blur dark backdrop menu with vertical alignment.

### Buttons
- **Primary:** Rounded pills (`rounded-full`) filled with gold, lettering in black, transforming scale and glow on hover.
- **Secondary:** Transparent fill, gold border, transitioning to solid gold fill on hover.

### Cards
- **Structure:** Rounded borders (`rounded-2xl`), solid black fill with `bg-white/[0.03]`, and thin border `border-white/10`. Internally padded using `p-6` to `p-12`.

---

## 6. Do's and Don'ts

### Do:
- **Do** wrap all page content in layout containers with `px-6 md:px-12 lg:px-24`.
- **Do** leave a minimum of 128px (`h-32` or `pt-32`) top spacing on all main pages to prevent navbar overlaps.
- **Do** check preferences-reduced-motion when initializing GSAP ScrollTriggers.

### Don't:
- **Don't** use standard box shadows; use translucent borders (`border-white/10`) to define cards.
- **Don't** allow nav links or copy to collide with the viewport edges.
- **Don't** use emojis or custom visual icons; use clean Lucide line icons in gold or white.
