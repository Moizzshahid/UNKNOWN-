# UNKNOWN®

UNKNOWN® is an independent, browser-based creative workspace. Its focus is practical: help people make visual assets, experiment with colour and typography, and export work they can use.

## Product direction

The original four-department concept has been replaced by a focused creative toolkit. The primary experience is **Studio**.

## Creative tools

- **Poster maker** — edit headline and supporting copy, choose a canvas format and colour pairing, adjust type scale, and export a PNG.
- **Pattern lab** — generate geometric compositions, tune pattern density, randomize variations, and export a PNG.
- **Colour systems** — explore curated palettes, copy HEX values, and export the palette as a PNG.
- **Type specimen** — create a typographic composition using editable text, scale, format and colour controls.

Each tool opens directly in its matching Studio mode. All rendering and PNG export happen in the browser. The current version does not require accounts, a database, or paid APIs.

## Technology

- Next.js 15 / React 19
- TypeScript
- CSS
- HTML Canvas API
- Lucide icons

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current status

The creative workspace foundation is implemented. This is an active V1, not a claim of a finished commercial-grade product. Browser testing, accessibility review, export verification across devices, and further tool refinement remain part of release QA.

## Principles

- Useful functionality before feature count.
- Direct, responsive controls with immediate feedback.
- Exportable work, not decorative mockups.
- Local-first by default; no account required.
- Clear, deliberate art direction without generic dashboard patterns.
