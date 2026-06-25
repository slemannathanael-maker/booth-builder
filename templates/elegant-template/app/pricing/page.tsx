import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "Signature",
    duration: "3 Hours",
    price: "$1,800",
    description: "Perfect for intimate gatherings and milestone celebrations.",
    features: [
      "3-hour booth rental",
      "Custom backdrop selection",
      "Unlimited photo sessions",
      "Instant 4x6 prints",
      "On-site attendant",
      "Digital gallery within 48 hours",
    ],
    featured: false,
  },
  {
    name: "Prestige",
    duration: "5 Hours",
    price: "$2,800",
    description: "Our most popular choice for weddings and galas.",
    features: [
      "5-hour booth rental",
      "Fully custom bespoke backdrop",
      "Unlimited photo sessions",
      "Instant 4x6 and 2x6 prints",
      "Dedicated on-site attendant",
      "Custom print overlay design",
      "Digital gallery within 24 hours",
      "Guest book with printed strips",
    ],
    featured: true,
  },
  {
    name: "Bespoke",
    duration: "Custom",
    price: "Contact us",
    description: "A fully tailored experience built around your vision.",
    features: [
      "Custom rental duration",
      "Fully designed backdrop",
      "Unlimited photo sessions",
      "Custom print formats",
      "Dedicated team",
      "White-glove installation",
      "Same-day digital delivery",
      "Branded digital experience",
    ],
    featured: false,
  },
];

const faqs = [
  {
    question: "How far in advance should we book?",
    answer:
      "We recommend booking at least 8 to 12 weeks in advance for peak season dates such as spring and autumn weddings. Corporate events and smaller gatherings can often be accommodated with 4 weeks notice.",
  },
  {
    question: "What is included in the setup and breakdown?",
    answer:
      "All packages include complimentary setup and breakdown. Our team typically arrives 90 minutes before your event begins to ensure everything is perfectly in place before your guests arrive.",
  },
  {
    question: "Can we customise the print design?",
    answer:
      "Absolutely. The Prestige and Bespoke packages include a custom overlay design created by our in-house team. We work with you to match your event branding, color palette, and overall aesthetic.",
  },
  {
    question: "Do you travel for events outside the city?",
    answer:
      "Yes. We service events throughout the region and are available for destination events. Travel fees apply for locations more than 50 miles from our base. Contact us for a tailored quote.",
  },
  {
    question: "What if guests want extra prints?",
    answer:
      "All packages include unlimited photo sessions with one print per session. Additional print packs are available as an add-on. Our attendant will be on hand to assist guests throughout the event.",
  },
];

export default function PricingPage() {
  return (
    <div>
      <section className="py-20 px-6 text-center bg-warm border-b border-border">
        <FadeIn direction="up">
          <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-4">Investment</p>
          <h1 className="font-display text-5xl md:text-6xl text-ink mb-5">Pricing</h1>
          <p className="text-muted text-lg max-w-md mx-auto leading-relaxed">
            Transparent packages designed to suit every occasion and scale.
          </p>
        </FadeIn>
      </section>

      <section className="py-20 px-6 bg-warm">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 items-start">
          {packages.map((pkg, i) => (
            <FadeIn
              key={pkg.name}
              direction="up"
              delay={i * 100}
              className={`flex flex-col p-8 border hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
                pkg.featured
                  ? "bg-ink border-ink text-warm"
                  : "bg-white border-border text-ink"
              }`}
            >
              <div className="mb-6">
                <p
                  className={`text-xs tracking-[0.4em] uppercase mb-2 ${
                    pkg.featured ? "text-champagne" : "text-champagne"
                  }`}
                >
                  {pkg.duration}
                </p>
                <h2
                  className={`font-display text-3xl mb-3 ${
                    pkg.featured ? "text-warm" : "text-ink"
                  }`}
                >
                  {pkg.name}
                </h2>
                <p
                  className={`text-sm leading-relaxed ${
                    pkg.featured ? "text-warm/70" : "text-muted"
                  }`}
                >
                  {pkg.description}
                </p>
              </div>

              <div
                className={`text-3xl font-display mb-8 pb-8 border-b ${
                  pkg.featured ? "border-warm/20 text-champagne" : "border-border text-ink"
                }`}
              >
                {pkg.price}
              </div>

              <ul className="flex flex-col gap-3 mb-10 flex-1">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-3 text-sm leading-snug ${
                      pkg.featured ? "text-warm/80" : "text-charcoal"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        pkg.featured ? "bg-champagne" : "bg-champagne"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`text-center py-3.5 text-sm tracking-widest uppercase transition-colors ${
                  pkg.featured
                    ? "bg-champagne text-ink hover:bg-champagne/80"
                    : "border border-ink text-ink hover:bg-ink hover:text-warm"
                }`}
              >
                Enquire Now
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-white border-t border-border">
        <div className="max-w-2xl mx-auto">
          <FadeIn direction="up" className="text-center mb-14">
            <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-4xl text-ink">Frequently Asked</h2>
          </FadeIn>
          <div className="flex flex-col divide-y divide-border">
            {faqs.map((faq, i) => (
              <FadeIn key={faq.question} direction="up" delay={i * 80} className="py-8">
                <h3 className="font-medium text-ink mb-3 tracking-wide">{faq.question}</h3>
                <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24 px-6 text-center">
        <FadeIn direction="up">
          <p className="font-display text-3xl md:text-4xl text-warm mb-4">
            Not sure which package fits your event?
          </p>
          <p className="text-warm/60 text-base mb-8 max-w-sm mx-auto">
            We are happy to walk you through every option and build something tailored.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-champagne text-ink text-sm tracking-widest uppercase hover:bg-champagne/80 transition-colors font-medium"
          >
            Get in Touch
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
