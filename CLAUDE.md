# Resume site — bhargavkcy.github.io

Astro static site: a single-page resume for Bhargav Krishna.

## Stack

- Astro 6 (`output: "static"`), TypeScript, no UI framework
- One page, `src/pages/index.astro`; `/resume/` and `/cv/` redirect to `/`
- Deploys to GitHub Pages via GitHub Actions on push to `main`

## Commands

```bash
npm run dev       # localhost:4321
npm run build     # static build -> dist/
npm run preview   # serve the production build
npm run validate  # format:check + astro check + build
```

## Where things live

- `src/data/resume.ts` — all resume content (experience, education, skills)
- `src/config.ts` — name, role, contact links, resume PDF path, nav
- `public/P_Bhargav_resume_new.pdf` — the PDF behind "View resume" / "Download"
- `src/assets/bhargav-profile.png` — profile photo (Astro converts it to WebP)

## Gotchas

- `trailingSlash: "always"` in `astro.config.mjs` — `/resume` 404s, `/resume/` works
- Run `npx prettier --write` on changed files before committing; `npm run validate`
  fails on format drift
- Security: this repo was previously infected with obfuscated code appended to
  `astro.config.mjs` (hidden after long runs of spaces) and an `api.js` run from
  npm scripts. If either file changes unexpectedly, inspect it before running anything.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:

- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
