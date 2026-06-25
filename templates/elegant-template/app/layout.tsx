import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumière | Bespoke Photo Booth Experiences",
  description:
    "Bespoke photo booth experiences for weddings, galas, and private events. Elegant, curated, and unforgettable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${garamond.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-warm/90 backdrop-blur-sm border-b border-border">
          <Link
            href="/"
            className="font-display text-lg tracking-[0.2em] uppercase text-ink font-medium"
          >
            Lumière
          </Link>
          <nav className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/gallery"
                className="nav-link text-sm tracking-widest uppercase text-charcoal hover:text-champagne transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/pricing"
                className="nav-link text-sm tracking-widest uppercase text-charcoal hover:text-champagne transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                className="nav-link text-sm tracking-widest uppercase text-charcoal hover:text-champagne transition-colors"
              >
                Contact
              </Link>
            </div>
            <Link
              href="/contact"
              className="text-sm tracking-widest uppercase px-5 py-2.5 bg-ink text-warm hover:bg-charcoal transition-colors"
            >
              Book
            </Link>
          </nav>
        </header>
        <main className="flex-1 pt-[73px]">{children}</main>
        <footer className="bg-ink text-warm py-10 px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-display text-base tracking-[0.2em] uppercase">
              Lumière
            </span>
            <p className="text-sm text-muted tracking-wide">
              Bespoke photo booth experiences for life&rsquo;s finest moments.
            </p>
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} Lumière. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
