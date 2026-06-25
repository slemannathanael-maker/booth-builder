import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "Essential",
    tagline: "Perfect for intimate gatherings",
    price: "$[Price]",
    duration: "3 Hours",
    featured: false,
    features: [
      { label: "Open-air photo booth", included: true },
      { label: "Unlimited print sessions", included: true },
      { label: "2x6 double photo strips", included: true },
      { label: "Online gallery (30 days)", included: true },
      { label: "1 custom backdrop", included: true },
      { label: "Standard prop box", included: true },
      { label: "Booth attendant", included: false },
      { label: "Custom strip overlay design", included: false },
      { label: "Scrapbook guest book", included: false },
      { label: "GIF + animated booth", included: false },
    ],
  },
  {
    name: "Beloved",
    tagline: "Our most popular package",
    price: "$[Price]",
    duration: "5 Hours",
    featured: true,
    features: [
      { label: "Open-air or enclosed booth", included: true },
      { label: "Unlimited print sessions", included: true },
      { label: "2x6 and 4x6 print options", included: true },
      { label: "Online gallery (90 days)", included: true },
      { label: "2 custom backdrops", included: true },
      { label: "Premium prop collection", included: true },
      { label: "Dedicated booth attendant", included: true },
      { label: "Custom strip overlay design", included: true },
      { label: "Scrapbook guest book", included: true },
      { label: "GIF + animated booth", included: false },
    ],
  },
  {
    name: "Signature",
    tagline: "The complete experience",
    price: "$[Price]",
    duration: "All Night",
    featured: false,
    features: [
      { label: "Booth of your choice", included: true },
      { label: "Unlimited print sessions", included: true },
      { label: "2x6, 4x6, and 5x7 prints", included: true },
      { label: "Online gallery (unlimited)", included: true },
      { label: "Unlimited backdrops", included: true },
      { label: "Luxury prop collection", included: true },
      { label: "Dedicated booth attendant", included: true },
      { label: "Custom strip overlay design", included: true },
      { label: "Keepsake scrapbook", included: true },
      { label: "GIF + animated booth", included: true },
    ],
  },
];

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 3 to 6 months in advance, especially for peak event season (May through October). Popular dates go fast.",
  },
  {
    q: "Do you travel to venues outside the city?",
    a: "Yes! We service the surrounding area. A travel fee may apply for venues beyond [X] miles. Contact us for a custom quote.",
  },
  {
    q: "How long does setup take?",
    a: "Typically 1 to 1.5 hours. We arrive early so everything is ready before your guests are.",
  },
  {
    q: "Can we customize the photo strip design?",
    a: "Absolutely. Every package includes a branded overlay. Our designer will work with you to match your event colors and style.",
  },
  {
    q: "What happens if there is a technical issue on the day?",
    a: "Our attendants are trained to handle on-site troubleshooting. We also carry backup equipment to every event.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-40 pb-16 px-6 bg-gradient-to-b from-blush-light/30 to-ivory text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Packages and Pricing</p>
          <h1 className="font-serif text-5xl md:text-6xl text-dark-brown mb-4">Find Your Perfect Package</h1>
          <p className="text-medium-brown max-w-xl mx-auto leading-relaxed">
            Simple pricing, no surprises. Pick a package and we handle the rest.
          </p>
        </FadeIn>
      </section>

      {/* Packages */}
      <section className="py-16 px-6 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {packages.map(({ name, tagline, price, duration, featured, features }, i) => (
            <FadeIn key={name} delay={i * 100}>
              <div
                className={`rounded-2xl border overflow-hidden hover:-translate-y-1 transition-all duration-300 ${
                  featured
                    ? "bg-dark-brown border-dark-brown shadow-2xl md:scale-105"
                    : "bg-cream/50 border-blush/30"
                }`}
              >
                <div className={`p-8 border-b ${featured ? "border-ivory/10" : "border-blush/20"}`}>
                  {featured && (
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-dark-brown bg-gold px-3 py-1 rounded-full mb-4">
                      Most Popular
                    </span>
                  )}
                  <p className={`text-xs uppercase tracking-widest mb-1 ${featured ? "text-ivory/50" : "text-medium-brown/60"}`}>
                    {tagline}
                  </p>
                  <h2 className={`font-serif text-3xl mb-4 ${featured ? "text-ivory" : "text-dark-brown"}`}>{name}</h2>
                  <span className={`font-serif text-5xl ${featured ? "text-ivory" : "text-dark-brown"}`}>{price}</span>
                  <p className={`text-sm mt-2 ${featured ? "text-ivory/50" : "text-medium-brown/60"}`}>{duration} of coverage</p>
                </div>
                <div className="p-8">
                  <ul className="space-y-3 mb-8">
                    {features.map(({ label, included }) => (
                      <li
                        key={label}
                        className={`text-sm flex items-center gap-3 ${
                          included
                            ? featured ? "text-ivory/80" : "text-medium-brown"
                            : featured ? "text-ivory/25" : "text-dark-brown/25"
                        }`}
                      >
                        <span className={included ? "text-gold" : featured ? "text-ivory/20" : "text-dark-brown/20"}>
                          {included ? "✓" : "✕"}
                        </span>
                        {label}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center text-sm px-6 py-3.5 rounded-full transition-colors duration-200 ${
                      featured
                        ? "bg-gold text-ivory hover:bg-gold-dark"
                        : "border border-dark-brown/30 text-dark-brown hover:border-gold hover:text-gold"
                    }`}
                  >
                    Book This Package
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Questions?</p>
            <h2 className="font-serif text-4xl text-dark-brown">Frequently Asked</h2>
          </FadeIn>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <FadeIn key={q} delay={i * 60}>
                <div className="bg-cream/50 rounded-2xl px-8 py-6 border border-blush/20 hover:border-gold/30 transition-colors duration-200">
                  <h3 className="font-serif text-lg text-dark-brown mb-3">{q}</h3>
                  <p className="text-sm text-medium-brown leading-relaxed">{a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-dark-brown text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Ready?</p>
          <h2 className="font-serif text-4xl text-ivory mb-6">Ready to make it official?</h2>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ivory px-10 py-4 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
