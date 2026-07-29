import { INFOVEAVE_BASE_URL } from "./config";
import pkg from "../../../package.json";

export type InfoveaveRequestInit = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
  /** Bearer access token — omitted for /connect/token */
  accessToken?: string;
};

/**
 * Shared Infoveave HTTP client for Next.js API routes (BFF).
 *
 * CORS: Browser → Next `/api/*` → Infoveave is same-origin for the browser.
 * No Infoveave CORS HMAC is required on this path. Use this helper for every
 * outbound Infoveave call so headers stay consistent across endpoints.
 */
export async function infoveaveFetch(
  path: string,
  init: InfoveaveRequestInit = {},
): Promise<Response> {
  const { accessToken, headers: extraHeaders, ...rest } = init;
  const url = path.startsWith("http") ? path : `${INFOVEAVE_BASE_URL}${path}`;

  const headers: Record<string, string> = {
    "x-web-app": "Infoveave",
    "x-web-app-version": pkg.version,
    ...extraHeaders,
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return fetch(url, {
    ...rest,
    headers,
  });
}

export class InfoveaveHttpError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
    this.name = "InfoveaveHttpError";
  }
}
