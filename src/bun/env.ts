import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

function findProjectRoot(start: string): string | null {
	for (let dir = start; ; dir = dirname(dir)) {
		if (existsSync(join(dir, "hutch.config.ts"))) return dir;
		if (dirname(dir) === dir) return null;
	}
}

export async function loadDotEnv() {
	const root = findProjectRoot(import.meta.dir) ?? findProjectRoot(process.cwd());
	if (!root) return;
	const file = Bun.file(join(root, ".env"));
	if (!(await file.exists())) return;
	for (const line of (await file.text()).split(/\r?\n/)) {
		const match = /^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
		if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
	}
}
