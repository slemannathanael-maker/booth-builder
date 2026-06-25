import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-ivory/70">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl text-ivory mb-4">Bloom Booths</h3>
          <p className="text-sm leading-relaxed">
            Creating beautiful memories for your most cherished celebrations. Every click, a moment forever.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-ivory mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:text-gold transition-colors duration-200">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-ivory mb-5">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li>hello@bloombooths.com</li>
            <li>(000) 000-0000</li>
            <li>Available 7 days a week</li>
            <li className="pt-2">
              <Link
                href="/contact"
                className="inline-block border border-gold text-gold text-xs px-5 py-2 rounded-full hover:bg-gold hover:text-ivory transition-colors duration-200"
              >
                Book Your Date
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs text-ivory/30">
          <p>© {new Date().getFullYear()} Bloom Booths. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
