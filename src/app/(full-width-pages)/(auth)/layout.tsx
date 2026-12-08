
import { ThemeProvider } from "@/context/ThemeContext";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-1 bg-[#f3f5f8] dark:bg-gray-950">
      <ThemeProvider>
        <div className="relative flex w-full h-screen flex-col justify-center bg-[#f3f5f8] dark:bg-gray-950">
          {children}
        </div>
      </ThemeProvider>
    </div>
  );
}
