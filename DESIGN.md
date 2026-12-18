# Design System: Developer Portfolio

## Product Definition

**Product Type:** Personal Developer Portfolio  
**Audience:** Recruiters, developers, designers, potential clients  
**Context:** Visual presentation of professional identity and technical expertise  
**Style Keywords:** Premium, minimal, technological, professional, 3D interactive, dark theme  
**Stack:** React + TypeScript + Vite + Tailwind CSS + React Three Fiber (R3F)

---

## Visual Identity

### Color Palette (Dark Theme)

**Primary Colors:**
- `--color-background`: `#0a0a0a` (deep charcoal)
- `--color-surface`: `#111111` (card background)
- `--color-border`: `#262626` (subtle borders)
- `--color-text`: `#e5e5e5` (primary text)
- `--color-text-strong`: `#ffffff` (headlines)

**Accent Colors:**
- `--color-accent`: `#00dc82` (emerald - CTA, highlights)
- `--color-accent-muted`: `#091f16` (tint for backgrounds)
- `--color-accent-ring`: `#083e28` (glow effects)

**Semantic Colors:**
- `--color-success`: `#00dc82` (actions, completed)
- `--color-warning`: `#fdc700` (notes, warnings)
- `--color-error`: `#ff6467` (errors)

### Typography

**Fonts:**
- **Headings & UI:** JetBrains Mono (monospace, technical, clean)
- **Body Text:** Inter (modern, highly readable on dark backgrounds)

**Font Loading:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Typescale:**
| Element | Font Size | Weight | Line Height | Use |
|---------|-----------|--------|-------------|-----|
| Hero Title | 4rem (64px) | 700 | 1.1 | H1 - Hero section |
| Section Title | 2.5rem (40px) | 600 | 1.2 | H2 - Section headings |
| Card Title | 1.25rem (20px) | 600 | 1.3 | Project card titles |
| Body | 1rem (16px) | 400 | 1.5 | Paragraph text |
| Caption | 0.875rem (14px) | 400 | 1.4 | Meta info |

---

## Layout & Spacing

**Base Spacing Unit:** 4px

```css
--space-px: 4px;
--space-xxs: 4px;
--space-xs: 8px;
--space-sm: 12px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-xxl: 48px;
--space-section: 80px;
```

**Breakpoints:**
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1439px
- Large Desktop: 1440px+

**Container Max Width:** 1280px (with 32px horizontal padding)

---

## 3D Hero Animation Design

### Concept: "Particle Constellation"
An interactive constellation of particles forming geometric shapes that respond to:
- Mouse movement (3D parallax)
- Scroll position (depth transformation)
- Reduced motion preference (simplified static version)

### Technical Implementation:
- **Library:** React Three Fiber (drei helpers for optimization)
- **Particle System:** InstancedMesh for performance
- **Interaction:** Raycasting with cursor feedback
- **Scroll Animation:** GSAP ScrollTrigger for camera path

### Accessibility Requirements:
- `prefers-reduced-motion` media query detection
- Fallback to static gradient background
- Skip link available
- Pause when offscreen or tab hidden

---

## Component Design

### Navigation Bar
- Fixed position, top of viewport
- Semi-transparent background with blur
- Smooth scroll-behavior: smooth
- Active section indicator (underlined accent color)
- Mobile: hamburger menu with slide-in panel

### Section Layout
- Full viewport height sections
- Content max-width container
- Ample whitespace, clear visual hierarchy
- Entrance animations on scroll (staggered fade-up)

### Project Cards
- Large visual-first layout
- Image mockup dominates
- Minimal text overlay on hover
- Smooth elevation transition (scale + shadow)
- Project name + tech stack badges

### Technology Tags
- Clean pill design
- Consistent icon size
- Optional colored background (muted)
- Accessible labels

### Contact Section
- Simple, uncluttered layout
- Icon + text pairs for contact methods
- External link styling
- Copy email to clipboard interaction

---

## Microinteractions

### Hover States:
- Duration: 150-250ms
- Easing: ease-out for entrance, ease-in for exit
- Transform: translateY(-2px) or scale(1.02)

### Focus States:
- 2px solid outline using accent color
- Visible on all interactive elements
- Respects prefers-reduced-motion

### Scroll Animations:
- Staggered entrance (100ms delay between items)
- Fade up + slight scale from 95% to 100%
- Duration: 400ms with ease-out

---

## Mobile & Responsive Design

### Performance Optimizations:
- Three.js context only mounted in hero section
- Reduce particle count on mobile (50% reduction)
- Touch events for 3D interaction
- Lazy load images outside viewport

### Layout Adjustments:
- Single column on mobile
- Project cards stack vertically
- Nav icons instead of text on small screens
- 3D scene simplified (wireframe only)

---

## Accessibility Standards

| Requirement | Implementation |
|-------------|----------------|
| Contrast 4.5:1 | All text meets WCAG AA |
| Keyboard Navigation | Full tab path, visible focus |
| Reduced Motion | Media query detection, simplified interactions |
| ARIA Labels | Proper labeling for icons and controls |
| Semantic HTML | `<main>`, `<section>`, `<nav>`, `<footer>` |

---

## Anti-Patterns to Avoid

- ✗ Generic template designs
- ✗ Exaggerated progress bars for skills
- ✗ Decorative 3D elements that don't add value
- ✗ Text-heavy sections
- ✗ Placeholder/filler content
- ✗ Inconsistent spacing
- ✗ Hard-coded personal information

---

## Pre-Delivery Checklist

- [ ] No emojis as icons (use Lucide SVGs)
- [ ] cursor-pointer on all interactive elements
- [ ] Smooth transitions (150-300ms)
- [ ] Light/dark contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers-reduced-motion respected
- [ ] Responsive: tested at 375px, 768px, 1024px, 1440px
- [ ] Build passes TypeScript strict mode
- [ ] Lighthouse scores: Performance 90+, Accessibility 90+
- [ ] No horizontal overflow on mobile