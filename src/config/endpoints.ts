import { env } from "@/lib/runtimeEnv";

const ENDPOINTS = {
  users: "/users",
  keycloakAuth: `${env.server.KEYCLOAK_URL}/realms/${env.server.KEYCLOAK_REALM}/protocol/openid-connect/auth`,
  keycloakToken: `${env.server.KEYCLOAK_URL}/realms/${env.server.KEYCLOAK_REALM}/protocol/openid-connect/token`,
  keycloakLogout: `${env.server.KEYCLOAK_URL}/realms/${env.server.KEYCLOAK_REALM}/protocol/openid-connect/logout`,
};

export default ENDPOINTS;
