// '/api' is this app's own routes. point NEXT_PUBLIC_API_URL elsewhere for a separate backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

type Options = { method?: string; body?: unknown };

const send = (path: string, { method = 'GET', body }: Options = {}) => fetch(`${API_URL}${path}`, {
	method,
	credentials: 'include',
	headers: body ? { 'Content-Type': 'application/json' } : undefined,
	body: body ? JSON.stringify(body) : undefined,
});

let refreshing: Promise<Response> | null = null;

export class RequestError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

export async function request<T>(path: string, options?: Options): Promise<T> {
	let response = await send(path, options);

	// access token expired: refresh once (shared by parallel requests), then retry
	if (response.status === 401 && !path.startsWith('/auth/sign')) {
		refreshing ??= send('/auth/refresh', { method: 'POST' }).finally(() => { refreshing = null; });
		if ((await refreshing).ok) response = await send(path, options);
	}

	const data = await response.json().catch(() => ({}));
	if (!response.ok) throw new RequestError(response.status, data.error || 'Request failed.');
	return data as T;
}
