import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import { ThemeScript } from "@/components/ThemeScript";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { SkipLink } from "@/components/SkipLink";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { TransitionBoundary } from "@/components/TransitionBoundary";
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
  metadataBase: new URL(siteUrl),
  title: "Khaled Bahaaeldin — Software Engineer",
  description:
    "Software engineer building production AI systems and privacy-first open source.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Preloader />
        <SkipLink />
        <Header />
        <SmoothScroll>{children}</SmoothScroll>
        <TransitionBoundary />
        <Cursor />
      </body>
    </html>
  );
}
