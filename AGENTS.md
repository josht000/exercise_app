# Superset Planner: working notes

Electrobun desktop app for Windows (Android later), built with Bun, React 19 and TypeScript. The full plan is at `C:\Users\jtham\.devin\plans\plan-4e68bbf22b4c0290.md`.

## Commands

- `bun run dev`: `electrobun prepare`, then Tailwind watch, Bun HMR view server on `127.0.0.1:5273`, and `electrobun dev --watch`. Uses the `electrobun` package in `node_modules`, so no global `hutch` is needed.
- `bun run build:ui`: `electrobun prepare`, then Tailwind and `Bun.build` into `dist/`. Electrobun also runs `scripts/build-ui.ts` before each build (`scripts.preBuild`).
- `bun run build`: `electrobun build --env=stable`. Fails with `FileNotFound` at the last step (see below).
- `bun run typecheck`, `bun run lint` (Biome), `bun test` (no tests yet).

## Setup notes (Windows)

- `electrobun` (npm, pinned 2.0.8) is the Hutch CLI. Scripts run it from `node_modules`, so they don't depend on a global install or PATH entry. The first run downloads Electrobun's build tools.
- The earlier scaffold used `HUTCH_HOME=%LOCALAPPDATA%\hutch-superset-planner`, because `electrobun init` refused `~/.hutch` (no marker file). Nothing in the scripts needs it.
- Hutch's build step fails with `FileNotFound` after writing installers under `build/` (stable and canary). Packaged output doesn't run yet, so use `bun run dev`.
- `.env` is read only in dev, by walking up to the folder that contains `hutch.config.ts`. The key stays in the main process and is never bundled or sent to the page.

## Gotchas

- Closing the app window quits the app, but `electrobun dev --watch` keeps running and holds the build lock until stopped.
- `.cottontail-tmp/` and `screenshots/` must stay in `build.watchIgnore`. Without them, every build retriggers the watcher.
- Build changes to `src/mainview/**` are ignored by the watcher, so use the dev server for UI work. Rebuild for built-file checks.
- Bun HMR fails when a package is first imported during a hot reload (`sonner` showed "Failed to load bundled module"). Reload the window after adding a new package import.
- The shadcn components were changed to match Base UI, which sets `data-orientation`. Selectors now use `data-[orientation=...]` instead of `data-horizontal`/`data-vertical`. Re-check these after any `shadcn add --overwrite`.
- `tsconfig.json` has no `extends` and no `baseUrl` (TypeScript 6 deprecates `baseUrl`). It lists the devkit paths itself, prefixed `./.hutch/devkit/`, and sets `types: ["bun"]`, since TypeScript 6 doesn't load `@types` by default. After `electrobun update`, copy any new paths from `.hutch/devkit/tsconfig.json` with the same prefix.
- Don't add `"ignoreDeprecations": "6.0"`: TypeScript 5.9 (the pinned compiler) rejects it with TS5103.
- Check both compilers after config changes: `bunx tsc --noEmit` (pinned 5.9.3) and `npx -y -p typescript@6 tsc --noEmit -p tsconfig.json` (the editor uses 6.x). Both pass now.
- `src/css.d.ts` declares `*.css` so TypeScript 6 accepts the Tailwind side-effect import.
- CDN media has no CORS headers, so canvas stills need the GIF bytes as a data URL from the main process.
- The free V1 server returns HTTP 503 under load. The main process retries, and the picker falls back to V2 previews.
- Electroview's default request timeout is short. The media call sets `maxRequestTime: 30_000`.
- Remote debugging for checks: `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=9333` lets a CDP client read the DOM and click. `Page.captureScreenshot` hung in this setup, so capture the window with PowerShell instead.
