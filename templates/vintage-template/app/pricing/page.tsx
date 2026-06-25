import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    numeral: "I",
    name: "The Classic",
    duration: "2 Hours",
    price: "$599",
    highlight: false,
    features: [
      "Fully styled booth setup",
      "Unlimited sessions during your rental",
      "Instant 4x6 film-style prints",
      "Vintage prop collection",
      "Online gallery for 30 days",
      "One attendant on-site",
    ],
    note: "Perfect for intimate gatherings and shorter events.",
  },
  {
    numeral: "II",
    name: "The Feature",
    duration: "4 Hours",
    price: "$899",
    highlight: true,
    features: [
      "Everything in The Classic",
      "Custom vintage border design",
      "Double print set for every session",
      "Guest book with printed mementos",
      "Online gallery for 90 days",
      "Two attendants on-site",
    ],
    note: "Our most popular choice for weddings and larger celebrations.",
  },
  {
    numeral: "III",
    name: "The Director's Cut",
    duration: "6 Hours",
    price: "$1,199",
    highlight: false,
    features: [
      "Everything in The Feature",
      "GIF and slow-motion video clips",
      "USB drive with all photos and clips",
      "Custom branded overlays",
      "Online gallery for 12 months",
      "Dedicated event coordinator",
    ],
    note: "For all-day events and those who want every moment documented.",
  },
];

const faqs = [
  {
    numeral: "I",
    question: "What is included in the booth setup?",
    answer:
      "Each package includes full delivery, setup, and breakdown of the booth. We also bring a curated collection of vintage props, a backdrop tailored to your event, and all print supplies.",
  },
  {
    numeral: "II",
    question: "Can I customize the print design?",
    answer:
      "Yes. The Feature and Director's Cut packages both include a custom vintage border design created to match your event theme and color palette.",
  },
  {
    numeral: "III",
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 6 to 8 weeks in advance to secure your preferred date. For peak wedding season, booking 3 to 4 months ahead is ideal.",
  },
  {
    numeral: "IV",
    question: "Do you travel to venues outside the city?",
    answer:
      "We serve a wide region. Travel fees may apply for venues more than 40 miles from our base. Contact us for a custom quote that includes your venue location.",
  },
];

export default function PricingPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Title */}
      <section className="py-16 px-4 text-center border-b border-border">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">Packages</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brown">Pricing</h1>
            <div className="flex items-center gap-3 max-w-xs mx-auto my-6">
              <div className="h-px flex-1 bg-border" />
              <span className="text-border text-xs">◆</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <p className="text-warm-gray text-lg leading-relaxed">
              Three thoughtfully crafted packages to suit every event and budget.
              All prices include full setup, teardown, and an on-site attendant.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <FadeIn key={pkg.numeral} direction="up">
              <div
                className={`flex flex-col h-full p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ${
                  pkg.highlight
                    ? "border-2 border-gold bg-parchment shadow-lg"
                    : "border border-border bg-white"
                }`}
              >
                {pkg.highlight && (
                  <p className="text-xs tracking-[0.2em] uppercase text-gold font-semibold mb-4 text-center">
                    Most Popular
                  </p>
                )}
                <div className="font-display text-4xl font-black text-gold/40 mb-1">{pkg.numeral}</div>
                <h2 className="font-display text-2xl font-bold text-brown mb-1">{pkg.name}</h2>
                <p className="text-xs tracking-widest uppercase text-warm-gray mb-4">{pkg.duration}</p>
                <div className="font-display text-4xl font-black text-brown mb-6">{pkg.price}</div>
                <ul className="space-y-2 mb-6 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-warm-gray">
                      <span className="text-gold mt-0.5 shrink-0">◆</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-warm-gray italic mb-6">{pkg.note}</p>
                <Link
                  href="/contact"
                  className={`text-center border-2 px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold transition-colors duration-300 ${
                    pkg.highlight
                      ? "border-gold text-gold hover:bg-gold hover:text-brown"
                      : "border-brown text-brown hover:bg-brown hover:text-cream"
                  }`}
                >
                  Book This Package
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-parchment py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-3 text-center">Common Questions</p>
            <h2 className="font-display text-4xl font-bold text-brown mb-12 text-center">FAQs</h2>
          </FadeIn>
          <div className="space-y-0">
            {faqs.map((faq, i) => (
              <FadeIn key={faq.numeral} delay={i * 80}>
                <div className="py-8 border-b border-border last:border-0 hover:bg-parchment/50 transition-colors duration-200 -mx-4 px-4">
                  <div className="flex items-start gap-5">
                    <div className="font-display text-3xl font-black text-gold/40 w-10 shrink-0">{faq.numeral}</div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-brown mb-2">{faq.question}</h3>
                      <p className="text-warm-gray leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brown py-16 px-4 text-center">
        <FadeIn>
          <h2 className="font-display text-3xl font-bold text-cream mb-4">Have a question not listed here?</h2>
          <p className="text-cream/60 mb-8 max-w-md mx-auto">
            We are happy to talk through your event details and find the right fit for you.
          </p>
          <Link
            href="/contact"
            className="inline-block border-2 border-gold text-gold px-10 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold hover:text-brown transition-colors duration-300 hover:scale-105 active:scale-95"
          >
            Contact Us
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
