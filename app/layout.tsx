import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#030816",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://atheriouslabs.com"),
  alternates: { canonical: "/" },
  icons: { icon: "/assets/orbit-logo.png", apple: "/assets/orbit-logo.png" },
  title: "Atherious Labs — Engineering Intelligent Systems for the Future",
  description:
    "Atherious Labs is a Bangladesh-born AI and product research lab engineering SunShot AI, LexGlobal BD, Cherry AI, JerseyOS, ReVector AI, and VEXORA for a smarter, connected world.",
  keywords: [
    "Atherious Labs",
    "SunShot AI",
    "LexGlobal BD",
    "Cherry AI",
    "JerseyOS",
    "ReVector AI",
    "VEXORA",
    "Bangladesh AI Lab",
    "Nahid Alom",
    "AI Software Engineering",
  ],
  openGraph: {
    title: "Atherious Labs — Engineering Intelligent Systems for the Future",
    description:
      "Explore the Atherious Labs universe: SunShot AI, LexGlobal BD, Cherry AI, custom 3D engineering, and enterprise AI systems.",
    url: "https://atheriouslabs.com",
    siteName: "Atherious Labs",
    images: [
      {
        url: "/cinematic/bg-hero-blue.jpg",
        width: 1920,
        height: 1080,
        alt: "Atherious Labs — Engineering The Future",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atherious Labs — Engineering Intelligent Systems for the Future",
    description:
      "A Bangladesh-born AI and product research lab building specialized intelligent software and digital infrastructure.",
    images: ["/cinematic/bg-hero-blue.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Atherious Labs",
    url: "https://atheriouslabs.com",
    logo: "https://atheriouslabs.com/assets/orbit-logo.png",
    founder: {
      "@type": "Person",
      name: "Nahid Alom",
      jobTitle: "Founder & Director",
    },
    email: "contact@atheriouslabs.com",
    sameAs: [
      "https://github.com/nafiulnahid17",
      "https://linkedin.com/in/nafiul-al-nahid",
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
