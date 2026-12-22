import { Electroview } from "electrobun/view";
import type { AppRPC } from "../shared/rpc";

const rpc = Electroview.defineRPC<AppRPC>({
	maxRequestTime: 30_000,
	handlers: { requests: {}, messages: {} },
});

new Electroview({ rpc });

export const desktop = rpc;
