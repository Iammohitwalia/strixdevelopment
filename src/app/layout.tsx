import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/700.css";
import { siteUrl } from "@/content/site";
import "./globals.css";

const title = "Strix Development | Web design and development agency";
const description = "Strix designs and builds websites, online stores and web apps, then keeps them fast and running.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Strix Development" },
  description,
  openGraph: { type: "website", siteName: "Strix Development", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
