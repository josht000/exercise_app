import { searchV1 } from "../core/exercises/v1";
import { v2Client } from "../core/exercises/v2";
import type { MediaSample, Result } from "../shared/rpc";

const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

async function settle<T>(load: () => Promise<T>): Promise<Result<T>> {
	try {
		return { ok: true, ...(await load()) };
	} catch (error) {
		return { ok: false, error: message(error) };
	}
}

async function v1Sample() {
	const [hit] = await searchV1("barbell bent over row");
	if (!hit) throw new Error("V1 returned no exercises");
	const res = await fetch(hit.gifUrl);
	if (!res.ok) throw new Error(`GIF request failed: HTTP ${res.status}`);
	const base64 = Buffer.from(await res.arrayBuffer()).toString("base64");
	return { name: hit.name.trim(), gifDataUrl: `data:image/gif;base64,${base64}` };
}

async function v2Sample() {
	const key = process.env["EXERCISE_DB_KEY"];
	const gateway = process.env["GATEWAY_URL"];
	if (!key || !gateway) throw new Error("EXERCISE_DB_KEY or GATEWAY_URL is not set");
	const v2 = v2Client(gateway, key);
	const [hit] = await v2.search("bench press");
	if (!hit) throw new Error("V2 returned no exercises");
	const detail = await v2.detail(hit.exerciseId);
	return {
		name: detail.name.trim(),
		imageUrl: detail.imageUrls?.["480p"] ?? detail.imageUrl,
		videoUrl: detail.videoUrl,
	};
}

export async function getMediaSample(): Promise<MediaSample> {
	const [v1, v2] = await Promise.all([settle(v1Sample), settle(v2Sample)]);
	return { v1, v2 };
}
