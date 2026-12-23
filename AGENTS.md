<!-- bmad:context -->
<!-- Verified 2026-12-22 against uncommitted scaffold (no SHA yet). Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## florian-portfolio

Single-page personal portfolio for Florian Salinas. Vite + React 19 + TypeScript, Tailwind v4 (`@tailwindcss/vite`), shadcn/ui (base-nova preset), Motion (ex-Framer Motion), i18next for EN/FR. Static site, no backend. Deployed on Vercel at <https://floriansalinas.com/> from `main`. Planning artifacts live in `_bmad-output/`. BMad modules: Core Tools, Method, Toolsmith.

## Policy

- Never commit raw assets from `_assets/` — they are source files; shipped assets live in `public/`.
- Never hand-edit files in `src/components/ui/` — these are shadcn registry components. Re-run `npx shadcn@latest add <name>` to update, extend via composition instead.
- The site is **dark-first and cyberpunk-styled**. Never introduce light mode or non-cyberpunk components without the owner's approval; the visual system (yellow + black, angular cuts, HUD typography) is the product.

## Where things are

- Entry: `src/main.tsx` → `src/App.tsx` composes all sections in order (Hero → About → Experience → Skills → Projects → Contact).
- Sections: `src/components/sections/`. Each section renders anchor-targetable (`id="about"`, etc.) for the single-page scroll.
- Layout (nav, footer, lang switcher): `src/components/layout/`.
- Cyberpunk effects (glitch, scanlines, L-brackets, HUD tags, section heading): `src/components/effects/`.
- Content data (TypeScript, bilingual via `{ en, fr }` shape): `src/data/` — `profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`.
- UI labels (bilingual JSON): `src/i18n/locales/{en,fr}.json`, loaded via `src/i18n/index.ts`.
- Design tokens and cyberpunk CSS utilities (`cp-glitch`, `cp-scanlines`, `cp-frame`, `cp-clip-corner`, `cp-tag`, `cp-heading`, `cp-divider`): `src/index.css`.
- Static assets served from root: `public/photos/`, `public/docs/`.

## Running and verifying

- Node 24, pnpm 10. Install with `pnpm install`.
- Dev: `pnpm dev` (defaults to `http://localhost:5173/`). Build: `pnpm build` (runs `tsc -b` then `vite build`). Lint: `pnpm lint`.
- `pnpm build` runs the TS project-references build before Vite — type errors fail the build. Always run it before declaring a change done.
- `tsconfig.app.json` sets `verbatimModuleSyntax: true` and `erasableSyntaxOnly: true` — use `import type` for type-only imports and avoid enums / parameter-property shorthand.
- TS `baseUrl` + `paths` emits a deprecation in TS 6→7; the codebase sets `"ignoreDeprecations": "6.0"` in both `tsconfig.json` and `tsconfig.app.json`. Keep both in sync when the alias changes.

## Conventions that differ from defaults

- The `@/*` import alias resolves to `./src/*` (set in `vite.config.ts` and both tsconfigs).
- Translatable content lives in `src/data/*.ts` with `{ en, fr }` shape, read via `useLocale()` from `@/lib/useLocale`; UI labels live in `src/i18n/locales/*.json`, read via `useTranslation()`. Keep them split — do not inline user-facing strings in components.
- Motion imports: `import { motion } from 'motion/react'` — the package is `motion`, not `framer-motion`.
- Lucide dropped brand icons; LinkedIn and GitHub are custom SVGs in `src/components/effects/BrandIcons.tsx`. Do not re-add them to lucide imports.
- Cyberpunk visuals are implemented as CSS utilities in `src/index.css` and reusable effect components in `src/components/effects/` — reuse them before introducing new styling patterns.
- All sections honor `prefers-reduced-motion` (defined once in `src/index.css`); new animations must inherit that behavior, not opt out.

## Known pitfalls

- The dev server currently listens on localhost only. To preview on another device, run `pnpm dev --host`.
- Hero's boot-sequence animation uses a `setTimeout` chain driven by `visibleLines` state. Under React StrictMode's double-invocation in dev, the first mount schedules twice but clears on unmount — do not "fix" this with a ref without verifying the production bundle still animates once.

<!-- /bmad:context -->
