import { useEffect, useState } from "react";
import { desktop } from "../../platform/desktop";
import type { MediaSample } from "../../shared/rpc";

export type Still = { url: string; width: number; height: number };

function drawFirstFrame(dataUrl: string): Promise<Still> {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => {
			const canvas = document.createElement("canvas");
			canvas.width = image.naturalWidth;
			canvas.height = image.naturalHeight;
			const context = canvas.getContext("2d");
			if (!context) return reject(new Error("2D canvas is unavailable"));
			context.drawImage(image, 0, 0);
			try {
				resolve({ url: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height });
			} catch (error) {
				reject(error);
			}
		};
		image.onerror = () => reject(new Error("GIF did not decode"));
		image.src = dataUrl;
	});
}

type Loaded = { sample: MediaSample; ms: number };
let pending: Promise<Loaded> | undefined;

function loadMedia(): Promise<Loaded> {
	pending ??= (async () => {
		const started = performance.now();
		const sample = await desktop.request.getMediaSample({});
		return { sample, ms: Math.round(performance.now() - started) };
	})();
	return pending;
}

export function useMediaSample() {
	const [state, setState] = useState<{ sample?: MediaSample; ms?: number; error?: string }>({});
	useEffect(() => {
		loadMedia().then(
			({ sample, ms }) => setState({ sample, ms }),
			(reason: unknown) => setState({ error: String(reason) }),
		);
	}, []);
	return state;
}

export function useFirstFrame(dataUrl: string | undefined) {
	const [still, setStill] = useState<Still | null>(null);
	const [error, setError] = useState<string | null>(null);
	useEffect(() => {
		if (!dataUrl) return;
		let live = true;
		drawFirstFrame(dataUrl).then(
			(frame) => {
				if (live) setStill(frame);
			},
			(reason: unknown) => {
				if (live) setError(String(reason));
			},
		);
		return () => {
			live = false;
		};
	}, [dataUrl]);
	return { still, error };
}
