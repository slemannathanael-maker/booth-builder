import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Frame - Photo Booth Rental",
  description: "Premium photo booth rental for your event.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="min-h-screen flex flex-col">
        {/* Nav */}
        <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-[#E0E0E0] flex items-center px-8">
          <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
            <Link
              href="/"
              className="text-sm font-light tracking-widest uppercase text-[#0A0A0A]"
            >
              Frame
            </Link>
            <nav className="flex items-center gap-6 md:gap-8">
              <Link href="/gallery" className="underline-hover text-xs uppercase tracking-widest text-[#0A0A0A] font-semibold hidden md:block">
                Gallery
              </Link>
              <Link href="/pricing" className="underline-hover text-xs uppercase tracking-widest text-[#0A0A0A] font-semibold hidden md:block">
                Pricing
              </Link>
              <Link href="/contact" className="underline-hover text-xs uppercase tracking-widest text-[#0A0A0A] font-semibold hidden md:block">
                Contact
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 bg-[#0A0A0A] text-white text-xs uppercase tracking-widest"
              >
                Book
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="pt-16 flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-[#E0E0E0] py-12 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left: logo/tagline */}
            <div>
              <p className="text-[10px] uppercase tracking-widest font-light text-[#0A0A0A] mb-2">Frame</p>
              <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B]">Premium photo booth rental</p>
            </div>
            {/* Center: nav links */}
            <div className="flex flex-col gap-2 items-center">
              <Link href="/gallery" className="text-[10px] uppercase tracking-widest text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">Gallery</Link>
              <Link href="/pricing" className="text-[10px] uppercase tracking-widest text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">Pricing</Link>
              <Link href="/contact" className="text-[10px] uppercase tracking-widest text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">Contact</Link>
            </div>
            {/* Right: contact */}
            <div className="md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B] mb-1">hello@framelab.co</p>
              <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B]">+1 (555) 000-0000</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
