import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { loadSiteConfig } from "@/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azegon SMP",
  description: "Official website for Azegon SMP Minecraft server.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await loadSiteConfig();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col"
        style={
          {
            "--brand-primary": config.colors.primary,
            "--brand-secondary": config.colors.secondary,
            "--brand-accent": config.colors.accent,
            "--brand-bg-tint": config.colors.backgroundTint,
          } as CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
