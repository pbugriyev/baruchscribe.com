import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Baruch Scribe",
  description: "The page you requested could not be found on Baruch Scribe.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <img src="/logo.svg" alt="Baruch Scribe logo" className="h-12 w-12 rounded-xl" />
      <p className="caption-3 mt-6 uppercase tracking-widest text-[#526A80]">404</p>
      <h1 className="heading-2 mt-3 text-[#1B2D3D]">Page not found</h1>
      <p className="body-3 mt-4 text-[#3E566B]">
        The page you opened is not here. Return to the main Baruch Scribe page or sign in to the overseer portal.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="/"
          className="button-sm motion-color inline-flex items-center justify-center rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2"
        >
          Back to home
        </a>
        <a
          href="/overseer/"
          className="button-sm motion-color inline-flex items-center justify-center rounded-lg border border-[#9DB6C9] bg-white px-3 py-2 text-[#1B2D3D] hover:border-[#324E66] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2"
        >
          Overseer sign in
        </a>
      </div>
    </main>
  );
}
