import { ApplicationMenu, BrowserView, BrowserWindow, Updater } from "electrobun/main";
import type { AppRPC } from "../shared/rpc";
import { loadDotEnv } from "./env";
import { getMediaSample } from "./media";

const DEV_VIEW_URL = "http://127.0.0.1:5273/";

const isDev = (await Updater.localInfo.channel()) === "dev";
if (isDev) await loadDotEnv();
const devServerUp =
	isDev &&
	(await fetch(DEV_VIEW_URL, { method: "HEAD" }).then(
		() => true,
		() => false,
	));

const rpc = BrowserView.defineRPC<AppRPC>({
	handlers: {
		requests: { getMediaSample },
		messages: {},
	},
});

ApplicationMenu.setApplicationMenu([
	{ label: "App", submenu: [{ role: "quit" }] },
	{
		label: "Edit",
		submenu: [
			{ role: "undo" },
			{ role: "redo" },
			{ type: "separator" },
			{ role: "cut" },
			{ role: "copy" },
			{ role: "paste" },
			{ role: "selectAll" },
		],
	},
]);

new BrowserWindow({
	title: "Superset Planner",
	url: devServerUp ? DEV_VIEW_URL : "views://mainview/index.html",
	frame: { width: 1440, height: 960, x: 80, y: 60 },
	rpc,
});
