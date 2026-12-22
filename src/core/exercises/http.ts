const RETRYABLE = new Set([429, 503]);

export async function getJson<T>(url: string, init?: RequestInit, attempts = 3): Promise<T> {
	for (let attempt = 1; ; attempt++) {
		const res = await fetch(url, init);
		if (res.ok) return (await res.json()) as T;
		if (!RETRYABLE.has(res.status) || attempt >= attempts) {
			throw new Error(`HTTP ${res.status} for ${new URL(url).pathname}`);
		}
		const retryAfter = Number(res.headers.get("retry-after"));
		await new Promise((done) => setTimeout(done, retryAfter > 0 ? retryAfter * 1000 : attempt * 2000));
	}
}
