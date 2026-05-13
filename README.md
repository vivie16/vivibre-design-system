# VivieLibre — Design System

> Le studio créatif personnel de **Virginie** — `vivibre.com`
>
> Créatrice d'applications web, d'outils numériques et de sites internet.
> Profil **geek, exploratrice, voyageuse**. **Dyslexique** — l'accessibilité
> est une priorité absolue dans tout ce qui sort du studio.

This is the design system for **VivieLibre studio**, the umbrella brand that
shelters Virginie's products. The studio identity (sky-blue, Lexend,
glassmorphism) is distinct from any single product — products inherit the
accessibility ethos and the underlying token scaffolding but may pick their
own product palette on top (e.g. *Vivie Libre* the budgeting app uses
sage-green/terracotta; *AsiaBuzz Studio* uses something else).

---

## 📑 Index

| File / Folder | What it is |
|---|---|
| `README.md` | You are here — brand context, content & visual foundations, iconography |
| `SKILL.md` | Skill manifest — drop the project into Claude Code or invoke from chat |
| `colors_and_type.css` | All design tokens — colors, type scale, spacing, radii, motion, glass |
| `assets/` | Logos, brand marks, icon references, hero imagery |
| `fonts/` | Web-font sources (Lexend via Google Fonts, JetBrains Mono) |
| `preview/` | The cards rendered in the Design System tab |
| `ui_kits/website/` | High-fidelity recreation of `vivibre.com` — the studio site |
| `ui_kits/website/index.html` | Click-thru prototype demo of the studio site |

---

## 🧭 Brand context

**Who.** Virginie — independent French creator. Calls her studio *VivieLibre*
(also stylised *Vivie Libre*, *vivibre*). The play on words is intentional:
*vivre libre* = "to live free".

**What she ships.** Web apps and digital tools. Products visible in her
GitHub today:

- **Vivie Libre** — envelope-method budgeting web app (sage-green palette,
  Fraunces + Public Sans). Source: `vivie16/Webmockupforvivielibre` →
  Figma: `figma.com/design/59gd9eklNRzd62nWcOqcd4/Web-mockup-for-Vivie-Libre`
- **Vievive Legal** — legal pages (`vivie16/vievive-legal`)
- **chinois-hanzi-app** — Chinese-character learning tool (private)
- **AsiaBuzz Studio V4** — travel/Asia-focused (private)
- Several Openclassrooms exercise repos — JS, animations, e-commerce

**Why the studio brand differs from product brands.** *VivieLibre studio* is
the **portfolio voice** — Virginie introducing herself and her work to the
world. It is geekier, more confident, more "atelier" than any consumer
product she ships. Sky-blue says *technical, curious, expansive*; the
glassmorphic surfaces and code-mono accents say *I build software*; Lexend
says *I read carefully, and I want you to too.*

**Sources used to build this system**
- GitHub: `github.com/vivie16/vivibre-design-system` (empty repo — naming reservation only)
- GitHub: `github.com/vivie16/Webmockupforvivielibre` (active — Vivie Libre product code, used here as evidence of Virginie's voice + the React/Tailwind/shadcn stack she works in)
- Brief from user: sky-blue `#38BDF8` signature, Lexend, glassmorphism subtle, `vl-` prefix, dyslexia-first

---

## ✍️ Content fundamentals

**Language.** **French first.** English may appear in code, technical
terms, or international contexts, but copy aimed at users is French. Don't
machine-translate — Virginie writes in plain, warm, occasionally idiomatic
French.

**Voice.** First person singular, *je / mon / mes*. The studio is one human;
the writing reflects that. Inclusive when addressing the reader:
**`vous`** (formal) for the studio site (professional context — clients,
collaborators), **`tu`** allowed in personal product copy if the product's
tone calls for it. Pick one per surface, don't mix.

**Inclusive language.** Mid-dot inclusive forms when addressing a
hypothetical reader: `Prêt·e`, `développeur·euse`, `passionné·e`. Don't
overdo it — once or twice per page is plenty.

**Casing.**
- Headlines: sentence case, never Title Case. "Mon parcours", not "Mon Parcours".
- Buttons & nav: sentence case, action-led. "Voir les projets", "Me contacter".
- The brand name renders as **VivieLibre** in compact UI contexts, **Vivie Libre** (two words) when it appears as a heading or in product names.

**Tone register.**
- *Warm but precise.* Virginie writes like a craftsperson who happens to like
  shipping. Avoid hype words ("révolutionnaire", "incroyable", "magique").
- *Personal anecdote OK.* Real travel stops, real projects, real numbers.
- *No corporate platitudes.* "Nous croyons que…" is forbidden. Use "je".

**Examples — pulled from her actual product copy**

> "Reprendre le contrôle de votre argent, une enveloppe à la fois."
> *(Footer tagline, Vivie Libre. Concrete, gentle, action-forward.)*

> "Il y a quelques années, j'étais comme vous : fins de mois difficiles…"
> *(About section. Specific, vulnerable, present.)*

> "Pas de promesses miracles, juste des outils concrets et une méthode qui marche vraiment."
> *(Anti-hype disclaimer. The signature move.)*

**Studio-voice variants** (what we should write for `vivibre.com` itself)

> "Je conçois et je code des outils numériques qui ne se mettent pas en travers du chemin."

> "Mes projets vivent entre Paris et l'Asie du Sud-Est. Mes outils vivent en ligne."

> "Lexend, contraste élevé, claviers qui marchent : l'accessibilité n'est pas une option."

**Emoji.** **Used sparingly.** In product UI (Vivie Libre) Virginie uses
1–2 emoji per section as visual anchors (📋 💶 📊). On the studio site,
emoji should be **rare to zero** — substitute with Lucide line icons or
small SVG marks. Never put emoji in a heading on the studio surface.

**Numbers, dates, currencies.** French conventions. `1 250 €` not `1,250€`.
`12 mars 2026`, lowercase month. 24-hour time.

---

## 🎨 Visual foundations

### Signature

Sky blue **`#38BDF8`** on a near-white or near-black ground, framed by
**Lexend** at generous sizes. Glassmorphic chrome that lets the underlying
hue tint through. Everything else is in service of those three things.

### Colors

- **Primary** — sky blue `#38BDF8`. Used for CTAs, links, accents on focus,
  and the soft glow on hovered surfaces. Never on body text.
- **Accent green** — emerald `#34D399`. "Aller", success, milestones,
  positive deltas. Used as the second accent, sparsely.
- **Accent gold** — amber `#F59E0B`. Highlight, "à voir", featured. The
  *least frequent* of the three accents — reserve it for moments.
- **Neutrals** — Slate scale (`#020617` → `#F8FAFC`). Slightly cool to
  harmonize with sky.
- **Both modes** ship as first-class. The site auto-detects
  `prefers-color-scheme` and exposes a toggle. Components must never assume
  one mode.

See `colors_and_type.css` for the complete token map (primitives,
semantic tokens, light vs dark).

### Type

- **Lexend** (Google Fonts) — the dyslexia-friendly sans. Weights 300, 400,
  500, 600, 700. This is non-negotiable for body text; substituting another
  sans is a regression.
- **JetBrains Mono** — code, terminal blocks, the geek signature. Used
  intentionally on the studio site to remind people Virginie ships code.
- Body floor is **17px** — 1px higher than typical SaaS. Line-height **1.7**
  for body, **1.15–1.35** for display. Tracking is tight (`-0.02em`) only
  on headlines ≥ 30px; never tight on body.
- Headings are **sentence case** and **`text-wrap: balance`**.

### Backgrounds

- **Light mode:** off-white (`--vl-slate-50`) with white elevated surfaces.
  No large gradients. Optional very-soft radial blue glow at hero corners
  (`rgba(56,189,248,0.18)` blurred 80px) — the only place "decorative
  color" lives.
- **Dark mode:** very deep navy-slate (`--vl-slate-950`), card surfaces at
  `--vl-slate-900`. The blue glow stays — it's the brand.
- **No hand-drawn illustrations.** No repeating patterns. No mesh
  gradients. Photographic imagery is **travel-tinted** (warm, real, not
  AI-glossy) — placeholders in this kit show `<image-slot>` regions.

### Animation

- Curves: ease-out for arrivals (`cubic-bezier(0.22, 1, 0.36, 1)`),
  ease-in-out for state changes. **Never** spring/bounce — that's not the
  vibe.
- Durations: `140ms` micro, `220ms` standard, `380ms` slow, `560ms` page
  transitions.
- Reduced-motion is honored everywhere via `@media (prefers-reduced-motion)`.

### Hover & press states

- **Hover (buttons & cards):** lift by `-2px` translate, add `--vl-shadow-md`
  + faint sky `box-shadow` glow. Color shifts to `--vl-primary-hover` for
  primary buttons (one step darker).
- **Press:** `transform: scale(0.98)` for 100ms, then snap back. NO
  color-only press — shrink is the affordance.
- **Links:** underline appears via `text-decoration-color` transition on
  hover (animated thickness). Plain color-shift hovers are banned.

### Borders

- Hairline always — `1px solid var(--vl-border)`. In dark mode the border
  is a translucent slate (`rgba(148,163,184,0.18)`) — never pure white.
- Cards combine a hairline border AND a soft shadow. Borders alone read as
  unfinished.

### Shadows

Five-step scale from `--vl-shadow-xs` to `--vl-shadow-lg`, plus a special
`--vl-shadow-glow` (blue, signature). Used as:

- `xs/sm` — inputs and chips
- `md` — cards at rest, popovers
- `lg` — modals, dropdowns, the hero card
- `glow` — primary CTA hover, the brand mark on the homepage hero

### Transparency & blur

The **signature surface treatment.** Used for:

- Sticky top nav (`.vl-glass`)
- Floating CTAs and toolbars
- Modal scrims and backdrop layers
- Stats cards that overlap photography

`backdrop-filter: blur(16px) saturate(140%)` is the default; `24px / 160%`
for the strong variant. Always paired with a hairline border so the edge
remains legible on noisy backgrounds.

### Corner radii

Multi-step scale: `4 / 8 / 12 / 18 / 24 / 32 / 999px`. Defaults:

- Inputs, badges, small buttons → `8px`
- Buttons → `12px`
- Cards → `18px`
- Hero cards, modals → `24px`
- Pill buttons & tags → `999px`

Cards are NEVER fully square and NEVER fully circular. The studio reads
*soft-tech*, not *brutalist* and not *toy*.

### Cards

A card = `--vl-bg-elevated` background, `1px` border, `--vl-shadow-md`
shadow, `18px` radius, **24px–32px** of inner padding. On hover (when
interactive), lift `-2px` and add the glow shadow. The optional glass
variant replaces the solid background with `--vl-glass` and adds
`backdrop-filter`.

### Layout rules

- **Max content width** 1180px on desktop. Hero/section padding `80–120px`
  vertical, `24–48px` horizontal.
- **Grid base** 12-column, 24px gutter. Mobile collapses to 4-column.
- **Sticky elements:** nav (top), keyboard-shortcut hint bar (bottom-right
  on the studio site, when keyboard-nav is active).
- **Whitespace is loud.** Don't fill it. If a section feels empty, the fix
  is bigger type — not more chrome.

### Imagery direction

- Warm, real, slightly desaturated. Travel photography (Asia, France) is
  on-brand. AI gloss / stock-business-shaking-hands is anti-brand.
- Photos sit in cards with `18–24px` radius, never full-bleed-to-edge in
  the body (they're framed). Hero may exception this.
- Black-and-white is acceptable for portrait shots; color elsewhere.

---

## 🎯 Iconography

**System:** [**Lucide**](https://lucide.dev) — the same set Virginie uses
in her product code (`lucide-react` in `package.json`). Linear, **1.75px
stroke**, **24px** default size. Loaded via CDN in the UI kit; in
production import the React package.

```html
<!-- via CDN -->
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="sparkles"></i>
<script>lucide.createIcons();</script>
```

```jsx
// in React
import { Sparkles } from 'lucide-react';
<Sparkles size={24} strokeWidth={1.75} />
```

**Usage rules**

- One stroke weight per surface — **never** mix `1px` and `2px` icons.
- Color follows text — icons inherit `currentColor`. Don't pin them to
  brand blue except for primary actions or the brand mark.
- Hit targets ≥ 44px even when the visual icon is 24px — wrap with padding.
- Icons accompany text, they don't replace it. Solo icons (close, menu)
  always carry an `aria-label`.

**Logos & brand marks.** **Pas de monogramme — choix délibéré.** La marque
du studio est un wordmark **typographique pur** : `VivieLibre` en Lexend
semibold avec un dégradé bleu ciel (sky-300 → sky-500 → sky-600). Comme ça
chaque produit (Vivie Libre, AsiaBuzz, futurs) peut avoir sa propre identité
visuelle distincte sans entrer en conflit avec un logo studio fort.

Fichiers livrés :

- `assets/logo-wordmark.svg` — wordmark sur fond clair (dégradé sky standard)
- `assets/logo-wordmark-dark.svg` — wordmark sur fond sombre (dégradé sky éclairci)
- `assets/favicon.svg` — petit `VL` en dégradé sky pour l'onglet navigateur

Dans le code HTML/JSX, utilise la classe `.vl-wordmark` (définie dans
`colors_and_type.css`) plutôt que les SVG quand c'est possible — c'est du
texte sélectionnable, parfaitement scalable, et le dégradé s'adapte
automatiquement au thème.

```html
<span class="vl-wordmark">VivieLibre</span>
<span class="vl-wordmark vl-wordmark-lg">VivieLibre</span>  <!-- hero/grand -->
```

**Emoji.** Avoid on the studio surface (see Content Fundamentals). The one
exception: section headers in this README, for human scanability.

**Unicode chars as icons.** Permitted very sparingly — e.g. `→` for "Read
more" affordances (Lexend ships them well). Never `★`, `✓`, `❤` — use
Lucide.

---

## 🔁 Substitutions flagged

| What | Status | Note |
|---|---|---|
| Lexend `.ttf` | **Linked from Google Fonts CDN** | If you want self-hosted files, drop `.woff2` into `fonts/` and adjust `colors_and_type.css`. |
| JetBrains Mono | **Linked from Google Fonts CDN** | Same — drop into `fonts/` if you want self-host. |
| Logo files | **Wordmark texte uniquement** — pas de monogramme. Décision : chaque produit aura sa propre identité visuelle, le studio reste typographique pur. `assets/logo-wordmark*.svg` + classe CSS `.vl-wordmark`. |
| Photography | All photo regions in the UI kit use `<image-slot>` — drag your own travel/portrait shots in to see the system come alive. |

---

## 🛠️ Using this system

1. Include `colors_and_type.css` in your `<head>`.
2. Add `data-theme="light"` or `data-theme="dark"` to `<html>` (or leave
   unset to respect system preference).
3. Use semantic tokens (`var(--vl-fg)`, `var(--vl-primary)`) — never raw
   primitives — in component CSS.
4. Components are prefixed `vl-` (e.g. `.vl-button`, `.vl-card`,
   `<VlButton>` in JSX).
5. Run a contrast checker. If it fails WCAG AA, the design is wrong, not
   the checker.

See `ui_kits/website/` for a full working example.
