"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { usePageTransition } from "@/context/PageTransitionContext";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { useStore } from "@/store/store-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LogInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { nguageStore } = useStore();
  const { startTransition, endTransition } = usePageTransition();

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

      // Extract token from OAuth response structure: result.data.data.access_token
      const accessToken = result.data?.data?.access_token;

      if (!accessToken) {
        console.error("Response structure:", result);
        throw new Error("No access token received from login");
      }

      // Store token (expiry is encoded in JWT)
      localStorage.setItem("access_token", accessToken);

      const user = await nguageStore.GetCurrentUser();

      // Fetch supplier registration data and find matching supplier by name
      // if (user) {
      //   try {
      //     const supplierData = await nguageStore.GetPaginationData({
      //       table: "supplier_registration",
      //       skip: 0,
      //       take: 200,
      //       NGaugeId: "64",
      //     });

      //     // Handle both cases: direct array or object with data property
      //     const supplierArray = Array.isArray(supplierData) 
      //       ? supplierData 
      //       : supplierData?.data;

      //     if (supplierArray && Array.isArray(supplierArray)) {
      //       const matchingSupplier = supplierArray.find(
      //         (supplier) =>
      //           (supplier.first_name as string)?.toLowerCase() === user.userName.toLowerCase()
      //       );

      //       if (matchingSupplier?.logo) {
      //         try {
      //           // Parse logo array and extract the first URL
      //           let logoUrl: string | null = null;
      //           const logoData = matchingSupplier.logo as string;
                
      //           try {
      //             const parsed = JSON.parse(logoData);
      //             logoUrl = Array.isArray(parsed) ? parsed[0] : parsed;
      //           } catch {
      //             logoUrl = logoData;
      //           }

      //           if (logoUrl) {
      //             // Fetch the logo using the PDF API
      //             const apiUrl = `/api/GetPdfUrl?attachment=${encodeURIComponent(logoUrl)}`;

      //             const logoResponse = await fetch(apiUrl, {
      //               headers: {
      //                 Authorization: `Bearer ${accessToken}`,
      //               },
      //             });

      //             if (logoResponse.ok) {
      //               const logoBlob = await logoResponse.blob();
      //               const reader = new FileReader();
      //               reader.onloadend = () => {
      //                 const base64String = reader.result as string;
      //                 localStorage.setItem("logoUrl", base64String);
      //               };
      //               reader.readAsDataURL(logoBlob);
      //             } else {
      //               console.error("Failed to fetch logo:", logoResponse.status);
      //             }
      //           }
      //         } catch (logoErr) {
      //           console.error("Error fetching logo:", logoErr);
      //         }
      //       }
      //     } else {
      //       console.log("Supplier data is null or not an array", supplierArray);
      //     }
      //   } catch (err) {
      //     console.error("Error fetching supplier data:", err);
      //   }
      // }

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
    <div className="flex flex-col flex-1 w-full items-center justify-center px-5 py-8">
      {/* <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          Back to dashboard
        </Link>
      </div> */}
      <div className="w-full max-w-[400px] rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div>
          <div className="mb-5">
            <h1 className="mb-1 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
              Login
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                {error && (
                  <div className="p-3 bg-error-500/10 border border-error-500 rounded-lg">
                    <p className="text-sm text-error-500">{error}</p>
                  </div>
                )}
                <div>
                  <Label>
                    Username <span className="text-error-500">*</span>{" "}
                  </Label>
                  <Input
                    placeholder="Enter your username"
                    type="text"
                    name="username"
                    defaultValue={data.username}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label>
                    Password <span className="text-error-500">*</span>{" "}
                  </Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      name="password"
                      defaultValue={data.password}
                      onChange={handleChange}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                      )}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={data.remember}
                      onChange={(checked) =>
                        setData({ ...data, remember: checked })
                      }
                    />
                    <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                      Keep me logged in
                    </span>
                  </div>
                  {/* <Link
                    href="/reset-password"
                    className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                  >
                    Forgot password?
                  </Link> */}
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center w-full h-9 px-3 text-sm font-medium text-white transition rounded-md bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-t-transparent mr-2" />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Don&apos;t have an account? {""}
                <Link
                  href="/register"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
