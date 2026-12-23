import type { Metadata } from "next";

const THANKS_TITLE = "Thank you | Baruch Scribe";
const THANKS_DESCRIPTION =
  "Your Founding 12 request for Baruch Scribe is in. We will reply personally by email.";

export const metadata: Metadata = {
  title: THANKS_TITLE,
  description: THANKS_DESCRIPTION,
  alternates: { canonical: "https://baruchscribe.com/thanks/" },
  openGraph: {
    type: "website",
    siteName: "Baruch Scribe",
    url: "https://baruchscribe.com/thanks/",
    title: THANKS_TITLE,
    description: THANKS_DESCRIPTION,
    images: [
      {
        url: "https://baruchscribe.com/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Baruch Scribe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: THANKS_TITLE,
    description: THANKS_DESCRIPTION,
    images: ["https://baruchscribe.com/assets/og-image.png"],
  },
};

export default function Thanks() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <img
        src="/logo.svg"
        alt="Baruch Scribe"
        className="h-12 w-12 rounded-xl"
      />
      <h1 className="heading-2 mt-6 text-[#1B2D3D]">Thank you.</h1>
      <p className="body-3 mt-4 text-[#3E566B]">
        Your Founding 12 request is in. We will reply personally by email.
      </p>
      <a
        href="/"
        className="button-sm motion-color mt-8 inline-flex items-center justify-center rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2"
      >
        Back to home
      </a>
    </main>
  );
}
