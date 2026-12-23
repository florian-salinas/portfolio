<!-- bmad:context -->
<!-- Verified 2026-12-23 against uncommitted theme-system refactor. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## florian-portfolio

Single-page personal portfolio for Florian Salinas. Vite + React 19 + TypeScript, Tailwind v4 (`@tailwindcss/vite`), shadcn/ui (base-nova preset), Motion (ex-Framer Motion), i18next for EN/FR. Static site, no backend. Deployed on Vercel at <https://floriansalinas.com/> from `main`. The site ships **four visual themes** (`cyberpunk`, `bento`, `journal`, `aquarelle`) selected randomly on first visit and cycled by a WebGL morph button; theme id is persisted in `localStorage['theme']`. Planning artifacts live in `_bmad-output/`. BMad modules: Core Tools, Method, Toolsmith.

## Policy

- Never commit raw assets from `_assets/` — they are source files; shipped assets live in `public/`.
- Never hand-edit files in `src/components/ui/` — shadcn registry components. Re-run `npx shadcn@latest add <name>` to update, extend via composition instead.
- Never hand-edit `src/components/morph-orb.ts` or `src/components/ThemeMorphButton.css` — they are vendored from an external shader project. Changes get reverted on next upstream pull.
- `src/data/` and `src/i18n/` are the shared content layer across all themes. Theme-specific copy belongs in i18n under a `_<theme>` suffix (e.g. `projects.title_bento`), not forked into theme folders.

## Where things are

- Entry: `src/main.tsx` → `src/App.tsx` → `<ThemeProvider>` + `<ThemedLayout>` + `<ThemeMorphButton>`. `ThemedLayout` reads the current theme and renders `theme.Layout`.
- Theme system: `src/theme/` — `themes.ts` (array of 4 themes with orb palette + Layout component), `ThemeProvider.tsx` (context, syncs React state ↔ `html[data-theme]` ↔ `localStorage`), `useTheme.ts`.
- Themes: `src/themes/<id>/` — each theme owns its `Layout.tsx`, `Nav.tsx`, `Footer.tsx`, `LanguageSwitcher.tsx`, `sections/*` (or flat `.tsx` for cyberpunk), theme-specific `effects/*`, and its CSS file (`<id>.css`). `journal/` and `aquarelle/` are registered in `themes.ts` with orb palettes only — their `Layout` field points to `CyberpunkLayout` until designed.
- Morph button + orb shader: `src/components/ThemeMorphButton.tsx`, `morph-orb.ts`, `ThemeMorphButton.css`. The button reads the current theme from context, computes the next by cycling `THEMES`, and calls `setThemeId(next.id)` inside `onSwap` so React re-renders under the flash overlay.
- Shared primitives: `src/components/effects/BrandIcons.tsx` (LinkedIn/GitHub SVGs — lucide dropped brand icons).
- Content data (bilingual via `{ en, fr }` shape): `src/data/` — `profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`.
- UI labels (bilingual JSON): `src/i18n/locales/{en,fr}.json`, loaded via `src/i18n/index.ts`.
- Global stylesheet entry: `src/index.css` — imports fonts, Tailwind, `tw-animate-css`, then each theme's CSS. The `@theme inline` block maps shadcn tokens to `var(--*)` vars that each theme scope redefines.
- Pre-paint theme bootstrap: inline `<script>` in `index.html` reads `localStorage['theme']`, falls back to random, and sets `document.documentElement.dataset.theme` **before** Vite's CSS is parsed. Keep its `themes` array in sync with `src/theme/themes.ts`.
- Static assets served from root: `public/photos/`, `public/docs/`, `public/favicon.*`, `public/og.png`, `public/robots.txt`, `public/sitemap.xml`.

## Running and verifying

- Node 24, pnpm 10. Install with `pnpm install`.
- Dev: `pnpm dev` (defaults to `http://localhost:5173/`). Build: `pnpm build` (runs `tsc -b` then `vite build`). Lint: `pnpm lint`.
- `pnpm build` runs the TS project-references build before Vite — type errors fail the build. Always run it before declaring a change done.
- `tsconfig.app.json` sets `verbatimModuleSyntax: true` and `erasableSyntaxOnly: true` — use `import type` for type-only imports and avoid enums / parameter-property shorthand.
- TS `baseUrl` + `paths` emits a deprecation in TS 6→7; the codebase sets `"ignoreDeprecations": "6.0"` in both `tsconfig.json` and `tsconfig.app.json`. Keep both in sync when the alias changes.

## Conventions that differ from defaults

- The `@/*` import alias resolves to `./src/*` (set in `vite.config.ts` and both tsconfigs).
- Theme-scoped CSS uses the pattern `html[data-theme="<id>"] { --background: … }` so switching themes cascades through the shadcn vars without re-mounting any CSS. Theme utility classes (`.cp-*`, `.bt-*`) live in the same file, unscoped — they are only rendered by that theme's components so leakage is impossible.
- Translatable content lives in `src/data/*.ts` with `{ en, fr }` shape, read via `useLocale()` from `@/lib/useLocale`; UI labels live in `src/i18n/locales/*.json`, read via `useTranslation()`. Keep them split — do not inline user-facing strings in components.
- Motion imports: `import { motion } from 'motion/react'` — the package is `motion`, not `framer-motion`.
- Adding a new theme = create `src/themes/<id>/` with `Layout.tsx` (+ its own sections and `<id>.css`), register in `src/theme/themes.ts` with an orb palette, add `<id>` to the `themes` array in the `index.html` pre-paint script, and `@import "./themes/<id>/<id>.css"` from `src/index.css`.

## Known pitfalls

- The morph button's internal theme swap fires inside `orb.play()`'s `onSwap` callback — this is *during* the full-screen flash. If React re-render is slow the user sees a flicker when the flash lifts. Keep layout components fast; avoid heavy synchronous work in effects that run on mount.
- The inline bootstrap script in `index.html` duplicates the `THEMES` array literally (ids only). Any change to `src/theme/themes.ts` must be mirrored there or a saved theme id can fall through to the random fallback.
- `@theme inline` tokens read `var(--font-sans-active)` etc. — if a theme's CSS file forgets to set `--font-sans-active`, Tailwind's `font-sans` resolves to the `:root` fallback (generic sans) instead of the theme's font.

<!-- /bmad:context -->
