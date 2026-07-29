import { INFOVEAVE_TENANT } from "./config";
import { toFormBody } from "./formBody";
import { InfoveaveHttpError, infoveaveFetch } from "./http";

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
 * POST /connect/token with the new Infoveave.Web password grant payload.
 * Server-side only (BFF) — browser never hits Infoveave for login CORS.
 */
export async function loginToken(
  credentials: LoginCredentials,
): Promise<TokenResponse> {
  const { username, password, otp } = credentials;

  const acrParts = [`tenant:${INFOVEAVE_TENANT}`];
  if (otp) {
    acrParts.push(`otp:${otp}`);
  }

  const body = toFormBody({
    grant_type: "password",
    username,
    password,
    scope: "openid email profile roles",
    acr_values: acrParts.join(" "),
    client_id: "Infoveave.Web",
  });

  const response = await infoveaveFetch("/connect/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  const raw = await response.text();
  let payload: unknown = null;
  if (raw) {
    try {
      payload = JSON.parse(raw);
    } catch {
      payload = { raw };
    }
  }

  if (!response.ok) {
    const oauth = payload as {
      error?: string;
      error_description?: string;
    } | null;
    const message =
      oauth?.error_description ||
      oauth?.error ||
      `Failed to login (${response.status})`;

    throw new InfoveaveHttpError(message, response.status, payload);
  }

  return payload as TokenResponse;
}
