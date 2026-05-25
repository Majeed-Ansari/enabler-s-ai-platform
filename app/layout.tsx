import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enabler-S | Global AI Business Execution Ecosystem",

  description:
    "AI-powered global business execution ecosystem enabling enterprises, governments and institutions to scale across jurisdictions with compliance, finance, governance and AI systems.",

  keywords: [
    "Global Business Setup UAE",
    "AI Compliance Platform",
    "UAE Company Formation",
    "Global Expansion",
    "International Business Setup",
    "AI Business Ecosystem",
    "Corporate Services UAE",
    "Business Execution Platform",
    "Enterprise AI Platform",
  ],

  openGraph: {
    title: "Enabler-S",
    description:
      "Global AI-powered business execution ecosystem.",
    url: "https://www.enabler-s.com",
    siteName: "Enabler-S",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}