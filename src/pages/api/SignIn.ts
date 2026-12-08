import type { NextRequest } from "next/server";
import { InfoveaveHttpError, loginToken } from "@/lib/infoveave";

export const runtime = "edge";

type SignInBody = {
  username: string;
  password: string;
  rememberMe?: boolean;
  otp?: string;
};

export default async function handler(request: NextRequest) {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({
        message: "Method not allowed",
        details: "Please use POST for sign-in",
      }),
      {
        headers: { "content-type": "application/json" },
        status: 405,
      },
    );
  }

  try {
    const bodyContent = (await request.json()) as SignInBody;
    const { username, password, otp } = bodyContent;

    if (!username || !password) {
      return new Response(
        JSON.stringify({
          message: "Username and password are required",
        }),
        {
          headers: { "content-type": "application/json" },
          status: 400,
        },
      );
    }

    const token = await loginToken({ username, password, otp });

    // Preserve nested shape LoginForm expects: result.data.data.access_token
    return new Response(
      JSON.stringify({
        message: "Signup successful",
        data: { data: token },
      }),
      {
        headers: { "content-type": "application/json" },
        status: 200,
      },
    );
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
      return new Response(
        JSON.stringify({
          message: ivError.message,
          details: ivError.details,
        }),
        {
          headers: { "content-type": "application/json" },
          status: ivError.status || 400,
        },
      );
    }

    console.error("Unexpected error:", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return new Response(JSON.stringify({ message }), {
      headers: { "content-type": "application/json" },
      status: 400,
    });
  }
}
