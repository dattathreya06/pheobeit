import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { BackToTop } from "@/components/back-to-top";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Phoebe IT - Enterprise IT Solutions",
  description:
    "Phoebe IT delivers comprehensive IT services, infrastructure solutions, cybersecurity, and storage management for businesses across the UAE.",
  generator: "v0.app",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
