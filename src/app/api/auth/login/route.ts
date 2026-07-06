import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import ENDPOINTS from "@/config/endpoints";
import { env } from "@/lib/runtimeEnv";
import { generateCodeChallenge, generateCodeVerifier } from "@/lib/utils";

export async function GET() {
  const verifier = generateCodeVerifier();
  const challenge = generateCodeChallenge(verifier);

  (await cookies()).set("pkce_verifier", verifier, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });

  const params = new URLSearchParams({
    client_id: env.server.KEYCLOAK_CLIENT_ID,
    response_type: "code",
    redirect_uri: env.server.KEYCLOAK_REDIRECT_URI,
    scope: "openid profile email leag_api.read_write",
    code_challenge: challenge,
    code_challenge_method: "S256",
  });

  const loginUrl = `${ENDPOINTS.keycloakAuth}?${params}`;

  return NextResponse.redirect(loginUrl);
}
