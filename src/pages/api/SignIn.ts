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
    const bodyContent: SignInBody = await request.json();
    const { username, password, otp } = bodyContent;

    if (!username || !password) {
      return new Response(
        JSON.stringify({ message: "Username and password are required" }),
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
    if (error instanceof InfoveaveHttpError) {
      console.error(error.details);
      return new Response(
        JSON.stringify({
          message: error.message,
          details: error.details,
        }),
        {
          headers: { "content-type": "application/json" },
          status: error.status || 400,
        },
      );
    }

    console.error("Unexpected error:", error);
    return new Response(
      JSON.stringify({ message: "An unexpected error occurred" }),
      {
        headers: { "content-type": "application/json" },
        status: 400,
      },
    );
  }
}
