import { cookies } from "next/headers";

export type Session = {
  access_token: string;
  refresh_token: string;
};

export async function getSession(): Promise<Session | null> {
  const value = (await cookies()).get("session")?.value;

  if (!value) {
    return null;
  }

  return JSON.parse(value);
}

export async function setSession(session: Session) {
  (await cookies()).set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  });
}

export async function clearSession() {
  (await cookies()).delete("session");
}
