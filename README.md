# UNKNOWN®
 
UNKNOWN® is an independent digital creative platform for discovery, interaction, creative making and experimental storytelling.

## The four departments

- **Archive / Discover** — searchable editorial notes, category filters and in-page reading views.
- **Playground / Interact** — pointer- and touch-responsive experiments with adjustable intensity, pause and reset controls.
- **The Lab / Create** — procedural orbit, grid and organic generators with adjustable element count, scale, rotation, colour systems and PNG export.
- **The Unknown / Experience** — an interactive 3D object and a short three-part experience with pointer response and direct fragment navigation.

The **Studio** is a practical creative workspace alongside the four departments:
- Poster maker
- Pattern lab
- Colour systems
- Type specimen
- Local save/restore of the current setup and PNG export

## Technology

- Next.js 15 / React 19 / TypeScript
- CSS and Framer Motion
- Three.js / React Three Fiber for the 3D experience
- HTML Canvas API for generative artwork and browser-side PNG export
- Static TypeScript content; no account or database required for the current experience

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project principles

- Useful interactions before feature count.
- Every visible control should have a real action.
- Responsive layouts and touch-friendly interaction.
- Reduced-motion support for animated experiences.
- Exportable work, not decorative mockups.
- Local-first by default; no paid APIs or account required.

## Release status

This is an active creative platform. Build status and browser/device QA should be checked for each release; deployment readiness alone is not a substitute for hands-on testing.
