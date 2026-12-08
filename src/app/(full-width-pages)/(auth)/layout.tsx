import { ThemeProvider } from "@/context/ThemeContext";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-1 min-h-screen bg-[#f5f7fb] dark:bg-gray-950">
      <ThemeProvider>
        <div className="relative min-h-screen w-full">{children}</div>
      </ThemeProvider>
    </div>
  );
}
