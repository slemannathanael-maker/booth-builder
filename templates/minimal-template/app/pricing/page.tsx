import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "Essential",
    price: "$499",
    duration: "2 hours",
    featured: false,
    features: [
      "2 hours rental",
      "Digital photos",
      "Online gallery",
      "Setup included",
    ],
  },
  {
    name: "Studio",
    price: "$799",
    duration: "4 hours",
    featured: true,
    features: [
      "4 hours rental",
      "Digital photos",
      "Film prints",
      "Online gallery",
      "Attendant included",
      "Setup included",
    ],
  },
  {
    name: "Atelier",
    price: "$1,099",
    duration: "6 hours",
    featured: false,
    features: [
      "6 hours rental",
      "Digital photos",
      "Film prints",
      "Premium paper",
      "Two attendants",
      "Online gallery",
      "Priority delivery",
      "Setup included",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white px-8 py-24 border-b border-[#E0E0E0]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-[#0A0A0A]">Pricing</h1>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-white px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E0E0E0]">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 100}>
                <div
                  className={`px-8 py-8 ${pkg.featured ? "border-t-4 border-[#0A0A0A]" : ""}`}
                >
                  <p className="text-xs uppercase tracking-widest text-[#6B6B6B] mb-2">{pkg.duration}</p>
                  <h2 className="text-xl font-medium text-[#0A0A0A] mb-1">{pkg.name}</h2>
                  <p className="text-4xl font-bold text-[#0A0A0A] mb-8">{pkg.price}</p>
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#6B6B6B]">
                        <span className="text-[#0A0A0A] mt-0.5">&#10003;</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className={`inline-block px-6 py-3 text-xs uppercase tracking-widest transition-colors ${
                        pkg.featured
                          ? "bg-[#0A0A0A] text-white hover:bg-[#1A1A1A]"
                          : "border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                      }`}
                    >
                      Book {pkg.name}
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F7F7] py-16 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-[#6B6B6B] mb-2">Need a custom package?</p>
          <Link href="/contact" className="underline-hover text-xs uppercase tracking-widest text-[#0A0A0A]">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
