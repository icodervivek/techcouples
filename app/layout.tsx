import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JSX } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TechCouples | Digital Solutions for Empowering Businesses.",
    template: "%s | TechCouples",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  description:
    "TechCouples is a technology consulting and development company delivering scalable web, mobile, cloud, AI, and enterprise solutions for startups and enterprises.",
  keywords: [
    "TechCouples",
    "App Development",
    "Web Development",
    "Cloud Solutions",
    "AI & ML",
    "DevOps",
    "Enterprise Software",
    "Technology Consulting",
  ],
  authors: [{ name: "TechCouples" }],
  creator: "TechCouples",
  metadataBase: new URL("https://techcouples.com"), // update if needed
  openGraph: {
    title: "TechCouples | Driving Digital Transformation",
    description:
      "We build scalable, secure, and high-performance digital solutions that help businesses innovate and grow.",
    url: "https://techcouples.com",
    siteName: "TechCouples",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased scroll-smooth bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
