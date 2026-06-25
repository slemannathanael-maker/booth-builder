import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flashback Booth | Handcrafted Photo Experiences",
  description: "Vintage photo booth rentals for weddings, corporate events, milestone birthdays, and private parties.",
};

function DecorativeRule() {
  return (
    <div className="flex items-center gap-3 w-full max-w-xl mx-auto">
      <div className="h-px flex-1" style={{ backgroundColor: "rgba(44,26,14,0.3)" }} />
      <span className="text-brown/50 text-xs">◆</span>
      <div className="h-px flex-1" style={{ backgroundColor: "rgba(44,26,14,0.3)" }} />
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable}`}>
      <body className="bg-cream text-brown min-h-screen flex flex-col">
        <header className="text-center py-8 px-4 border-b border-border">
          <div className="max-w-4xl mx-auto">
            <DecorativeRule />
            <div className="my-5">
              <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-black tracking-widest uppercase text-brown leading-none">
                Flashback Booth
              </h1>
              <p className="mt-2 text-xs tracking-[0.3em] uppercase text-warm-gray font-medium">
                Est. 2024 &middot; Handcrafted Photo Experiences
              </p>
            </div>
            <DecorativeRule />
            <nav className="mt-5 flex justify-center gap-4 md:gap-8 text-xs tracking-[0.2em] uppercase font-semibold text-brown/70">
              <Link href="/" className="vintage-nav-link hover:text-rust transition-colors duration-200">Home</Link>
              <Link href="/gallery" className="vintage-nav-link hover:text-rust transition-colors duration-200">Gallery</Link>
              <Link href="/pricing" className="vintage-nav-link hover:text-rust transition-colors duration-200">Pricing</Link>
              <Link href="/contact" className="vintage-nav-link hover:text-rust transition-colors duration-200">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-brown text-cream py-10 px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-2">
            <p className="text-sm tracking-widest uppercase font-semibold text-gold">Flashback Booth</p>
            <p className="text-cream/70 text-sm">(555) 012-3456 &nbsp;&middot;&nbsp; hello@flashbackbooth.com</p>
            <p className="text-cream/40 text-xs mt-4">&copy; 2024 Flashback Booth. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
