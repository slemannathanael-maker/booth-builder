import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Photo Booth Site Builder",
  description: "Build a beautiful photo booth rental website in minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#f8f7f5] text-[#1a1a1a] antialiased">
        <header className="border-b border-black/8 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <a href="/" className="font-semibold text-lg tracking-tight">
              Booth Builder
            </a>
            <span className="text-xs text-neutral-400 uppercase tracking-widest">
              Beta
            </span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-black/8 py-6 text-center text-xs text-neutral-400">
          Built for photo booth businesses. Powered by Vercel.
        </footer>
      </body>
    </html>
  );
}
