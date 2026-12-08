"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { usePageTransition } from "@/context/PageTransitionContext";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { useStore } from "@/store/store-context";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LogInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { nguageStore } = useStore();
  const { startTransition } = usePageTransition();

  const [data, setData] = useState({
    username: "somesh",
    password: "Nakk2MSeh!mV",
    remember: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/SignIn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Login response:", result, "Status:", response.status);

      if (!response.ok) {
        const details = result.details;
        const detailMsg =
          typeof details === "string"
            ? details
            : details?.error_description || details?.error;
        const errorMsg = result.message || detailMsg || "Login failed";
        throw new Error(errorMsg);
      }

      const accessToken = result.data?.data?.access_token;

      if (!accessToken) {
        console.error("Response structure:", result);
        throw new Error("No access token received from login");
      }

      localStorage.setItem("access_token", accessToken);

      const user = await nguageStore.GetCurrentUser();

      startTransition();

      if (user?.roleId === 8) {
        localStorage.clear();
        router.push(`https://allen-toys.netlify.app/#token=${result.data.data.access_token}`);
      } else {
        router.push("/");
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Login failed";
      setError(errorMessage);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .login-shell {
          position: relative;
          display: flex !important;
          min-height: 100vh;
          width: 100%;
          align-items: center !important;
          justify-content: center !important;
          overflow: hidden;
          padding: 1.5rem;
          background:
            radial-gradient(circle at 15% 20%, rgba(37, 99, 235, 0.14), transparent 32%),
            radial-gradient(circle at 85% 80%, rgba(29, 78, 216, 0.1), transparent 28%),
            linear-gradient(180deg, #f5f7fb 0%, #e8eef8 100%) !important;
        }
        .login-orb {
          position: absolute;
          border-radius: 9999px;
          pointer-events: none;
          filter: blur(12px);
        }
        .login-orb-a {
          top: -5rem;
          left: -4rem;
          width: 18rem;
          height: 18rem;
          background: rgba(59, 130, 246, 0.18);
        }
        .login-orb-b {
          right: -4rem;
          bottom: -6rem;
          width: 20rem;
          height: 20rem;
          background: rgba(30, 64, 175, 0.14);
        }
        .login-center {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 26rem;
        }
        .login-card {
          border: 1px solid rgba(226, 232, 240, 0.95);
          border-radius: 1.25rem;
          background: rgba(255, 255, 255, 0.95);
          padding: 1.75rem;
          box-shadow:
            0 18px 40px -24px rgba(15, 23, 42, 0.35),
            0 1px 2px rgba(15, 23, 42, 0.04);
          backdrop-filter: blur(10px);
        }
        .login-field {
          height: 2.75rem !important;
          border-radius: 0.75rem !important;
          border-color: #e5e7eb !important;
          background: #fff !important;
          padding-left: 0.9rem !important;
          padding-right: 0.9rem !important;
          box-shadow: none !important;
        }
        .login-field:focus {
          border-color: #1d4ed8 !important;
          box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.12) !important;
        }
        .login-field-password {
          padding-right: 2.75rem !important;
        }
      `}} />

      <div className="login-shell">
        <div className="login-orb login-orb-a" />
        <div className="login-orb login-orb-b" />

        <div className="login-center">
          <div className="login-card">
            <div className="mb-6 text-center">
              <div className="mb-4 flex justify-center">
                <Image
                  src="https://cdn.infoveave.com/infoveave_lightbg.svg"
                  alt="Infoveave"
                  width={150}
                  height={36}
                  priority
                />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                Sign in
              </h1>
              <p className="mt-1.5 text-sm text-gray-500">
                Enter your portal credentials to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-error-200 bg-error-50 px-3.5 py-2.5">
                  <p className="text-sm text-error-600">{error}</p>
                </div>
              )}

              <div>
                <Label className="mb-1.5 text-sm font-medium text-gray-700">
                  Username
                </Label>
                <Input
                  placeholder="Enter your username"
                  type="text"
                  name="username"
                  defaultValue={data.username}
                  onChange={handleChange}
                  className="login-field"
                />
              </div>

              <div>
                <Label className="mb-1.5 text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    name="password"
                    defaultValue={data.password}
                    onChange={handleChange}
                    className="login-field login-field-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-current" />
                    ) : (
                      <EyeCloseIcon className="fill-current" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-0.5">
                <Checkbox
                  checked={data.remember}
                  onChange={(checked) => setData({ ...data, remember: checked })}
                />
                <span className="text-sm text-gray-600">Keep me logged in</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-1 flex h-11 w-full items-center justify-center rounded-xl bg-blue-800 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-t-transparent" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-blue-800 hover:text-blue-900"
              >
                Register
              </Link>
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-gray-400">
            Supplier and Distribution Portal
          </p>
        </div>
      </div>
    </>
  );
}
