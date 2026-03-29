import type { Metadata } from "next";
import {
  Bubblegum_Sans,
  Geist,
  Geist_Mono,
  Great_Vibes,
  Montserrat,
  Source_Code_Pro,
} from "next/font/google";

import "../index.css";
import Header from "@/components/header";
import Providers from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const brandFont = Great_Vibes({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["400"],
});

const navFont = Montserrat({
  variable: "--font-nav",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const heroFont = Bubblegum_Sans({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: ["400"],
});

const heroBodyFont = Source_Code_Pro({
  variable: "--font-hero-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "biograph",
  description: "biograph",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${brandFont.variable} ${navFont.variable} ${heroFont.variable} ${heroBodyFont.variable} antialiased`}
      >
        <Providers>
          <div className="flex min-h-svh flex-col">
            <Header />
            <div className="flex-1 pt-16">{children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
