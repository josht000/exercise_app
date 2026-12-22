# Superset Planner: working notes

Electrobun desktop app for Windows (Android later), built with Bun, React 19 and TypeScript. The full plan is at `C:\Users\jtham\.devin\plans\plan-4e68bbf22b4c0290.md`.

## Commands

- `bun run dev`: Tailwind watch, Bun HMR view server on `127.0.0.1:5273`, and `hutch electrobun dev --watch`. Needs `hutch` on PATH.
- `bun run build:ui`: runs `hutch electrobun prepare`, then Tailwind and `Bun.build` into `dist/`. Electrobun also runs `scripts/build-ui.ts` before each build (`scripts.preBuild`).
- `bun run typecheck`, `bun run lint` (Biome), `bun test` (no tests yet).
- `hutch run build` creates the stable installer (not yet tested).

## Setup notes (Windows)

- Run `hutch` installs from PowerShell, not Git Bash. Git Bash's `tar` misreads `C:` and breaks the installer.
- `~/.hutch` on this PC has no marker file, so Hutch refuses to use it. The project's Hutch home is `%LOCALAPPDATA%\hutch-superset-planner`, set with `HUTCH_HOME` during setup. The installer also added its `bin` folder to the user PATH.
- `.env` is read only in dev, by walking up to the folder that contains `hutch.config.ts`. The key stays in the main process and is never bundled or sent to the page.

## Gotchas

- Closing the app window quits the app, but `hutch electrobun dev --watch` keeps running and holds the build lock until stopped.
- `.cottontail-tmp/` and `screenshots/` must stay in `build.watchIgnore`. Without them, every build retriggers the watcher.
- Build changes to `src/mainview/**` are ignored by the watcher, so use the dev server for UI work. Rebuild for built-file checks.
- Bun HMR fails when a package is first imported during a hot reload (`sonner` showed "Failed to load bundled module"). Reload the window after adding a new package import.
- The shadcn components were changed to match Base UI, which sets `data-orientation`. Selectors now use `data-[orientation=...]` instead of `data-horizontal`/`data-vertical`. Re-check these after any `shadcn add --overwrite`.
- The devkit's `paths` are relative to `.hutch/devkit`. `tsconfig.json` repeats them and adds `@/*` pointing to `../../src/mainview/*`. Re-check after `hutch electrobun update`.
- CDN media has no CORS headers, so canvas stills need the GIF bytes as a data URL from the main process.
- The free V1 server returns HTTP 503 under load. The main process retries, and the picker falls back to V2 previews.
- Electroview's default request timeout is short. The media call sets `maxRequestTime: 30_000`.
- Remote debugging for checks: `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=9333` lets a CDP client read the DOM and click. `Page.captureScreenshot` hung in this setup, so capture the window with PowerShell instead.
