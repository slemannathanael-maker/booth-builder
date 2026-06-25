import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Viva Photo Booths",
  description: "Bold photo booth rental for events that refuse to be boring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body>
        {/* Nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory border-b-4 border-ink h-[68px] flex items-center px-8">
          <div className="flex items-center justify-between w-full">
            <Link href="/" className="font-display text-2xl tracking-tight text-ink italic">
              Viva
            </Link>
            <div className="flex items-center gap-8">
              <Link
                href="/gallery"
                className="font-semibold text-sm uppercase tracking-wide hover:text-coral transition-colors hidden md:inline"
              >
                Gallery
              </Link>
              <Link
                href="/pricing"
                className="font-semibold text-sm uppercase tracking-wide hover:text-coral transition-colors hidden md:inline"
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                className="font-semibold text-sm uppercase tracking-wide hover:text-coral transition-colors hidden md:inline"
              >
                Contact
              </Link>
              <Link
                href="/contact"
                className="bg-coral text-ivory font-semibold text-sm px-6 py-2.5 border-2 border-ink hover:bg-cobalt transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="pt-[68px]">{children}</main>

        {/* Footer */}
        <footer className="bg-ink text-ivory">
          <div className="py-16 px-8 text-center border-b-4 border-coral">
            <span className="font-display italic text-[clamp(60px,10vw,140px)] text-coral leading-none tracking-tight">
              Viva
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-gold font-semibold text-lg uppercase tracking-wide mb-4">
                Company
              </h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-coral transition-colors">Home</Link></li>
                <li><Link href="/gallery" className="hover:text-coral transition-colors">Gallery</Link></li>
                <li><Link href="/pricing" className="hover:text-coral transition-colors">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-coral transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-gold font-semibold text-lg uppercase tracking-wide mb-4">
                Events
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-coral transition-colors cursor-default">Weddings</li>
                <li className="hover:text-coral transition-colors cursor-default">Corporate</li>
                <li className="hover:text-coral transition-colors cursor-default">Birthdays</li>
                <li className="hover:text-coral transition-colors cursor-default">Brand Events</li>
              </ul>
            </div>
            <div>
              <h3 className="text-gold font-semibold text-lg uppercase tracking-wide mb-4">
                Contact
              </h3>
              <ul className="space-y-2 text-sm">
                <li>hello@vivaphotobooths.com</li>
                <li>+1 (555) 867-5309</li>
                <li>Available 7 days a week</li>
              </ul>
            </div>
          </div>
          <div className="text-center py-6 border-t border-ivory/10 text-xs text-muted">
            &copy; 2026 Viva Photo Booths. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
