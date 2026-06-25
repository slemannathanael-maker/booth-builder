import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    num: "01",
    name: "One",
    hours: "2 Hours",
    price: "$799",
    featured: false,
    items: [
      "Open-air booth setup",
      "Unlimited photo sessions",
      "Instant prints",
      "Digital gallery",
      "Props included",
    ],
  },
  {
    num: "02",
    name: "Two",
    hours: "4 Hours",
    price: "$1,299",
    featured: true,
    items: [
      "Open-air booth setup",
      "Unlimited photo sessions",
      "Instant prints",
      "Digital gallery",
      "Props included",
      "Custom print layout",
      "On-site attendant",
    ],
  },
  {
    num: "03",
    name: "Three",
    hours: "Full Day",
    price: "$1,999",
    featured: false,
    items: [
      "Open-air booth setup",
      "Unlimited photo sessions",
      "Instant prints",
      "Digital gallery",
      "Props included",
      "Custom print layout",
      "On-site attendant",
      "GIF + boomerang mode",
      "Social media sharing",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gold px-8 py-24">
        <FadeIn>
          <h1 className="font-display italic text-7xl text-ink leading-none tracking-tight">Pricing</h1>
          <p className="text-ink/70 font-semibold text-xl mt-4 tracking-wide">
            Three packages. No hidden fees.
          </p>
        </FadeIn>
      </section>

      {/* Packages */}
      <section className="bg-ivory py-24 px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map(({ num, name, hours, price, featured, items }, i) => (
            <FadeIn key={num} direction="up" delay={i * 100}>
              <div
                className={`viva-card border-4 border-ink p-10 relative overflow-hidden ${
                  featured ? "bg-cobalt text-ivory" : "bg-white text-ink"
                }`}
              >
                {/* Watermark number */}
                <span
                  className="absolute top-0 right-4 font-black opacity-10 leading-none select-none"
                  style={{ fontSize: "120px" }}
                >
                  {num}
                </span>

                {featured && (
                  <div className="mb-4">
                    <span className="bg-coral text-ivory font-black text-xs px-3 py-1 uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="relative z-10">
                  <h2 className="font-display italic text-4xl mb-1">{name}</h2>
                  <p className={`font-bold text-sm uppercase tracking-wide mb-6 ${featured ? "text-gold" : "text-muted"}`}>
                    {hours}
                  </p>
                  <div className="text-5xl font-semibold mb-8">{price}</div>

                  <ul className="space-y-3 mb-10">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <span className={`font-black mt-0.5 ${featured ? "text-gold" : "text-coral"}`}>
                          &#9733;
                        </span>
                        <span className={featured ? "text-ivory/90" : "text-muted"}>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`block text-center font-semibold text-sm px-6 py-3 border-2 transition-all ${
                      featured
                        ? "bg-coral text-ivory border-ivory hover:bg-gold hover:text-ink hover:border-gold"
                        : "bg-ink text-ivory border-ink hover:bg-cobalt"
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

      {/* Note */}
      <section className="bg-ink text-ivory py-16 px-8 text-center">
        <FadeIn>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            All packages include delivery, setup, and breakdown. Travel fees may apply for locations outside the metro area. Contact us for custom quotes.
          </p>
        </FadeIn>
      </section>
    </>
  );
}
