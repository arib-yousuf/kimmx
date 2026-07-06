import { NextIntlClientProvider } from "next-intl";
import "../globals.css";
import jwt from "jsonwebtoken";
import type { ReactNode } from "react";

import type Token from "@/data/common/interfaces/token";
import { env } from "@/lib/runtimeEnv";
import { getSession } from "@/lib/session";
import Providers from "@/providers";

type Props = {
  children: ReactNode;
};

export default async function RootLayout({ children }: Props) {
  const session = await getSession();

  let user = { roles: [] as string[] };

  if (session?.access_token) {
    const decoded = jwt.decode(session.access_token) as Token;
    const roles = decoded?.resource_access?.["leag-web"]?.roles ?? [];

    if (roles) {
      user = {
        roles,
      };
    }
  }

  return (
    <html lang="en">
      <body className="h-full overflow-hidden">
        <Providers env={env.public} user={user}>
          <NextIntlClientProvider>
            {children}
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
