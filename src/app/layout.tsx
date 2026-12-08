import type { Metadata, Viewport } from "next";
import "./globals.css";
import { school, siteUrl } from "@/config/school";
import { brandCssVars } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${school.name} — ${school.tagline}`, template: `%s | ${school.name}` },
  description: `${school.name}, ${school.location.city}: a ${school.board} school offering education from ${school.grades}.`,
  applicationName: school.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: school.brand.primary,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCssVars() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
