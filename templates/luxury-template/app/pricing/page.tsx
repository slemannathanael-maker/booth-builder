import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    numeral: "I",
    name: "The Evening",
    price: "From £2,400",
    duration: "3 hours",
    featured: false,
    features: [
      "Dedicated operator throughout",
      "Unlimited exposures",
      "Archival matte prints, same evening",
      "Private digital gallery within 48 hours",
      "Branded print strips available",
      "Setup and breakdown included",
    ],
  },
  {
    numeral: "II",
    name: "The Occasion",
    price: "From £3,800",
    duration: "5 hours",
    featured: true,
    features: [
      "Everything in The Evening",
      "Extended coverage for large events",
      "Two operators for peak periods",
      "Premium print finish options",
      "Bespoke backdrop or enclosure",
      "Full retouching on all digital files",
      "USB archive delivered by post",
    ],
  },
  {
    numeral: "III",
    name: "The Commission",
    price: "By arrangement",
    duration: "Custom",
    featured: false,
    features: [
      "Multi-day engagements",
      "International travel covered",
      "Fully bespoke enclosure design",
      "Integration with event styling team",
      "Multiple operator teams",
      "White-glove archive and delivery",
    ],
  },
];

const faqs = [
  {
    question: "How far in advance should we enquire?",
    answer:
      "For principal dates we recommend no less than eight weeks. For weekends in the summer season and December, three to four months is preferred. We maintain a short cancellation list for shorter-notice enquiries.",
  },
  {
    question: "Do you travel outside London?",
    answer:
      "We work across the United Kingdom and, by arrangement, internationally. Travel and accommodation costs are quoted separately and transparently.",
  },
  {
    question: "Can the booth be styled to match our event?",
    answer:
      "Yes. The enclosure, backdrop, print design, and interface can all be adapted to the visual language of the occasion. We work directly with event designers and venue dressing teams.",
  },
  {
    question: "What happens to the photographs afterwards?",
    answer:
      "All images belong to the client. We do not publish or use any event photography without explicit written consent. The digital archive is delivered privately and is never shared.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dark py-24 md:py-32 px-8 md:px-16 text-center">
        <FadeIn>
          <p className="text-xs tracking-[0.35em] uppercase text-gold mb-6">
            Transparent pricing
          </p>
          <h1 className="font-display text-5xl md:text-7xl italic text-ivory font-normal leading-tight">
            Our Packages
          </h1>
        </FadeIn>
      </section>

      {/* Packages */}
      <section className="bg-jet py-16 px-8 md:px-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3">
          {packages.map((pkg, index) => (
            <FadeIn
              key={pkg.numeral}
              delay={index * 100}
              className={[
                "px-0 py-10 md:py-0",
                index < packages.length - 1
                  ? "border-b md:border-b-0 md:border-r border-border"
                  : "",
                index === 0 ? "md:pr-10" : "",
                index === 1 ? "md:px-10" : "",
                index === 2 ? "md:pl-10" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* Featured top accent */}
              {pkg.featured && (
                <div className="h-0.5 w-full bg-gold mb-8 -mt-2" />
              )}

              {/* Numeral */}
              <p className="font-display text-gold text-sm italic mb-4">{pkg.numeral}.</p>

              {/* Name */}
              <h2
                className={[
                  "font-display text-3xl italic font-normal leading-snug mb-2",
                  pkg.featured ? "text-ivory" : "text-ivory/90",
                ].join(" ")}
              >
                {pkg.name}
              </h2>

              {/* Price */}
              <p className="text-gold text-xl font-light mb-1">{pkg.price}</p>

              {/* Duration */}
              <p className="text-xs tracking-[0.2em] uppercase text-muted mb-8">
                {pkg.duration}
              </p>

              {/* Features */}
              <ul className="space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <span className="text-gold text-xs mt-0.5 flex-shrink-0">◆</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-10">
                <Link
                  href="/contact"
                  className={[
                    "inline-block text-xs tracking-widest uppercase px-6 py-3 transition-all",
                    pkg.featured
                      ? "bg-gold text-jet hover:bg-gold/80"
                      : "border border-border text-ivory/60 hover:border-gold/50 hover:text-ivory",
                  ].join(" ")}
                >
                  Enquire
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-dark py-24 md:py-32 px-8 md:px-16">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">
              Common questions
            </p>
            <h2 className="font-display text-3xl italic text-ivory font-normal">
              Frequently asked
            </h2>
          </FadeIn>

          <div className="space-y-10">
            {faqs.map((faq, index) => (
              <FadeIn key={index} delay={index * 80}>
                <div className="flex gap-4">
                  <span className="text-gold text-xs mt-1 flex-shrink-0">◆</span>
                  <div>
                    <h3 className="font-display text-lg italic text-ivory font-normal mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-24 md:py-32 px-8 md:px-16 text-center">
        <FadeIn>
          <div className="gold-rule mb-12 max-w-xs mx-auto">
            <span className="text-gold text-xs">◆</span>
          </div>
          <h2 className="font-display text-4xl italic text-ivory font-normal mb-10">
            Every detail, considered.
          </h2>
          <Link
            href="/contact"
            className="inline-block border border-gold text-gold text-xs tracking-widest uppercase px-10 py-4 hover:bg-gold hover:text-jet transition-all"
          >
            Begin Your Enquiry
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
