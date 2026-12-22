import type { ElectrobunConfig } from "electrobun";

export default {
	app: {
		name: "Superset Planner",
		identifier: "dev.exerciseplanner.app",
		version: "0.0.1",
	},
	build: {
		mainProcess: "bun",
		bun: {
			entrypoint: "src/bun/index.ts",
		},
		copy: {
			dist: "views/mainview",
		},
		watchIgnore: ["dist/**", "src/mainview/**", ".cottontail-tmp/**", "screenshots/**"],
		mac: {
			bundleCEF: false,
		},
		linux: {
			bundleCEF: false,
		},
		win: {
			bundleCEF: false,
		},
	},
	scripts: {
		preBuild: "scripts/build-ui.ts",
	},
} satisfies ElectrobunConfig;
