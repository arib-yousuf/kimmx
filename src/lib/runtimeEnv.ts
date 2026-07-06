import "server-only";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

const VAULT_ENV_PATH =
  process.env.VAULT_ENV_PATH || "vault/secret/appsettings.json";

const DOTENV_PATH = path.resolve(process.cwd(), ".env");

function loadDotEnv(): Record<string, string> {
  if (!fs.existsSync(DOTENV_PATH)) {
    return {};
  }

  const result = dotenv.config({ path: DOTENV_PATH });

  if (result.error) {
    console.warn(
      "[env] Failed to load .env, falling back to Vault JSON",
      result.error,
    );
    return {};
  }

  console.log("[env] Loaded .env");
  return process.env as Record<string, string>;
}

function loadVaultEnv(): Record<string, string> {
  if (!fs.existsSync(VAULT_ENV_PATH)) {
    console.warn(`[env] Vault file not found at ${VAULT_ENV_PATH}`);
    return {};
  }

  try {
    const raw = fs.readFileSync(VAULT_ENV_PATH, "utf-8");
    const parsed = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object") {
      console.warn("[env] Vault file parsed but is not an object");
      return {};
    }

    console.log("[env] Loaded Vault env file");
    return parsed as Record<string, string>;
  } catch (e) {
    console.error("[env] Failed to parse Vault env file", e);
    throw e;
  }
}

const dotEnvSource = loadDotEnv();

const expectedPublicKeys: string[] = ["TABLE_PAGE_SIZE"];

const expectedServerKeys = [
  "BASE_URL",
  "LEAG_API_URL",
  "KEYCLOAK_URL",
  "KEYCLOAK_REALM",
  "KEYCLOAK_CLIENT_ID",
  "KEYCLOAK_REDIRECT_URI",
  "KEYCLOAK_CLIENT_SECRET",
];

const HAS_DOT_ENV_FILE = fs.existsSync(DOTENV_PATH);

const runtimeSource: Record<string, string | undefined> = HAS_DOT_ENV_FILE
  ? dotEnvSource
  : loadVaultEnv();

type LoadEnvOptions = {
  source: Record<string, string | undefined>;
  public: string[];
  server: string[];
};

type LoadedEnv = {
  public: Record<string, string>;
  server: Record<string, string>;
};

function loadEnv(options: LoadEnvOptions): LoadedEnv {
  const { source, public: publicKeys, server: serverKeys } = options;

  const publicEnv: Record<string, string> = {};
  const serverEnv: Record<string, string> = {};

  for (const key of publicKeys) {
    const value = source[key];
    publicEnv[key] = String(value);
  }

  for (const key of serverKeys) {
    const value = source[key];
    serverEnv[key] = String(value);
  }

  return { public: publicEnv, server: serverEnv };
}

export const env = loadEnv({
  source: runtimeSource,
  public: expectedPublicKeys,
  server: expectedServerKeys,
});
