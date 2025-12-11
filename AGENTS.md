# Repository Guidelines

## Project Structure & Module Organization
The Vue 3 app lives in `src/`, with `components/` for shared UI, `pages/` for route-level views (lazy-loaded in `src/router/index.js`), `composables/` for `use*` utilities, and `data/` for JSON-like configs that feed cards and forms. Images and fonts stay in `src/assets/` so Vite can optimize them; only static files such as `public/_redirects` and `public/_headers` bypass the bundler. `index.html` contains the CSS-only skeleton—keep it ultralight and inline critical CSS there. Production artifacts land in `dist/` and should remain untracked; deployment knobs live in `netlify.toml`.

## Build, Test, and Development Commands
- `npm install`: restore dependencies after cloning or when `package-lock.json` changes.
- `npm run dev`: launch Vite at http://localhost:5173 with hot module reload.
- `npm run build`: produce an optimized bundle with code splitting, PurgeCSS, compression hooks, and hashed assets.
- `npm run preview`: serve the `dist/` output to verify routing, skeleton dismissal, and EmailJS wiring before deploying.

## Coding Style & Naming Conventions
Use 2-space indentation across Vue, JS, and CSS. Components belong in PascalCase files (`HeroBanner.vue`), composables follow `useThing.js`, and data modules keep camelCase exports. Favor `<script setup>` with Composition API, scoped CSS when styles are component-specific, and CSS variables defined in `src/style.css` for theme tokens. Avoid console logs in production paths—Terser strips them, but lint manually. Keep imports relative to `src/` and group them framework → local.

## Testing Guidelines
There is no automated suite yet; treat `npm run build` as a required gate. After each change, run `npm run preview` and spot-check key pages, ensuring the loader fades once `app-mounted` is applied. Validate performance targets via Lighthouse/PageSpeed (mobile ≥90, desktop ≥95) and confirm assets compress to `.br`/`.gz` under `dist/`. If you add tests later, place `*.spec.js` alongside the modules they cover to keep bundles tree-shakeable.

## Commit & Pull Request Guidelines
Match the existing history with short imperative subjects (`Fix loader opacity bug`) and optional scope tags when helpful. Reference related issues in the body, and mention performance impacts or asset updates explicitly. PRs should include: summary of changes, before/after metrics or screenshots (especially hero/layout tweaks), notes on touched configs (`netlify.toml`, public headers), and manual verification steps (dev server + preview + Lighthouse URLs). Ensure `public/_redirects` remains intact whenever routing is modified.
