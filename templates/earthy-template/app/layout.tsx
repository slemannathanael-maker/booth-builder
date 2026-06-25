import type { Metadata } from "next";
import { Lora, Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Grove Photo Booths",
  description: "Organic, earthy photo booth experiences for outdoor weddings, vineyard events, and farmhouse celebrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${nunito.variable}`}>
      <body className="min-h-full flex flex-col">
        {/* Nav */}
        <header
          className="fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center px-8"
          style={{
            background: "rgba(245,239,230,0.95)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid #D9C9B8",
          }}
        >
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="font-display italic text-2xl font-bold text-terra">
              Grove
            </Link>

            {/* Nav links + CTA */}
            <nav className="flex items-center gap-8">
              <Link href="/gallery" className="grove-link text-sm text-bark tracking-wide font-semibold hidden md:inline">
                Gallery
              </Link>
              <Link href="/pricing" className="grove-link text-sm text-bark tracking-wide font-semibold hidden md:inline">
                Pricing
              </Link>
              <Link href="/contact" className="grove-link text-sm text-bark tracking-wide font-semibold hidden md:inline">
                Contact
              </Link>
              <Link
                href="/contact"
                className="bg-terra text-linen text-sm px-6 py-2.5 rounded-full font-semibold hover:bg-clay transition-colors"
              >
                Book Now
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content pushed below fixed nav */}
        <main className="pt-[68px] flex-1 flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-bark text-linen py-16 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Column 1: Logo + tagline */}
            <div>
              <div className="font-display italic text-2xl font-bold text-terra mb-3">Grove</div>
              <p className="text-linen/70 text-sm leading-relaxed max-w-xs">
                Rooted in nature, grown from moments. Photo booth experiences for farmhouse weddings, vineyard events, and boho outdoor celebrations.
              </p>
            </div>

            {/* Column 2: Quick links */}
            <div>
              <h3 className="text-terra text-xs uppercase tracking-widest font-semibold mb-5">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { label: "Gallery", href: "/gallery" },
                  { label: "Pricing", href: "/pricing" },
                  { label: "Contact", href: "/contact" },
                  { label: "Book Now", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-linen/70 text-sm hover:text-terra transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h3 className="text-terra text-xs uppercase tracking-widest font-semibold mb-5">Get in Touch</h3>
              <ul className="space-y-3 text-linen/70 text-sm">
                <li>hello@grovephotobooths.com</li>
                <li>+1 (555) 867-5309</li>
                <li className="leading-relaxed">
                  Serving vineyard country,<br />
                  farmhouse estates, and<br />
                  outdoor venues everywhere.
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-linen/10 text-center text-linen/40 text-xs">
            &copy; {new Date().getFullYear()} Grove Photo Booths. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
