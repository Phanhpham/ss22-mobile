// Simple API client centralized
// EDIT THIS ONE LINE to point to your backend base URL
// Example: "https://api.yourdomain.com" or "http://localhost:3000"
const API_BASE = "";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new ApiError(msg || res.statusText, res.status);
  }
  // Some endpoints may return 204 or empty body
  const text = await res.text();
  if (!text) return {} as T;
  return JSON.parse(text) as T;
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  return handle<T>(res);
}

export async function apiPost<TReq extends object, TResp = unknown>(
  path: string,
  body: TReq
): Promise<TResp> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle<TResp>(res);
}

export async function apiPut<TReq extends object, TResp = unknown>(
  path: string,
  body: TReq
): Promise<TResp> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle<TResp>(res);
}

export async function apiPatch<TReq extends object, TResp = unknown>(
  path: string,
  body: TReq
): Promise<TResp> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handle<TResp>(res);
}

export async function apiDelete(path: string): Promise<void> {
  const res = await fetch(`${API_BASE}${path}`, { method: "DELETE" });
  await handle(res);
}

export function getApiBase(): string {
  return API_BASE;
}


