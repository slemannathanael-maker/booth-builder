import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noir | Private Photo Booth Experiences",
  description:
    "Bespoke photo booth experiences for private galas, corporate events, and intimate gatherings. Designed to belong in the room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${garamond.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16"
          style={{
            height: "72px",
            background: "#080808",
            borderBottom: "1px solid #2A2A2A",
          }}
        >
          {/* Logo */}
          <Link href="/" className="font-display text-xl tracking-[0.5em] text-gold font-normal" style={{ fontVariant: "small-caps" }}>
            NOIR
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-8 md:gap-10">
            <Link
              href="/gallery"
              className="nav-gold text-xs tracking-[0.25em] uppercase text-ivory/70 hidden md:block font-semibold"
            >
              Gallery
            </Link>
            <Link
              href="/pricing"
              className="nav-gold text-xs tracking-[0.25em] uppercase text-ivory/70 hidden md:block font-semibold"
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className="nav-gold text-xs tracking-[0.25em] uppercase text-ivory/70 hidden md:block font-semibold"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              className="border border-gold text-gold text-xs tracking-widest uppercase px-6 py-2.5 hover:bg-gold hover:text-jet transition-all"
            >
              Enquire
            </Link>
          </div>
        </nav>

        {/* Main content */}
        <main className="pt-[72px] flex-1 flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-jet border-t border-border py-16 px-8 md:px-16">
          <div className="max-w-5xl mx-auto">
            {/* Logo */}
            <div className="text-center mb-6">
              <span
                className="font-display text-2xl tracking-[0.5em] text-gold font-normal"
                style={{ fontVariant: "small-caps" }}
              >
                NOIR
              </span>
            </div>

            {/* Gold rule */}
            <div className="gold-rule mb-12">
              <span className="text-gold text-xs">◆</span>
            </div>

            {/* Three columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-2">Phone</p>
                <p className="text-xs text-ivory/50">+44 20 7946 0321</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-2">Email</p>
                <p className="text-xs text-ivory/50">enquiries@studiornoir.co.uk</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-2">Location</p>
                <p className="text-xs text-ivory/50">London, United Kingdom</p>
              </div>
            </div>

            {/* Copyright */}
            <p className="text-center text-xs text-muted/50 tracking-widest">
              &copy; {new Date().getFullYear()} Noir Studio. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
