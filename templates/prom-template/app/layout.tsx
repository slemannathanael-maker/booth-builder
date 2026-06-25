import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SideNav from "@/components/SideNav";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Crown & Frame | Photo Booth Experiences",
  description: "Premium photo booth rentals for weddings, proms, corporate events, birthdays, and every celebration worth remembering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-mist text-ink">

        <SideNav />

        <div className="lg:ml-56 flex flex-col min-h-screen">
          <main className="flex-1 pt-14 lg:pt-0">
            {children}
          </main>

          <footer className="bg-ink text-white">
            <div className="max-w-5xl mx-auto px-6 py-14">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 border-b border-white/10 pb-10">
                <div>
                  <p className="font-display text-xl font-semibold mb-3">
                    Crown & Frame
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                    Premium photo booth experiences for weddings, proms, corporate events, and every milestone worth remembering.
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Navigate</p>
                  <a href="/gallery" className="block text-sm text-white/60 hover:text-white transition-colors">Gallery</a>
                  <a href="/pricing" className="block text-sm text-white/60 hover:text-white transition-colors">Pricing</a>
                  <a href="/contact" className="block text-sm text-white/60 hover:text-white transition-colors">Contact</a>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Reach Us</p>
                  <a href="tel:+10000000000" className="block text-sm text-white/60 hover:text-white transition-colors">(000) 000-0000</a>
                  <a href="mailto:hello@crownandframe.com" className="block text-sm text-white/60 hover:text-white transition-colors">hello@crownandframe.com</a>
                  <p className="text-sm text-white/60">[City, State]</p>
                </div>
              </div>
              <p className="text-xs text-white/25">&copy; {new Date().getFullYear()} Crown & Frame. All rights reserved.</p>
            </div>
          </footer>
        </div>

      </body>
    </html>
  );
}
