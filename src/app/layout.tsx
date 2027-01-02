import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";

import { QueryProvider } from "@/providers/query-provider";
import { SITE } from "@/lib/site";

import "./globals.css";

const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: SITE.title };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  authors: [{ name: SITE.name }],
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [OG_IMAGE] },
};

export const viewport: Viewport = { themeColor: "#221d36", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
