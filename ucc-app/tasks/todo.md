# Host Sanity Studio at `ucc4me.org/studio`

## Tasks
- [x] 1. Gather codebase context (`sanity.cli.ts`, `sanity.config.ts`, `package.json`, `vercel.json`, `src/App.tsx`).
- [x] 2. Create implementation plan artifact (`implementation_plan.md`).
- [x] 3. Add `project.basePath: '/studio'` to `sanity/sanity.cli.ts`.
- [x] 4. Add `build:studio` and `build:all` scripts to `package.json`.
- [x] 5. Update `vercel.json` with `installCommand`, `buildCommand`, and `/studio` rewrites.
- [x] 6. Verify `npm run build:all` output and `/studio/` asset paths locally.
- [x] 7. Create `walkthrough.md` and document results.

## Review
- `npm run build` (Vite) succeeded cleanly (`dist/index.html` + `dist/assets/`).
- Initial `npm --prefix sanity exec -- sanity build` failed because `npm --prefix exec` keeps `cwd` at the repo root; fixed to `cd sanity && npx sanity build ../dist/studio -y`.
- `npm run build:studio` succeeded in ~57s, generating `dist/studio/index.html` with `<script type="module" src="/studio/static/sanity-CDkK20_h.js"></script>` and `dist/studio/static/`.
- `vercel.json` validated as valid JSON with `installCommand`, `buildCommand`, and `/studio` rewrites ordered ahead of `/(.*)`.
- Remaining manual step: add `https://ucc4me.org` with **Allow credentials** enabled in Sanity Manage CORS origins after deploying.
