import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import { INFOVEAVE_BASE_URL } from "@/lib/infoveave";

/**
 * Proxies IgnisPlan-style:
 * POST {INFOVEAVE_BASE_URL}/api/v10/ngauge/forms/{formId}/get-data
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
      details: "Please use POST",
    });
  }

  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header is required" });
    }

    const body = req.body ?? {};
    const {
      table,
      NGaugeId,
      skip = 0,
      take = 200,
      filters,
      sort,
    } = body;

    if (!NGaugeId) {
      return res.status(400).json({ message: "NGaugeId is required" });
    }

    // Match IgnisPlan ngauge-store getData / getPaginatedData payload
    const payload = {
      table,
      NGaugeId,
      skip,
      take,
      ...(filters !== undefined ? { filters } : {}),
      ...(sort !== undefined ? { sort } : {}),
    };

    const { data } = await axios.post(
      `${INFOVEAVE_BASE_URL}/api/v10/ngauge/forms/${NGaugeId}/get-data`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
      },
    );

    return res.status(200).json({
      message: "Fetched Data Successfully",
      data: data?.data ?? data,
      TotalRowCount: data?.TotalRowCount,
    });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("GetData upstream error:", error.response?.status, error.response?.data);
      return res.status(error.response?.status || 502).json({
        message: "Failed to fetch data",
        details: error.response?.data ?? error.message,
      });
    }

    console.error("GetData proxy error:", error);
    return res.status(500).json({
      message: "Failed to fetch data",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
