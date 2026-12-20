import type { Metadata, Viewport } from "next";
import { Barlow, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const body = Barlow({ variable: "--font-body", subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600", "700"] });
const serif = Playfair_Display({ variable: "--font-serif", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: `${siteConfig.businessName}: houses for rent in ${siteConfig.location.city}`, template: `%s | ${siteConfig.businessName}` },
  description: `${siteConfig.tagline} Near ${siteConfig.location.nearLandmark}, ${siteConfig.location.city}.`,
};

export const viewport: Viewport = { themeColor: "#12110F" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
