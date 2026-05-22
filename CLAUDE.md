# Kimi Cinematic Website

## Overview
A premium cinematic showcase website for "ClaudeWithCoffee" — a Bangalore-based coworking cafe. Built with React 19, TypeScript, Vite, and Tailwind CSS. Every scroll should feel like advancing a scene in a film.

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS with `tw-animate-css` and `tailwindcss-animate`
- **Animations:** GSAP + ScrollTrigger
- **Scrolling:** Lenis (smooth scroll library)
- **3D:** Three.js
- **UI Components:** Radix UI (shadcn-style components)
- **Icons:** Lucide React
- **Charts:** Recharts

## Cinematic Features

### Letterbox Bars
- [Letterbox.tsx](src/components/Letterbox.tsx) — Cinemascope letterbox effect
- Configurable intensity: `subtle` (4vh), `standard` (8vh), `dramatic` (12vh)
- Animated entrance on page load
- `useLetterbox()` hook for programmatic control

### Custom Cursor
- [CustomCursor.tsx](src/components/CustomCursor.tsx) — Enhanced cinematic cursor
- Trail effect with 6 ghost cursors
- Velocity-based skew on fast movement
- Blend mode: `difference` on hover
- Click feedback with scale animation

### Cinematic Animations
Available in [index.css](src/index.css) (`@layer utilities`):
- `letterbox-top/bottom` — Cinemascope bars
- `charReveal` — Kinetic text character reveal with blur
- `wipeLeft/wipeRight/wipeUp` — Directional wipe transitions
- `irisIn/irisOut` — Circular reveal effect
- `dollyIn/dollyOut` — Zoom-in/out with depth
- `cutsceneFade` — Black fade for scene transitions
- `glitch` — RGB split glitch effect
- `lightLeak` — Ambient light leak animation

### Color Grading Classes
- `.cinematic-grade` — Teal shadows, orange highlights (film standard)
- `.warm-grade` — Sepia warm tone
- `.cool-grade` — Cool blue tone
- `.text-gradient` — Animated gradient text fill
- `.text-glow` — Neon glow effect
- `.text-3d` — 3D text shadow

### Text Effects
- `.text-stroke` — Outline text
- `.mask-reveal` — Clip-path reveal
- `.glitch-text` — Glitch effect with RGB split

### Light Leaks & Particles
[CinematicEffects.tsx](src/components/CinematicEffects.tsx):
- `LightLeak` — Ambient light leak with animation
- `AmbientParticles` — Floating particle system
- `FilmBurnOverlay` — Film burn effect

### Scene Transitions
[SceneTransition.tsx](src/components/SceneTransition.tsx):
- Fade, Wipe, Iris, Slide, Cut transitions
- `useSceneTransition()` hook for programmatic use
- `flash()`, `shake()` utility functions

### Cinematic Hooks
[useCinematicAnimations.ts](src/hooks/useCinematicAnimations.ts):
- `useKineticText()` — Character-by-character animation with multiple modes
- `useLineReveal()` — Line-by-line reveal
- `useWipeReveal()` — Clip-path wipe animation
- `useGlitchEffect()` — Dramatic text glitch

## Project Structure

```
src/
├── components/
│   ├── CustomCursor.tsx    # Cinematic cursor with trail
│   ├── Letterbox.tsx       # Cinemascope bars
│   ├── SceneTransition.tsx # Section transitions
│   ├── CinematicEffects.tsx # Light leaks, particles, film burn
│   ├── Preloader.tsx       # Loading animation
│   └── ui/                 # Radix UI components
├── hooks/
│   ├── useCinematicAnimations.ts # All cinematic animation hooks
│   └── ...
├── sections/
│   ├── Hero.tsx           # Hero with 3D coffee cup
│   ├── About.tsx          # About with ring animations
│   ├── Experience.tsx     # Experience cards
│   ├── Community.tsx      # Community section
│   ├── Visit.tsx          # Location/hours
│   ├── Founders.tsx       # Team section
│   ├── Footer.tsx
│   ├── Navigation.tsx
│   └── Ticker.tsx
├── lib/
│   └── utils.ts           # cn() utility
├── App.tsx
└── index.css             # Global styles + cinematic animations
```

## Design Tokens

```css
--ink: #080503          /* Deep black */
--parch: #F4ECD8        /* Warm cream */
--amber: #D4862B        /* Golden amber */
--gold: #EAB96A         /* Light gold */
--rust: #8B3A1C         /* Deep rust */
--glass: rgba(244,236,216,0.04)
--border-c: rgba(212,134,43,0.18)

--ff-display: 'Playfair Display', serif
--ff-sans: 'Syne', sans-serif
--ff-italic: 'Instrument Serif', serif
--ff-body: 'DM Sans', sans-serif
```

## Color Grading Philosophy
- Teal shadows, orange highlights (cinematic standard)
- Subtle film grain overlay (opacity: 0.55)
- Vignette effect on all pages
- Warm color temperature throughout
- Dark theme base (#080503)

## Animation Guidelines

### Camera Movement Language
- Dolly IN: Content scales 1→1.05 with opacity fade
- Dolly OUT: Content scales down, drifts upward
- Pan: Horizontal translation with easing
- Tilt: Vertical rotation (subtle 2-5deg) on hover

### Scroll-Triggered Scenes
- Each section is a "scene" with entrance/exit choreography
- Parallax layers create depth during scroll
- Speed changes: slow-mo on key reveals

### Common Patterns
```tsx
// Letterbox bars
<Letterbox intensity="standard" />

// Light leak in section
<LightLeak position="top-left" size={60} intensity={0.08} animated />

// Kinetic text animation
const kineticRef = useRef(null);
useKineticText(kineticRef, { mode: 'wave', stagger: 0.04 });

// Scene transition
const { trigger, flash, shake } = useSceneTransition();
trigger({ type: 'wipe', direction: 'left' });
```

## Adding New Features

1. Follow existing animation patterns using GSAP
2. Use Lenis for smooth scroll integration
3. Maintain cinematic feel with appropriate transitions
4. Use existing UI components from `/components/ui`
5. Test animations work with scroll-trigger in real browser
6. Keep 60fps performance — use `transform` and `opacity` only for animations

## Common Issues

- Letterbox bars not animating: Check if `.letterbox-top-bar` and `.letterbox-bottom-bar` class names are set
- Kinetic text not working: Ensure `.kinetic-text` class is on the element
- Cursor trail jittery: Increase trail history buffer or reduce RAF frequency
- ScrollTrigger conflicts: Use GSAP context for cleanup

## Performance Tips
- Use `will-change: transform` sparingly
- Prefer CSS animations over JS where possible
- Debounce scroll listeners
- Use `requestAnimationFrame` for continuous animations
- Clean up GSAP contexts and RAFs in useEffect return