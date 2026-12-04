import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES, DOCS_SITE_URL, SITE_URL } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Open-source ZK evidence for crypto transfers: Groth16 proofs show checks passed while required personal data stays HPKE-sealed for the receiving institution.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "clearproof: prove the checks passed, keep the data sealed",
  description,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${DOCS_SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    title: "clearproof: prove the checks passed, keep the data sealed",
    description,
    url: SITE_URL,
    siteName: "clearproof",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "clearproof: prove the checks passed, keep the data sealed",
    description,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
