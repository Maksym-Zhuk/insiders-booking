import type { ApiErrorBody } from "@/types/api";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export class ApiError extends Error {
    statusCode: number;

    constructor(statusCode: number, message: string) {
        super(message);
        this.statusCode = statusCode;
    }
}

let refreshPromise: Promise<boolean> | null = null;

function refresh(): Promise<boolean> {
    if (!refreshPromise) {
        refreshPromise = fetch(`${BASE_URL}/auth/refresh`, {
            method: "POST",
            credentials: "include",
        })
            .then((res) => res.ok)
            .finally(() => {
                refreshPromise = null;
            });
    }
    return refreshPromise;
}

async function parseError(res: Response): Promise<string> {
    try {
        const body = (await res.json()) as ApiErrorBody;
        return Array.isArray(body.message)
            ? body.message.join(", ")
            : body.message;
    } catch {
        return res.statusText;
    }
}

async function request<T>(
    path: string,
    options: RequestInit = {},
    retry = true,
): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        credentials: "include",
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...options.headers,
        },
    });

    if (
        res.status === 401 &&
        retry &&
        path !== "/auth/login" &&
        path !== "/auth/register"
    ) {
        const refreshed = await refresh();
        if (refreshed) {
            return request<T>(path, options, false);
        }
        window.dispatchEvent(new Event("auth:expired"));
        throw new ApiError(401, "Session expired");
    }

    if (!res.ok) {
        throw new ApiError(res.status, await parseError(res));
    }

    if (res.status === 204) {
        return undefined as T;
    }

    return (await res.json()) as T;
}

export const api = {
    get: <T>(path: string) => request<T>(path),
    post: <T>(path: string, body?: unknown) =>
        request<T>(path, {
            method: "POST",
            body: body ? JSON.stringify(body) : undefined,
        }),
    patch: <T>(path: string, body?: unknown) =>
        request<T>(path, {
            method: "PATCH",
            body: body ? JSON.stringify(body) : undefined,
        }),
    delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
