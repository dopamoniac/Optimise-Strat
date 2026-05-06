---
Task ID: 7-b
Agent: full-stack-developer
Task: Add scroll-triggered reveal animations, enhance loading skeleton, back-to-top, newsletter, reading time, and keyboard accessibility

Work Log:

**1. Scroll-Triggered Reveal Animations (useReveal + RevealOnScroll)**
- Created `src/hooks/use-reveal.ts` — IntersectionObserver hook that fires once when element enters viewport
- Created `src/components/ui/RevealOnScroll.tsx` — wrapper component with framer-motion fade animation
  - Supports 4 directions: up (default), down, left, right
  - Configurable delay prop
  - Uses once-only behavior (unobserves after first intersection)
  - Easing: [0.22, 1, 0.36, 1] for premium feel

**2. Applied RevealOnScroll to 10 sub-pages:**
- ServicesPage.tsx: Wrapped service cards grid
- MethodologyPage.tsx: Wrapped timeline steps section
- InternationalPage.tsx: Wrapped disclaimer section
- CaseStudiesPage.tsx: Wrapped case study cards grid
- OffersPage.tsx: Wrapped offer cards grid and comparison table
- AboutPage.tsx: Wrapped expertise cards grid
- BlogPage.tsx: Wrapped remaining article cards grid
- ContactPage.tsx: Wrapped trust indicators and form
- BlogArticlePage.tsx: Wrapped article excerpt and content
- LegalPages.tsx: Wrapped legal content section

**3. PageSkeleton.tsx Enhancement**
- Added centered OPTIMISE logo loader with LogoMark component
- Added thin gold progress line at top (3px, animates 0→70% with infinite reverse)
- Added pulsing gold dot with expanding ring animation
- Added "Chargement" label in gold
- Kept all existing skeleton content below

**4. BackToTop.tsx Enhancement**
- Added tooltip "Retour en haut" on hover (charcoal bg, white text, arrow pointer)
- Added SVG progress circle showing scroll percentage
  - Uses strokeDasharray/strokeDashoffset for arc animation
  - Smooth 0.15s transition on scroll
- Changed threshold from 600px to 400px
- Inner gold circle button with ChevronUp icon
- group hover effects for smooth interaction

**5. Footer Newsletter Enhancement**
- Enhanced success state with animated checkmark:
  - Gold circle with white Check icon (scale+rotate entrance)
  - Staggered text fade-in (delay 0.2s)
- Enhanced email input focus glow: stronger gold ring (3px) + outer glow shadow

**6. ServiceDetailPage Reading Time**
- Added useMemo-based reading time calculation (~200 words/min French)
- Combines problems, whatWeDo, process, deliverables, complianceNote
- Displays in hero section: Clock icon + "~X min de lecture"
- Flanked by gold divider lines for editorial feel

**7. useFocusTrap Hook (Keyboard Accessibility)**
- Created `src/hooks/use-focus-trap.ts`
  - Traps Tab/Shift+Tab within container element
  - Queries all focusable elements (a[href], button, input, textarea, select, [tabindex])
  - Filters out hidden elements (aria-hidden, display:none, visibility:hidden)
  - Auto-focuses first focusable element on activation (50ms delay for animation)
  - Restores focus to previously focused element on deactivation
  - Configurable restoreFocus option

**8. Applied useFocusTrap to overlays:**
- SearchOverlay.tsx: Added containerRef + useFocusTrap for full-screen search
- CookieBanner.tsx: Added bannerRef + useFocusTrap for cookie consent
  - Added role="dialog" and aria-label for screen readers

- Ran ESLint: 0 errors (1 pre-existing warning about fonts in layout.tsx)
- Dev server compiles and serves HTTP 200 successfully

Stage Summary:
- 2 new hooks created (useReveal, useFocusTrap)
- 1 new reusable component (RevealOnScroll)
- 10 sub-pages enhanced with scroll-triggered reveal animations
- PageSkeleton upgraded with premium OPTIMISE logo loading animation
- BackToTop button upgraded with SVG progress circle and tooltip
- Newsletter success state enhanced with animated checkmark
- ServiceDetailPage shows estimated reading time
- SearchOverlay and CookieBanner now have focus trap for keyboard accessibility
- Zero lint errors
