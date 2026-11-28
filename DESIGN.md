# UNKNOWN® — Product & Design Blueprint

## Identity
UNKNOWN® is an independent digital creative platform. It is not a SaaS dashboard, chatbot, portfolio template or generic tools directory. It is a space for digital discovery, interactive experiments, creative making and experimental storytelling.

**Core idea:** A space to discover, interact, create, and experience the unknown.

## Four departments
1. **ARCHIVE / Discover** — curated digital discoveries, visual references, creative projects and collections. Search, filters, categories, detail pages and related discoveries.
2. **PLAYGROUND / Interact** — browser-based experiments. Initial directions: Gravity, Particles, Orbit, Dimension, Perspective and Fluid. Each experience needs real controls, reset, instructions, touch support and reduced-motion/performance alternatives.
3. **THE LAB / Create** — generative composition tools, geometric artwork, procedural patterns and typography experiments. Controls must affect output; randomize, reset and PNG export must work.
4. **THE UNKNOWN / Experience** — interactive stories, hidden discoveries, scroll-led narratives, unusual transitions and Easter eggs. Mystery must never make navigation inaccessible.

## Homepage direction
- Editorial typography and an original abstract orbital sculpture.
- Navigation: UNKNOWN®, ARCHIVE, PLAYGROUND, THE LAB, THE UNKNOWN, ABOUT.
- Hero statement: “NOT EVERYTHING NEEDS TO BE KNOWN.”
- Introductory statement, featured department previews and a restrained closing section.
- Asymmetric composition, generous whitespace and carefully controlled motion.

## Visual system
- Warm paper: #F3F1EB
- Deep ink: #171817
- Muted text: #777871
- Hairline borders: rgba(23,24,23,.19)
- Restrained sage accent: #B8C5A6
- Typography: DM Sans, DM Mono and Instrument Serif.
- Editorial hierarchy, subtle borders, precise spacing and original visual compositions.

Avoid generic AI gradients, excessive glass effects, repetitive dashboard cards, random stock illustrations, pointless animation, fake metrics and non-functional controls.

## Technical direction
- Next.js App Router, React and TypeScript.
- CSS design system; Framer Motion for purposeful transitions.
- Three.js / React Three Fiber for selected 3D scenes.
- Canvas API for generative visuals and browser-side PNG export.
- Static TypeScript content for the Archive in V1.
- localStorage only for lightweight local preferences.
- Vercel hosting; no paid AI APIs or backend required for the initial release.

Supabase and user accounts are deliberately excluded from V1. Consider cloud saves and community features only after the core platform proves useful.

## Proposed architecture
```
src/
  app/
    page.tsx
    archive/
    playground/
    lab/
    unknown/
    about/
  components/
    layout/
    navigation/
    interactions/
    typography/
  experiments/
    gravity/
    particles/
    orbit/
    dimension/
    perspective/
  lab/
    generators/
    canvas/
    export/
  data/
  hooks/
  lib/
  styles/
  types/
public/
  fonts/
  images/
  models/
  textures/
```

## Roadmap
### Phase 01 — Foundation
Repository, Next.js/TypeScript, global styles, responsive navigation, homepage, documentation and deployment baseline.

### Phase 02 — Brand & homepage
Refine the wordmark and original hero sculpture, motion, responsive behavior and section composition.

### Phase 03 — Archive
Curated entries, search, category filters, collections, detail pages and related discoveries.

### Phase 04 — Playground
Reusable experiment shell and six individual interactive experiences. Prioritize quality over quantity.

### Phase 05 — The Lab
Reusable generator framework, three polished generators, meaningful controls and PNG export.

### Phase 06 — The Unknown
Two complete interactive experiences with clear beginnings, endings and accessible exits.

### Phase 07 — Quality & release
Responsive QA, keyboard access, contrast, reduced motion, performance, metadata, error states, documentation and production deployment.

## V1 completion target
- Responsive editorial homepage.
- Four functioning departments.
- Curated searchable Archive.
- Six genuinely interactive Playground experiments.
- Three Lab generators with export.
- Two complete Unknown experiences.
- About page, custom 404, SEO and accessibility basics.

## Quality bar
Every visible control must work. Every route must have a deliberate state. Support keyboard focus, touch, reduced motion and smaller screens. Avoid fabricated content and fake functionality. Optimize 3D effects and provide a fallback when WebGL is unavailable. Never claim a feature is tested until it has actually been tested.
