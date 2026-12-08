import type { NextRequest } from "next/server";
import { INFOVEAVE_BASE_URL } from "@/lib/infoveave";
import pkg from "../../../package.json";

export const runtime = "edge";

/**
 * Infoveave endpoint:
 * GET /api/v10/insights/infoboards
 */
export default async function handler(request: NextRequest) {
  if (request.method !== "GET") {
    return new Response(
      JSON.stringify({
        message: "Method not allowed",
        details: "Please use GET method for fetching infoboards",
      }),
      {
        headers: { "content-type": "application/json" },
        status: 405,
      },
    );
  }

  try {
    const authHeader = request.headers.get("Authorization");

    const response = await fetch(
      `${INFOVEAVE_BASE_URL}/api/v10/insights/infoboards`,
      {
        method: "GET",
        headers: {
          ...(authHeader && { Authorization: authHeader }),
          "x-web-app": "Infoveave",
          "x-web-app-version": pkg.version,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      headers: { "content-type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Proxy error:", error);
    return new Response(
      JSON.stringify({ message: "Failed to fetch infoboards" }),
      {
        headers: { "content-type": "application/json" },
        status: 401,
      },
    );
  }
}
