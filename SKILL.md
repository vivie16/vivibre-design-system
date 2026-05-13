---
name: vivielibre-design
description: Use this skill to generate well-branded interfaces and assets for VivieLibre — Virginie's personal creative studio (vivibre.com). Use it for production code, throwaway prototypes, marketing pages, slide decks, or any artifact that needs to feel like it came from the studio. Bilingual French/English; copy aimed at end-users is French. Accessibility-first by default — Lexend, AA+ contrast, 44px tap targets, reduced-motion honored.
user-invocable: true
---

# VivieLibre — design skill

Read `README.md` at the root of this skill, then explore the files below.

## What's in here

- `README.md` — brand context, content fundamentals, visual foundations, iconography. **Start here.**
- `colors_and_type.css` — all design tokens (colors, type scale, spacing, radii, motion, glass surfaces). Light + dark mode.
- `assets/` — wordmark texte (light + dark) + favicon. **Pas de monogramme** — chaque produit du studio aura sa propre identité visuelle ; la marque studio est typographique pure. Utilise la classe CSS `.vl-wordmark` quand tu peux (`<span class="vl-wordmark">VivieLibre</span>`), les SVG en fallback.
- `fonts/` — readme + instructions (fonts ship from Google Fonts CDN inside `colors_and_type.css`; self-hosting is optional).
- `preview/` — small reference cards illustrating every token (colors, type, spacing, components, brand). Open these in a browser if you want to see what each thing looks like before using it.
- `ui_kits/website/` — full high-fidelity recreation of `vivibre.com`. The single best reference for *how the system actually looks assembled*. Read `App.jsx`, `Hero.jsx`, `Projects.jsx`, `Contact.jsx` to see real component patterns.

## How to use

1. **Pull in tokens.** Link `colors_and_type.css` in `<head>`. Every component CSS should reference semantic tokens (`var(--vl-primary)`, `var(--vl-fg)`) — never raw primitives.
2. **Pick a theme.** Set `data-theme="light"` or `"dark"` on `<html>`, or omit to inherit from `prefers-color-scheme`. Both modes are first-class.
3. **Use the `vl-` prefix.** All classes are prefixed `vl-` (`.vl-button`, `.vl-card`, `<VlButton>`). Don't break the convention.
4. **Lexend is non-negotiable** for body text. JetBrains Mono for code and the geek-signature moments. No other body sans.
5. **Glassmorphism is the signature gesture** — use it for sticky nav, floating CTAs, stat overlays. `backdrop-filter: blur(16-24px) saturate(140-180%)` with a hairline border. Don't overuse — one or two glass surfaces per page is the right dose.
6. **Copy in French** by default. First-person singular (`je`, `mon`, `mes`). Sentence case headings. Inclusive (`prêt·e`). No corporate platitudes.
7. **Accessibility is the brand**, not a checkbox. 17px body floor, 1.7 line-height, 44px tap targets, visible focus rings, `prefers-reduced-motion` honored. If a design fails contrast, the design is wrong.

## When invoked without specifics

Ask the user what they want to build (slide, prototype, marketing page, app screen, etc.), then ask a few clarifying questions about audience, surface, content. Act as an expert designer outputting either HTML artifacts or production code, depending on the need.

## What to output

- **HTML artifacts** — single self-contained files that link `colors_and_type.css` and use components from `ui_kits/`. Copy assets out of `assets/` into the artifact's folder.
- **Production code** — use the JSX components in `ui_kits/website/` as the reference for patterns, not as the literal source to import. Match the visual language exactly; don't reinvent.

## Conventions cheat-sheet

| Surface | Token / pattern |
|---|---|
| Primary CTA | `background: var(--vl-primary)`, `color: var(--vl-fg-on-primary)`, radius `12px`, lift `-1px` + `--vl-shadow-glow` on hover |
| Card | `background: var(--vl-bg-elevated)`, `1px var(--vl-border)`, radius `18px`, `--vl-shadow-md` |
| Glass surface | `.vl-glass` class or `background: var(--vl-glass)`, `backdrop-filter: blur(16px) saturate(140%)`, hairline `var(--vl-glass-border)` |
| Body text | Lexend 17px / 1.7, `color: var(--vl-fg-muted)`, `text-wrap: pretty` |
| Display heading | Lexend 600, sentence case, tracking `-0.02em` if ≥30px, `text-wrap: balance` |
| Code | JetBrains Mono, `background: var(--vl-bg-sunken)`, hairline border |
| Focus ring | `box-shadow: var(--vl-focus-ring)` — never remove without replacement |
| Motion | `cubic-bezier(0.22, 1, 0.36, 1)` ease-out, `220ms` standard. Never spring. |

## Things to avoid

- ❌ Title Case headings
- ❌ Pure gradients as background décor (other than the subtle sky+emerald radial atmosphere)
- ❌ Springy / bouncy animation
- ❌ Color-only state changes (always pair with motion or text)
- ❌ Substituting another sans for Lexend in body text
- ❌ Hype words: "révolutionnaire", "magique", "incroyable", "we believe…"
- ❌ Emoji in studio-surface headings (sparingly OK in product UI, never in `vivibre.com` chrome)
