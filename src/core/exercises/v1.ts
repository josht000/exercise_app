import { getJson } from "./http";

const BASE = "https://oss.exercisedb.dev/api/v1";

export type V1Hit = { exerciseId: string; name: string; gifUrl: string };

export async function searchV1(query: string): Promise<V1Hit[]> {
	const body = await getJson<{ data: V1Hit[] }>(`${BASE}/exercises/search?search=${encodeURIComponent(query)}`);
	return body.data;
}
