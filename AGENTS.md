## API rules (`api/**`)

@.cursor/rules/api-code-structure-and-best-practices.mdc

## App rules — shadcn/ui (`app/**`, `react-starter/**`, `nextjs-app/**`)

`app/` is the shadcn/ui React app (see `app/AGENTS.md`), so it follows the shadcn rules, not the HeroUI ones.

@.cursor/rules/app-shadcn-code-structure-and-best-practices.mdc

## App rules — HeroUI starter (HeroUI projects only)

.cursor/rules/app-code-structure-and-best-practices.mdc

## Product and design

Read `PRODUCT.md`, `docs/Product_Specification.md` and `DESIGN.MD` before changing the tutorials. The original vanilla
JavaScript version lives in `../mvp/` for reference; do not edit it.

## Local development

For local API work, use `.env.staging` (`npm run start:staging` in `api/`), not `.env.local` — `.env.local` has empty/placeholder integration keys (e.g. `RESEND_API_KEY`), so flows like email sending fail locally with it. `.env.staging` has working keys.

For the app: `npm run dev` and `npm test` in `app/`. Narration recording needs `OPENAI_API_KEY` in `app/.env`, never with a `VITE_` prefix.
