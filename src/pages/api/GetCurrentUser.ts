import type { NextRequest } from "next/server";
import { INFOVEAVE_BASE_URL } from "@/lib/infoveave";
import pkg from "../../../package.json";

export const runtime = "edge";

/**
 * New Infoveave endpoint (IgnisPlan):
 * GET /api/v10/administration/users/current-user
 */
export default async function handler(request: NextRequest) {
  if (request.method !== "GET") {
    return new Response(
      JSON.stringify({
        message: "Method not allowed",
        details: "Please use GET method for fetching current user",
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
      `${INFOVEAVE_BASE_URL}/api/v10/administration/users/current-user`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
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

    // Keep portal shape; new API may expose roleName and/or roleId.
    const roleId =
      typeof data.roleId === "number"
        ? data.roleId
        : typeof data.role?.id === "number"
          ? data.role.id
          : Number(data.roleId) || 0;

    return new Response(
      JSON.stringify({
        message: "User data fetched successfully",
        data: {
          firstName: data.firstName ?? "",
          email: data.email ?? "",
          lastName: data.lastName ?? "",
          userName: data.userName ?? "",
          roleId,
          roleName: data.roleName ?? data.role?.name ?? "",
        },
      }),
      {
        headers: { "content-type": "application/json" },
        status: 200,
      },
    );
  } catch (error) {
    console.error("Proxy error:", error);
    return new Response(
      JSON.stringify({ message: "Failed to fetch user data" }),
      {
        headers: { "content-type": "application/json" },
        status: 401,
      },
    );
  }
}
