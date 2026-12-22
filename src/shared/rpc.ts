import type { RPCSchema } from "electrobun/view";

export type Result<T> = ({ ok: true } & T) | { ok: false; error: string };

export type MediaSample = {
	v1: Result<{ name: string; gifDataUrl: string }>;
	v2: Result<{ name: string; imageUrl: string; videoUrl: string | null }>;
};

export type AppRPC = {
	bun: RPCSchema<{
		requests: {
			getMediaSample: { params: Record<string, never>; response: MediaSample };
		};
		messages: Record<string, never>;
	}>;
	webview: RPCSchema<{
		requests: Record<string, never>;
		messages: Record<string, never>;
	}>;
};
