import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import ENDPOINTS from "@/config/endpoints";
import { env } from "@/lib/runtimeEnv";
import { setSession } from "@/lib/session";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  const verifier = (await cookies()).get("pkce_verifier")?.value;

  if (!code || !verifier) {
    return NextResponse.redirect(env.server.BASE_URL);
  }

  const res = await fetch(ENDPOINTS.keycloakToken, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: env.server.KEYCLOAK_CLIENT_ID,
      client_secret: env.server.KEYCLOAK_CLIENT_SECRET,
      redirect_uri: env.server.KEYCLOAK_REDIRECT_URI,
      code: code,
      code_verifier: verifier,
    }),
  });

  const tokens = await res.json();

  await setSession({
    access_token: tokens.access_token,
    refresh_token: tokens.refresh_token,
  });

  (await cookies()).delete("pkce_verifier");

  return NextResponse.redirect(env.server.BASE_URL);
}
