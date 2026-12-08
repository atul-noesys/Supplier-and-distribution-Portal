import type { NextRequest } from "next/server";
import { INFOVEAVE_BASE_URL } from "@/lib/infoveave";

export const runtime = "edge";

/** Same IgnisPlan get-data endpoint, fixed form 67 for PO items. */
export default async function handler(request: NextRequest) {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({
        message: "Method not allowed",
        details: "Please use POST",
      }),
      {
        headers: { "content-type": "application/json" },
        status: 405,
      },
    );
  }

  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ message: "Authorization header is required" }),
        {
          headers: { "content-type": "application/json" },
          status: 401,
        },
      );
    }

    const payload = {
      table: "purchase_order_items",
      NGaugeId: 67,
      skip: 0,
      take: 200,
    };

    const response = await fetch(
      `${INFOVEAVE_BASE_URL}/api/v10/ngauge/forms/67/get-data`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(payload),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("GetPOItems upstream error:", response.status, data);
      return new Response(
        JSON.stringify({
          message: "Failed to fetch data",
          details: data,
        }),
        {
          headers: { "content-type": "application/json" },
          status: response.status || 502,
        },
      );
    }

    return new Response(
      JSON.stringify({
        message: "Fetched Data Successfully",
        data: data?.data ?? data,
        TotalRowCount: data?.TotalRowCount,
      }),
      {
        headers: { "content-type": "application/json" },
        status: 200,
      },
    );
  } catch (error) {
    console.error("GetPOItems proxy error:", error);
    return new Response(
      JSON.stringify({
        message: "Failed to fetch data",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        headers: { "content-type": "application/json" },
        status: 500,
      },
    );
  }
}
