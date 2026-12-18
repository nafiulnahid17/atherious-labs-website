import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./editorial.css";
import "./entrance.css";
import CinematicEntrance, { EntranceBoot } from "./components/CinematicEntrance";

export const viewport: Viewport = {
  themeColor: "#071022",
  width: "device-width",
  initialScale: 1,
};

import { metadataFor } from "./seo";

export const metadata: Metadata = {
  ...metadataFor(""),
  metadataBase: new URL("https://atheriouslabs.com"),
  icons: {
    icon: [
      {url:"/favicon.ico",sizes:"16x16 32x32 48x48 64x64"},
      {url:"/favicon-96.png",sizes:"96x96",type:"image/png"},
      {url:"/favicon.svg",sizes:"any",type:"image/svg+xml"}
    ],
    apple:{url:"/favicon-180.png",sizes:"180x180"}
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <EntranceBoot />
        <link rel="preload" href="/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <CinematicEntrance />
        {children}
      </body>
    </html>
  );
}
