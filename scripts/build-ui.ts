import { rm } from "node:fs/promises";

const css = ["-i", "src/mainview/index.css", "-o", "src/mainview/tailwind.gen.css"];
const tailwind = Bun.spawnSync([process.execPath, "x", "--bun", "@tailwindcss/cli", ...css, "--minify"], {
	cwd: `${import.meta.dir}/..`,
	stdout: "inherit",
	stderr: "inherit",
});
if (tailwind.exitCode !== 0) process.exit(tailwind.exitCode ?? 1);

await rm("dist", { recursive: true, force: true });
const build = await Bun.build({
	entrypoints: ["src/mainview/index.html"],
	outdir: "dist",
	target: "browser",
	minify: true,
	publicPath: "./",
});
if (!build.success) {
	for (const log of build.logs) console.error(log);
	process.exit(1);
}
console.log(`UI built: ${build.outputs.map((output) => output.path.split(/[\\/]/).pop()).join(", ")}`);
