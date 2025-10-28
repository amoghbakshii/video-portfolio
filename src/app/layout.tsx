import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

// Load Inter Google font with latin subset and CSS variable
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

/**
 * Application Metadata
 * ------------------------------------------------
 * Defines page <title> and description for SEO and UI
 * ------------------------------------------------
 */
export const metadata: Metadata = {
  title: "Aryan Kapoor | Freelance Video Editor",
  description: "Crafting motion that speaks louder than words.",
};

/**
 * RootLayout Component
 * ------------------------------------------------
 * Wraps the entire application with html and body tags,
 * applies global font, dark mode class, and CSS variables.
 * Also suppresses hydration mismatch warnings.
 *
 * Props:
 * - children: React.ReactNode - Nested app/page content to render
 * ------------------------------------------------
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning={true} // Suppress hydration mismatch warnings
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
