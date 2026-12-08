import axios, { type AxiosRequestConfig } from "axios";
import { INFOVEAVE_BASE_URL, INFOVEAVE_TENANT } from "./config";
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

/** Match IgnisPlan / DocMS form-urlencoded transform for /connect/token. */
function urlEncodedParams<T>(config: AxiosRequestConfig<T>): AxiosRequestConfig<T> {
  const newConfig = Object.assign({}, config);
  newConfig.transformRequest = [
    function (data: Record<string, string | number>) {
      const str: string[] = [];
      for (const p in data) {
        if (data[p]) {
          str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
        }
      }
      return str.join("&");
    },
  ];
  return newConfig;
}

/**
 * POST /connect/token with the Infoveave.Web password grant payload.
 * Server-side only (BFF) — same axios + urlencoded pattern as DocMS / IgnisPlan.
 */
export async function loginToken(
  credentials: LoginCredentials,
): Promise<TokenResponse> {
  const { username, password, otp } = credentials;

  try {
    const { data } = await axios.post<TokenResponse>(
      `${INFOVEAVE_BASE_URL}/connect/token`,
      {
        grant_type: "password",
        username,
        password,
        scope: "openid email profile roles",
        acr_values: otp
          ? `tenant:${INFOVEAVE_TENANT} otp:${otp}`
          : `tenant:${INFOVEAVE_TENANT}`,
        client_id: "Infoveave.Web",
      },
      urlEncodedParams({
        responseType: "json",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "x-web-app": "Infoveave",
          "x-web-app-version": pkg.version,
        },
      }),
    );

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const payload = error.response?.data as
        | { error?: string; error_description?: string }
        | string
        | undefined;
      const oauth =
        payload && typeof payload === "object" ? payload : null;
      const message =
        oauth?.error_description ||
        oauth?.error ||
        (typeof payload === "string" && payload.trim() ? payload : null) ||
        error.message ||
        `Failed to login (${error.response?.status ?? 400})`;

      throw new InfoveaveHttpError(
        message,
        error.response?.status || 400,
        payload,
      );
    }

    throw error;
  }
}
