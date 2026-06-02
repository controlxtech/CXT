import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import AnimatedFooter from "@/components/AnimatedFooter";
import { corpline, poppins } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://controlxtech.com"),
  title: "Control X Tech",
  description: "Premium digital agency: orbit-driven branding, dimensional services, and engineered motion.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${corpline.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://pub-84052cf4219a416594275a7673b2d234.r2.dev" />
        <link rel="dns-prefetch" href="https://pub-84052cf4219a416594275a7673b2d234.r2.dev" />
      </head>
      <body>
        <SiteNav />
        {children}
        <AnimatedFooter />
        <Script id="ri" strategy="afterInteractive">{`
          var l=document.createElement('link');
          l.rel='stylesheet';
          l.href='https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.min.css';
          document.head.appendChild(l);
        `}</Script>
      </body>
    </html>
  );
}
