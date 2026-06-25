import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "Blossom",
    duration: "2 Hours",
    price: "$1,200",
    featured: false,
    features: [
      "Custom backdrop styling",
      "Unlimited photo sessions",
      "Instant 4x6 prints",
      "Digital gallery delivery",
      "Props and accessories",
    ],
  },
  {
    name: "Bloom",
    duration: "4 Hours",
    price: "$1,950",
    featured: true,
    features: [
      "Everything in Blossom",
      "Premium floral backdrop",
      "GIF + boomerang mode",
      "Custom print overlay design",
      "Online sharing station",
      "Dedicated booth attendant",
    ],
  },
  {
    name: "Garden",
    duration: "Full Day",
    price: "$2,800",
    featured: false,
    features: [
      "Everything in Bloom",
      "Full day coverage",
      "Two attendants",
      "Multiple backdrop setups",
      "Video message booth",
      "Rush gallery delivery",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-petal py-24 text-center">
        <FadeIn>
          <p className="text-sage text-xs tracking-widest uppercase mb-4">Simple, beautiful</p>
          <h1 className="font-display italic text-6xl text-ink">Our Packages</h1>
          <p className="text-muted mt-6 max-w-md mx-auto leading-relaxed">
            Thoughtfully designed for your celebration.
          </p>
        </FadeIn>
      </section>

      {/* Packages */}
      <section className="bg-cream py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 100}>
                <div
                  className={`rounded-2xl bg-white p-10 hover:shadow-xl transition-shadow duration-300 relative ${
                    pkg.featured ? "border-2 border-rose" : "border border-border"
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blush text-rose text-xs tracking-widest uppercase px-4 py-1.5 rounded-full">
                      Most loved
                    </div>
                  )}
                  <p className="text-muted text-xs tracking-widest uppercase mb-2">{pkg.duration}</p>
                  <h2 className="font-display italic text-4xl text-ink mb-2">{pkg.name}</h2>
                  <p className="text-rose text-3xl font-display italic mb-8">{pkg.price}</p>
                  <ul className="flex flex-col gap-3 mb-10">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                        <span className="text-rose text-xs mt-1 shrink-0">✦</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center text-sm tracking-widest uppercase py-3.5 rounded-xl transition-all duration-300 ${
                      pkg.featured
                        ? "bg-rose text-cream hover:bg-rose/90"
                        : "bg-blush text-rose hover:bg-rose hover:text-cream"
                    }`}
                  >
                    Book This Package
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Custom note */}
          <FadeIn delay={400}>
            <div className="text-center mt-16">
              <p className="text-muted text-sm">
                Need something bespoke?{" "}
                <Link href="/contact" className="text-rose bloom-link">Get in touch.</Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
