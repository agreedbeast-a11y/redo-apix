import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = "https://www.redoapix.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RedoApix — Digital Presence for Indian Businesses",
    template: "%s | RedoApix",
  },
  description:
    "RedoApix helps Indian small businesses get discovered online with a premium mini-website, QR-code lead capture, and social media growth — all in one place.",
  keywords: [
    "RedoApix",
    "business directory India",
    "digital presence",
    "social media marketing India",
    "small business website India",
    "QR code business card",
  ],
  authors: [{ name: "RedoApix" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "RedoApix",
    title: "RedoApix — Digital Presence for Indian Businesses",
    description:
      "Get your business discovered online with a premium mini-website, QR-code lead capture, and social media growth — built for India.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RedoApix — Digital Presence for Indian Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RedoApix — Digital Presence for Indian Businesses",
    description:
      "Get your business discovered online with a premium mini-website, QR-code lead capture, and social media growth — built for India.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        {/* Optional: connect real Google Fonts here in production.
            Left as a link tag so it never blocks local builds. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-cream-50 text-ink-800">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
