# vivibre.com — Studio UI Kit

High-fidelity recreation of Virginie's studio site, using the VivieLibre
design system. This is a click-thru prototype: real navigation, real
theme toggle, real project filter, real contact form — all client-side.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry point — loads React + Babel and renders `App.jsx` |
| `App.jsx` | Top-level page with header, sections, footer |
| `Header.jsx` | Sticky glass top nav + theme toggle |
| `Hero.jsx` | Hero section with display heading + code-snippet glass card |
| `Projects.jsx` | Filterable project grid (live filter + hover states) |
| `About.jsx` | "Mon parcours" personal section |
| `Contact.jsx` | Contact CTA with working client-side form |
| `Footer.jsx` | Studio footer with brand mark |
| `Primitives.jsx` | Shared `<Button>`, `<Card>`, `<Badge>`, `<Tag>`, icons |
| `styles.css` | Site-specific styles on top of the token sheet |

## Running

Open `index.html`. No build step. Tokens come from
`../../colors_and_type.css`; assets from `../../assets/`.

## Interactions implemented

- **Theme toggle** (top-right) — light / dark with persistent
  `data-theme` on `<html>`; respects system preference on first load.
- **Project filter** — Tous / Apps / Sites / Outils tabs filter the grid
  with a smooth opacity transition.
- **Hover lift** on project cards (`-2px translate + glow shadow`).
- **Contact form** — validates inline, shows a success toast on submit.
- **Smooth scroll** to in-page sections via header links.

## Not implemented (intentionally)

- Real backend submission. The form's success state is faked.
- Per-project detail pages. Each card is a clickable placeholder.
- Routing. This is a single-page recreation, not a multi-page app.
