import type { Metadata, Viewport } from "next";
import { Anton, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GridOverlay from "@/components/GridOverlay";
import MobileJoinBar from "@/components/MobileJoinBar";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SKOOL_URL, YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LBM Training | Calisthenics Programs & Community by LittleBeastM",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "LittleBeastM", url: SITE_URL }],
  creator: "LittleBeastM",
  keywords: [
    "LittleBeastM",
    "calisthenics",
    "ring muscle-up",
    "handstand push-up",
    "weighted calisthenics",
    "mobility",
    "hybrid training",
    "online coaching",
    "Skool community",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: "LBM Training | Calisthenics Programs & Community by LittleBeastM",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "LBM Training | Calisthenics Programs & Community by LittleBeastM",
    description: SITE_DESCRIPTION,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Tells search engines who runs the site and links the official profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      founder: { "@type": "Person", name: "LittleBeastM" },
      sameAs: [YOUTUBE_URL, INSTAGRAM_URL, SKOOL_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${anton.variable} antialiased min-h-screen flex flex-col`}
      >
        <GridOverlay />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileJoinBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
