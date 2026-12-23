import type { Metadata } from "next";
import "./globals.css";

const SITE = "https://baruchscribe.com";
const TITLE = "Baruch Scribe | Session companion for biblical counselors and overseers";
const DESCRIPTION =
  "Baruch Scribe transcribes counseling sessions, drafts structured notes, and builds encrypted coaching reports so overseers can shepherd counselors well.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "website",
    siteName: "Baruch Scribe",
    url: SITE,
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE}/assets/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Baruch Scribe for biblical counselors and overseers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE}/assets/og-image.png`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F7F4F3] font-sans text-[#3E566B] antialiased">
        {children}
        <script src="/assets/tester-signup.js" defer />
      </body>
    </html>
  );
}
