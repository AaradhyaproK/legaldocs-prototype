import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "mudrank.in - Automated e-Stamping & Multi-Party Aadhaar eSign Platform",
  description: "Modern full-stack legal tech platform for digital agreements, State Government e-stamping (SHCIL), multi-party UIDAI Aadhaar eSign, webhook delivery, and audit certificates by SNAB Innovations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F7F9] text-slate-900">{children}</body>
    </html>
  );
}
