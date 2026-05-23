import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pranav Borse | Full Stack Developer",
  description:
    "Full Stack Developer specializing in React, Next.js, TypeScript, and Supabase. Building production-grade web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
      style={{ background: "#0d0d0d" }}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
