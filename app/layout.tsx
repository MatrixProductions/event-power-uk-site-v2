import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://event-power.uk"),
  title: "Matrix Productions — BS7909 Compliant Event Power Solutions",
  description: "Matrix Productions provides BS7909 compliant temporary electrical systems for events of every size across the UK.",
  openGraph: {
    title: "Matrix Productions — BS7909 Compliant Event Power",
    description: "Safe, reliable, BS7909-compliant temporary power for festivals, corporate shows, and touring.",
    url: "https://event-power.uk",
    siteName: "Matrix Productions",
    images: [{ url: "/images/hero.svg" }],
    locale: "en_GB",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrix Productions — BS7909 Compliant Event Power",
    description: "Safe, reliable, BS7909-compliant temporary power for festivals, corporate shows, and touring."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-brand-900 text-white antialiased">{children}</body>
    </html>
  );
}
