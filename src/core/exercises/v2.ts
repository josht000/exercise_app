import { getJson } from "./http";

export type V2Hit = { exerciseId: string; name: string; imageUrl: string };
export type V2Detail = V2Hit & {
	imageUrls?: Record<string, string>;
	videoUrl: string | null;
};

export function v2Client(gateway: string, key: string) {
	const base = gateway.replace(/\/+$/, "");
	const init: RequestInit = { headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": new URL(base).host } };
	return {
		search: async (query: string) =>
			(await getJson<{ data: V2Hit[] }>(`${base}/api/v1/exercises/search?search=${encodeURIComponent(query)}`, init))
				.data,
		detail: async (id: string) =>
			(await getJson<{ data: V2Detail }>(`${base}/api/v1/exercises/${encodeURIComponent(id)}`, init)).data,
	};
}
