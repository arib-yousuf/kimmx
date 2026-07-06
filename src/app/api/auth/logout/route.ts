import { NextResponse } from "next/server";
import ENDPOINTS from "@/config/endpoints";
import { env } from "@/lib/runtimeEnv";
import { clearSession, getSession } from "@/lib/session";

export async function POST() {
  const session = await getSession();

  if (session?.refresh_token) {
    await fetch(ENDPOINTS.keycloakLogout, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.server.KEYCLOAK_CLIENT_ID,
        client_secret: env.server.KEYCLOAK_CLIENT_SECRET,
        refresh_token: session.refresh_token,
      }),
    }).catch(() => {});
  }

  await clearSession();

  const logoutUrl =
    `${ENDPOINTS.keycloakLogout}` +
    `?client_id=${env.server.KEYCLOAK_CLIENT_ID}` +
    `&post_logout_redirect_uri=${encodeURIComponent(env.server.BASE_URL)}`;

  return NextResponse.json({ logoutUrl });
}
