# UNKNOWN®

**A space beyond the obvious.** UNKNOWN® is an independent digital world for discovery, interaction, creative making and experimental storytelling.

It is designed as a small collection of focused experiences rather than a conventional dashboard. Each department has a distinct purpose, visual language and set of working interactions.

## The four departments

### 01 — Archive / Discover
- Ten editorial field notes across design, culture, art and ideas.
- Live text search and category filtering.
- Full reading views with original notes and visual studies.
- Local reading list with saved-only filtering.
- No account required; saved items stay in the current browser.

### 02 — Playground / Interact
Six responsive experiments:
- Particles — pointer-responsive point field.
- Orbit — orbital forms and pulse interaction.
- Gravity — move the field's attractor.
- Perspective — a shifting spatial grid.
- Waveform — layered moving signals.
- Lattice — a deformable geometric system.

Shared controls include field intensity, motion speed, pause/resume, reseed and reset. Pointer and touch input are supported.

### 03 — The Lab / Create
Three procedural generators:
- Orbit
- Grid
- Organic

Adjust element count, scale, rotation and monochrome palette. Generate variations, copy colour values, reset and export PNG compositions locally.

### 04 — The Unknown / Experience
Two separate interactive worlds:
- Form Study — a real-time Three.js / React Three Fiber 3D object with pointer response and three narrative fragments.
- Signal Garden — a responsive field of points that reacts to pointer movement and can be reseeded.

The experiences provide a clear exit and routes back to the other departments.

## Studio
A browser-based creative workspace with four modes:
- Poster maker
- Pattern lab
- Colour systems
- Type specimen

Includes live canvas rendering, editable text, canvas formats, palette controls, variation, local save/restore of a setup and PNG export.

## Design principles
- Editorial black, white and restrained neutral palette.
- Generous negative space, precise typography and subtle motion.
- Functional controls over decorative UI.
- Responsive layouts and reduced-motion considerations.
- Local-first interaction: no paid API, account or backend is required for the current V1 experience.

## Technology
- Next.js 15 App Router
- React 19 and TypeScript
- Three.js and React Three Fiber
- HTML Canvas API
- CSS and Lucide icons
- Browser localStorage for lightweight saved preferences

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Release and QA status

The feature roadmap is implemented at the code level. A successful Vercel build confirms compilation and static generation, but does not replace real browser testing. Before production promotion, verify all routes and controls on desktop and mobile, test keyboard navigation and reduced motion, confirm PNG exports, and test the 3D fallback on devices without WebGL support.

## Roadmap status

| Phase | Scope | Status |
|---|---|---|
| 01 | Foundation | Implemented |
| 02 | Brand and homepage | Implemented |
| 03 | Archive | Implemented |
| 04 | Six Playground experiments | Implemented |
| 05 | Three Lab generators | Implemented |
| 06 | Two Unknown experiences | Implemented |
| 07 | QA, optimization and release | Verification required |

UNKNOWN® is an evolving creative platform. Features should only be marked production-verified after they have been tested on real devices.
