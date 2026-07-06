"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, type ReactNode, useContext, useState } from "react";

type EnvType = Record<string, string>;

type User = {
  roles: string[];
};

const EnvContext = createContext<EnvType>({});
const UserContext = createContext<User>({ roles: [] });

export function useEnv() {
  return useContext(EnvContext);
}

export function useUser() {
  return useContext(UserContext);
}

export default function Providers({
  children,
  env,
  user,
}: {
  children: ReactNode;
  env: EnvType;
  user: User;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <EnvContext.Provider value={env}>
      <UserContext.Provider value={user}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </UserContext.Provider>
    </EnvContext.Provider>
  );
}
