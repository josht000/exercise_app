import page from "../src/mainview/index.html";

const root = `${import.meta.dir}/..`;
const css = ["-i", "src/mainview/index.css", "-o", "src/mainview/tailwind.gen.css"];
const tailwindCommand = [process.execPath, "x", "--bun", "@tailwindcss/cli", ...css];

Bun.spawnSync(tailwindCommand, { cwd: root, stdout: "inherit", stderr: "inherit" });
const tailwind = Bun.spawn([...tailwindCommand, "--watch=always"], { cwd: root, stdout: "ignore", stderr: "inherit" });

const server = Bun.serve({
	port: 5273,
	hostname: "127.0.0.1",
	development: { hmr: true },
	routes: { "/": page },
});
console.log(`View dev server: ${server.url}`);

const app = Bun.spawn(["hutch", "electrobun", "dev", "--watch"], {
	cwd: root,
	stdin: "ignore",
	stdout: "inherit",
	stderr: "inherit",
});

const stop = () => {
	server.stop(true);
	tailwind.kill();
	if (process.platform === "win32") Bun.spawnSync(["taskkill", "/PID", String(app.pid), "/T", "/F"]);
	else app.kill();
};
process.on("SIGINT", () => {
	stop();
	process.exit(0);
});
await app.exited;
stop();
