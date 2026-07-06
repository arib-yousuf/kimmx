export async function bffClientFetch<T>(
  url: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(url, { ...init, credentials: "include" });

  if (res.status === 401) {
    const body = await res.json();

    if (["SESSION_EXPIRED", "ACCESS_TOKEN_NOT_FOUND"].includes(body.error)) {
      window.location.assign("/api/auth/login");
      throw new Error("Session expired");
    }
  }

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`BFF request failed: ${res.status} ${text}`);
  }

  return res.json() as Promise<T>;
}
