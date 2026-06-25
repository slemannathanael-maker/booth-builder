import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Snap Happy Photo Booths",
  description: "The most fun photo booth rental for parties, events, and everything in between.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable}`}>
      <body className="min-h-full flex flex-col">
        {/* Fixed top bar */}
        <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-pink flex items-center px-6 md:px-10 shadow-lg">
          <Link href="/" className="text-white font-black text-2xl md:text-3xl tracking-tight mr-auto">
            Snap Happy
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/gallery" className="playful-nav-link text-white font-semibold text-sm uppercase tracking-wide">
              Gallery
            </Link>
            <Link href="/pricing" className="playful-nav-link text-white font-semibold text-sm uppercase tracking-wide">
              Pricing
            </Link>
            <Link href="/contact" className="playful-nav-link text-white font-semibold text-sm uppercase tracking-wide">
              Contact
            </Link>
            <Link
              href="/contact"
              className="bg-yellow text-ink font-black text-sm px-5 py-2 rounded-full hover:bg-yellow/90 transition-colors uppercase tracking-wide"
            >
              Book Now
            </Link>
          </nav>
          {/* Mobile nav */}
          <div className="flex md:hidden items-center">
            <Link
              href="/contact"
              className="bg-yellow text-ink font-black text-xs px-5 py-2.5 rounded-full uppercase tracking-wide"
            >
              Book Now
            </Link>
          </div>
        </header>

        {/* Page content offset for fixed header */}
        <div className="pt-16 flex-1 flex flex-col">
          {children}
        </div>

        {/* Footer */}
        <footer className="bg-ink text-white py-12 px-6 md:px-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-2xl font-black text-pink mb-3">Snap Happy</p>
              <p className="text-white/70 text-sm leading-relaxed">
                The most fun photo booth rental around. We show up, we set up, and your guests have the time of their lives.
              </p>
            </div>
            <div>
              <p className="font-bold text-yellow mb-3 uppercase tracking-wide text-sm">Quick Links</p>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="/gallery" className="hover:text-pink transition-colors">Gallery</Link></li>
                <li><Link href="/pricing" className="hover:text-pink transition-colors">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-pink transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-yellow mb-3 uppercase tracking-wide text-sm">Get In Touch</p>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="tel:+15551234567" className="hover:text-pink transition-colors">
                    (555) 123-4567
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@snaphappy.com" className="hover:text-pink transition-colors">
                    hello@snaphappy.com
                  </a>
                </li>
                <li className="text-white/50 text-xs mt-2">Available Mon-Sun, 9am-9pm</li>
              </ul>
            </div>
          </div>
          <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 text-center text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Snap Happy Photo Booths. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
