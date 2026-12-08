import { INFOVEAVE_BASE_URL, INFOVEAVE_TENANT } from "./config";
import { toFormBody } from "./formBody";
import { InfoveaveHttpError } from "./http";
import pkg from "../../../package.json";

export type LoginCredentials = {
  username: string;
  password: string;
  /** Optional OTP — appended as `otp:{otp}` in acr_values when provided */
  otp?: string;
};

export type TokenResponse = {
  access_token: string;
  expires_in?: number;
  token_type?: string;
  refresh_token?: string;
  scope?: string;
};

/**
 * POST /connect/token with the Infoveave.Web password grant payload.
 * Server-side only (BFF) — fetch + form-urlencoded for Edge Runtime.
 */
export async function loginToken(
  credentials: LoginCredentials,
): Promise<TokenResponse> {
  const { username, password, otp } = credentials;

  const response = await fetch(`${INFOVEAVE_BASE_URL}/connect/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "x-web-app": "Infoveave",
      "x-web-app-version": pkg.version,
    },
    body: toFormBody({
      grant_type: "password",
      username,
      password,
      scope: "openid email profile roles",
      acr_values: otp
        ? `tenant:${INFOVEAVE_TENANT} otp:${otp}`
        : `tenant:${INFOVEAVE_TENANT}`,
      client_id: "Infoveave.Web",
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | TokenResponse
    | { error?: string; error_description?: string }
    | string
    | null;

  if (!response.ok) {
    const oauth =
      payload && typeof payload === "object" ? payload : null;
    const message =
      (oauth && "error_description" in oauth && oauth.error_description) ||
      (oauth && "error" in oauth && oauth.error) ||
      (typeof payload === "string" && payload.trim() ? payload : null) ||
      `Failed to login (${response.status || 400})`;

    throw new InfoveaveHttpError(
      String(message),
      response.status || 400,
      payload,
    );
  }

  return payload as TokenResponse;
}
