# Fonts

VivieLibre uses **Lexend** (display + body) and **JetBrains Mono** (code).
Both are loaded from Google Fonts in `colors_and_type.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
```

## Self-hosting (optional, recommended for production)

Download `.woff2` files from:
- Lexend: https://fonts.google.com/specimen/Lexend
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono

Place them here and replace the `@import` in `colors_and_type.css` with
`@font-face` rules pointing at the local files.

## Why Lexend

Lexend is engineered specifically for readers with dyslexia (research-backed
"hyperexpanded" letterforms increase reading proficiency). It's also a
beautiful contemporary sans on its own — wide proportions, large x-height,
high legibility at small sizes. **Non-substitutable** in this design system.
