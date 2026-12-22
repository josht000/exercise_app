// @hutch cli=0.31.0 cottontail=0.7.3
export default {
	packageManager: "bun",
	scripts: {
		install: ["hutch", "install", "--frozen-lockfile"],
		dev: ["bun", "scripts/dev.ts"],
		start: ["hutch", "electrobun", "dev"],
		test: ["bun", "test"],
		build: ["hutch", "electrobun", "build", "--env=stable"],
		"build:canary": ["hutch", "electrobun", "build", "--env=canary"],
	},
	electrobun: {
		version: "2.0.8",
	},
};
