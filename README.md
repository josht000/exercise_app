# Superset Planner

A Windows desktop app for planning weekly supersets. Search ExerciseDB, build groups, and count how often each muscle group is hit. Built with Electrobun.

Status: the planner screen is a style sample with four days and a muscle map. Counting from exercises and storage come next.

## Requirements

- Windows 10 or 11 with the WebView2 runtime (usually already installed)
- [Bun](https://bun.sh) 1.4 or newer
- Node.js 18 or newer (the Electrobun CLI runs on Node)
- Internet on first run, so Electrobun can download its build tools
- Optional: copy `.env.example` to `.env` and set `EXERCISE_DB_KEY` for the V2 exercise database. V1 works without a key.

## Setup

```
bun install
```

This also installs the Electrobun CLI, so you don't need a global install.

## Run

```
bun run dev
```

Opens the app with live reload. Closing the window ends the app, but the dev process keeps running. Press Ctrl+C in the terminal to stop it.

## Build

- UI bundle only: `bun run build:ui` writes `dist/`. This works.
- Installer: `bun run build` writes files under `build/`, then exits with `error: FileNotFound` at its last step. Not fixed yet. Use `bun run dev` to run the app.

## Tech stack

- **Desktop:** Electrobun 2.0.8 (CLI from npm, which downloads Hutch 0.31.0), WebView2
- **Runtime and build:** Bun (main process, bundler, package manager), TypeScript 5.9, Tailwind CSS 4 CLI
- **UI:** React 19, shadcn/ui on Base UI, dnd-kit, Motion, NumberFlow, sonner, cmdk, react-body-highlighter, lucide-react
- **Fonts:** Rubik Wet Paint, Permanent Marker, Geist (Fontsource)
- **Data:** ExerciseDB V1 (free) and V2 (RapidAPI key). zod is installed but not used yet.
- **Quality:** Biome for lint and format. `bun test` with Testing Library is set up but has no tests yet.

Gotchas and project notes are in `AGENTS.md`.
