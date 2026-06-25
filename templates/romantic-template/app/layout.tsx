import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Bloom Photo Booth",
  description: "Beautiful photo booth experiences for weddings and celebrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable}`}>
      <body>
        {/* Nav */}
        <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b-2 border-sage/40 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-3 items-center">
            {/* Left nav links — hidden on mobile */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/gallery" className="bloom-link text-xs text-ink/60 tracking-widest uppercase">Gallery</Link>
              <Link href="/pricing" className="bloom-link text-xs text-ink/60 tracking-widest uppercase">Pricing</Link>
              <Link href="/contact" className="bloom-link text-xs text-ink/60 tracking-widest uppercase">Contact</Link>
            </nav>
            {/* Spacer on mobile so logo stays centered */}
            <div className="md:hidden" />
            {/* Center logo */}
            <div className="flex justify-center">
              <Link href="/" className="font-display italic text-sage-dark text-2xl font-bold">Bloom</Link>
            </div>
            {/* Right CTA */}
            <div className="flex justify-end">
              <Link
                href="/contact"
                className="bg-sage text-cream text-xs tracking-widest uppercase px-6 py-2.5 rounded-full hover:bg-sage-dark transition-all duration-300"
              >
                Book Now
              </Link>
            </div>
          </div>
        </header>

        <main className="pt-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-cream border-t border-border pt-16 pb-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="font-display italic text-rose text-5xl">Bloom</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-muted">
              <div>
                <p className="leading-relaxed">Soft moments, captured forever. Photo booth experiences made for love stories.</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Link href="/gallery" className="bloom-link hover:text-rose transition-colors duration-300">Gallery</Link>
                <Link href="/pricing" className="bloom-link hover:text-rose transition-colors duration-300">Pricing</Link>
                <Link href="/contact" className="bloom-link hover:text-rose transition-colors duration-300">Contact</Link>
              </div>
              <div className="md:text-right">
                <p>hello@bloomphoto.com</p>
                <p className="mt-1">+1 (555) 234-5678</p>
                <p className="mt-1">Available nationwide</p>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted">
              <p>2024 Bloom Photo Booth. Made with love.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
