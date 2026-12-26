import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StudioSpace | Creative Production & Studio Booking Marketplace",
    template: "%s | StudioSpace",
  },
  description:
    "Discover and book hourly photography lofts, sound stages, podcast rooms, and music suites with conflict-checked scheduling.",
  keywords: [
    "studio booking",
    "photo studio rental",
    "sound stage",
    "podcast room",
    "music suite",
    "creative marketplace",
  ],
  openGraph: {
    title: "StudioSpace | Creative Production & Studio Booking Marketplace",
    description:
      "Discover and book hourly photography lofts, sound stages, podcast rooms, and music suites.",
    type: "website",
    siteName: "StudioSpace",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Providers>
          <Suspense fallback={<header className="h-16 border-b" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
