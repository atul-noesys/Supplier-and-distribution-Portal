import type { NextApiRequest, NextApiResponse } from "next";
import { InfoveaveHttpError, loginToken } from "@/lib/infoveave";

type SignInBody = {
  username: string;
  password: string;
  rememberMe?: boolean;
  otp?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
      details: "Please use POST for sign-in",
    });
  }

  try {
    const bodyContent = (req.body ?? {}) as SignInBody;
    const { username, password, otp } = bodyContent;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    const token = await loginToken({ username, password, otp });

    // Preserve nested shape LoginForm expects: result.data.data.access_token
    return res.status(200).json({
      message: "Signup successful",
      data: { data: token },
    });
  } catch (error) {
    const ivError =
      error instanceof InfoveaveHttpError
        ? error
        : error &&
            typeof error === "object" &&
            (error as { name?: string }).name === "InfoveaveHttpError"
          ? (error as InfoveaveHttpError)
          : null;

    if (ivError) {
      console.error(ivError.details ?? ivError.message);
      return res.status(ivError.status || 400).json({
        message: ivError.message,
        details: ivError.details,
      });
    }

    console.error("Unexpected error:", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return res.status(400).json({ message });
  }
}
