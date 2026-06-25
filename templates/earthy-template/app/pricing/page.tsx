import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "Seedling",
    duration: "2 hours",
    price: "$895",
    description:
      "Everything you need, nothing you don't.",
    features: [
      "2-hour booth rental",
      "Unlimited photo sessions",
      "Digital gallery within 48 hours",
      "Organic prop collection",
      "On-site attendant",
      "Standard linen backdrop",
    ],
    featured: false,
    delay: 0,
  },
  {
    name: "Grove",
    duration: "4 hours",
    price: "$1,495",
    description:
      "From cocktail hour through the last dance.",
    features: [
      "4-hour booth rental",
      "Unlimited photo sessions",
      "Digital gallery within 24 hours",
      "Premium organic prop collection",
      "Dedicated on-site attendant",
      "Custom botanical backdrop",
      "Printed 4x6 keepsakes",
      "Guestbook with printed strips",
    ],
    featured: true,
    delay: 150,
  },
  {
    name: "Canopy",
    duration: "Full day",
    price: "$2,295",
    description:
      "Full-day coverage for multi-event celebrations.",
    features: [
      "Full-day booth rental (up to 10 hours)",
      "Unlimited photo sessions",
      "Digital gallery within 24 hours",
      "Deluxe organic prop collection",
      "Two dedicated on-site attendants",
      "Custom botanical backdrop",
      "Printed 4x6 and 5x7 keepsakes",
      "Leather-bound guestbook",
      "Social media sharing station",
      "Custom event branding",
    ],
    featured: false,
    delay: 300,
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-linen py-20 px-8 text-center">
        <FadeIn>
          <div className="h-1 w-16 bg-terra rounded mx-auto mb-8" />
          <h1 className="font-display italic text-5xl md:text-6xl text-bark mb-5">
            Simple, honest pricing
          </h1>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            No hidden fees. Three packages, built for real events.
          </p>
        </FadeIn>
      </section>

      {/* Pricing cards */}
      <section className="py-16 pb-28 px-8" style={{ background: "rgba(212,184,150,0.2)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {packages.map((pkg) => (
              <FadeIn key={pkg.name} delay={pkg.delay}>
                <div
                  className={`rounded-2xl bg-linen p-10 relative ${
                    pkg.featured
                      ? "border-2 border-terra shadow-lg"
                      : "border border-border"
                  }`}
                >
                  {/* Featured badge */}
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-terra text-linen text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wide">
                        Most popular
                      </span>
                    </div>
                  )}

                  <div className="mb-8">
                    <h2 className="font-display italic text-2xl text-bark mb-1">
                      {pkg.name}
                    </h2>
                    <p className="text-muted text-sm mb-5">{pkg.duration}</p>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="font-display text-4xl font-bold text-bark">
                        {pkg.price}
                      </span>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-10">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-bark"
                      >
                        <span className="text-base mt-0.5 flex-shrink-0">🌿</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`block text-center rounded-full py-3 px-6 font-semibold transition-colors ${
                      pkg.featured
                        ? "bg-terra text-linen hover:bg-clay"
                        : "border-2 border-terra text-terra hover:bg-terra hover:text-linen"
                    }`}
                  >
                    Book {pkg.name}
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Fine print */}
          <FadeIn delay={400}>
            <p className="text-center text-muted text-sm mt-12 max-w-xl mx-auto">
              Travel within 50 miles included. Need something custom?{" "}
              <Link
                href="/contact"
                className="text-terra font-semibold underline underline-offset-4 hover:text-clay transition-colors"
              >
                Let's talk.
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQ-style callout */}
      <section className="bg-bark text-linen py-20 px-8 text-center">
        <FadeIn>
          <h2 className="font-display italic text-4xl text-linen mb-5">
            Not sure which to choose?
          </h2>
          <p className="text-linen/60 mb-8 max-w-md mx-auto leading-relaxed">
            Tell us about your event and we'll recommend what fits.
          </p>
          <Link
            href="/contact"
            className="bg-terra text-linen rounded-full px-10 py-4 font-semibold hover:bg-clay transition-colors inline-block"
          >
            Get a Recommendation
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
