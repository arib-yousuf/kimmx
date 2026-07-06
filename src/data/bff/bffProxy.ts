import { type NextRequest, NextResponse } from "next/server";
import ENDPOINTS from "@/config/endpoints";

import { env } from "@/lib/runtimeEnv";
import {
  clearSession,
  getSession,
  type Session,
  setSession,
} from "@/lib/session";

async function refreshAccessToken(session: Session) {
  if (!session?.refresh_token) {
    return null;
  }

  const params = new URLSearchParams();
  params.append("grant_type", "refresh_token");
  params.append("client_id", env.server.KEYCLOAK_CLIENT_ID);
  params.append("client_secret", env.server.KEYCLOAK_CLIENT_SECRET);
  params.append("refresh_token", session.refresh_token);

  const res = await fetch(ENDPOINTS.keycloakToken, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });

  if (!res.ok) return null;

  const data = await res.json();

  const newSession = {
    ...session,
    access_token: data.access_token,
    refresh_token: data.refresh_token ?? session.refresh_token,
  };

  await setSession(newSession);

  return newSession;
}

function isTokenExpired(token: string) {
  if (!token) return true;

  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString(),
    );
    const now = Math.floor(Date.now() / 1000);
    return payload.exp && payload.exp < now + 30;
  } catch {
    return true;
  }
}

export async function bffProxy(
  req: NextRequest,
  path: string[],
  search: string = "",
) {
  let session = await getSession();

  if (!session?.access_token) {
    return NextResponse.json(
      { error: "ACCESS_TOKEN_NOT_FOUND" },
      { status: 401 },
    );
  }

  if (isTokenExpired(session?.access_token)) {
    session = await refreshAccessToken(session);

    if (!session) {
      await clearSession();
      return NextResponse.json({ error: "SESSION_EXPIRED" }, { status: 401 });
    }
  }

  const backendUrl = `${env.server.LEAG_API_URL}/${path.join("/")}${search}`;

  const res = await fetch(backendUrl, {
    method: req.method,
    headers: {
      Authorization: `Bearer ${session?.access_token}`,
      "Content-Type": req.headers.get("content-type") ?? "application/json",
    },
    body: !["GET", "HEAD", "DELETE"].includes(req.method)
      ? await req.text()
      : undefined,
  });

  const body = await res.text();

  return new NextResponse(body, { status: res.status, headers: res.headers });
}
