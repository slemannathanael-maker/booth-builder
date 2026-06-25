import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const packages = [
  {
    name: "The Quick Snap",
    duration: "2 Hours",
    price: "$499",
    color: "bg-blue-light",
    accentColor: "text-blue",
    borderColor: "border-blue",
    badgeColor: "bg-blue text-white",
    popular: false,
    features: [
      "2-hour booth rental",
      "Unlimited photo sessions",
      "Instant printed photos",
      "Digital copies via text/email",
      "20+ fun props included",
      "Professional attendant on-site",
      "Online gallery for 30 days",
    ],
  },
  {
    name: "The Good Times",
    duration: "4 Hours",
    price: "$799",
    color: "bg-pink-light",
    accentColor: "text-pink",
    borderColor: "border-pink",
    badgeColor: "bg-pink text-white",
    popular: true,
    features: [
      "4-hour booth rental",
      "Unlimited photo sessions",
      "Instant printed photos",
      "Digital copies via text/email",
      "40+ fun props included",
      "Professional attendant on-site",
      "Custom photo frame design",
      "Online gallery for 60 days",
      "Social media sharing station",
    ],
  },
  {
    name: "The Full Party",
    duration: "6 Hours",
    price: "$1,099",
    color: "bg-yellow-light",
    accentColor: "text-orange",
    borderColor: "border-yellow",
    badgeColor: "bg-yellow text-ink",
    popular: false,
    features: [
      "6-hour booth rental",
      "Unlimited photo sessions",
      "Instant printed photos (2 per session)",
      "Digital copies via text/email",
      "60+ fun props included",
      "Professional attendant on-site",
      "Custom photo frame design",
      "Online gallery for 90 days",
      "Social media sharing station",
      "GIF and boomerang mode",
      "Custom branded overlay",
      "Same-day video highlight reel",
    ],
  },
];

const faqs = [
  {
    q: "How far in advance do I need to book?",
    a: "We recommend booking at least 2 to 4 weeks in advance, especially for weekends and peak event seasons. That said, we always try to accommodate last-minute requests, so reach out and we will do our best.",
  },
  {
    q: "What is included in setup and teardown?",
    a: "Everything. Our team arrives 60 to 90 minutes before your event start time to set up the booth, test the equipment, and make sure everything looks great. We also handle full teardown at the end of your rental period.",
  },
  {
    q: "Can I customize the photo prints?",
    a: "Absolutely. The Good Times and The Full Party packages include a custom photo frame design. We work with you before the event to match your theme, colors, and any text or logos you want on each print.",
  },
  {
    q: "What if the booth has a technical issue during my event?",
    a: "Our attendant is on-site the entire time and trained to handle any technical issues quickly. In the rare event of a major problem, we will extend your rental time or provide a partial refund.",
  },
  {
    q: "How many people can fit in the photo booth?",
    a: "Our open-air booth style comfortably fits 4 to 8 people per shot. Squeeze in the whole table or just grab a couple of friends. There is no limit on creativity.",
  },
  {
    q: "Do you travel outside the local area?",
    a: "Yes! We serve events within a 100-mile radius. For events further out, a travel fee may apply. Contact us with your event location for a custom quote.",
  },
];

export default function PricingPage() {
  return (
    <main className="flex-1">
      {/* Header */}
      <section className="bg-pink py-16 md:py-20 px-6 md:px-10 text-center relative overflow-hidden">
        <div
          className="absolute -left-20 -top-20 w-64 h-64 rounded-full bg-yellow/30 animate-spin"
          style={{ animationDuration: '20s' }}
        />
        <FadeIn>
          <p className="text-yellow font-black uppercase tracking-widest text-sm mb-3">Simple Pricing</p>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4">
            Pick Your Package
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            No hidden fees. No confusing add-ons. Just great photo booth fun at a price that makes sense.
          </p>
        </FadeIn>
      </section>

      {/* Packages */}
      <section className="py-16 md:py-24 px-6 md:px-10 bg-surface">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {packages.map((pkg, i) => (
            <FadeIn key={pkg.name} delay={i * 100}>
              <div className={`${pkg.color} border-2 ${pkg.borderColor} rounded-3xl p-8 relative flex flex-col h-full hover:scale-[1.03] hover:-translate-y-2 transition-all duration-300${pkg.popular ? ' hover:shadow-2xl' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-pink text-white font-black text-xs px-4 py-2 rounded-full uppercase tracking-wide shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <span className={`${pkg.badgeColor} font-black text-xs px-3 py-1 rounded-full uppercase tracking-wide`}>
                    {pkg.duration}
                  </span>
                  <h2 className={`text-2xl font-black text-ink mt-4 mb-1`}>{pkg.name}</h2>
                  <p className={`text-5xl font-black ${pkg.accentColor} mt-2`}>
                    {pkg.price}
                  </p>
                  <p className="text-muted text-sm">flat rate, all-inclusive</p>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                      <span className="text-pink font-black mt-0.5">+</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="bg-ink text-white font-black text-center py-3 rounded-xl hover:bg-ink/80 transition-colors block"
                >
                  Book This Package
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center mt-10">
          <p className="text-muted text-sm">
            Need something custom? <Link href="/contact" className="text-pink font-bold hover:underline">Contact us</Link> and we will build a package around your event.
          </p>
        </FadeIn>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24 px-6 md:px-10 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-black text-ink text-center mb-2">
              Got questions?
            </h2>
            <p className="text-muted text-center mb-12 text-lg">Here are the ones we hear most often.</p>
          </FadeIn>
          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div className="bg-surface border border-border rounded-2xl p-6">
                  <h3 className="font-black text-ink text-lg mb-2">{faq.q}</h3>
                  <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 md:px-10 bg-pink text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to lock in your date?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">
            Availability goes fast. Reach out now and let us make your event unforgettable.
          </p>
          <Link
            href="/contact"
            className="bg-yellow text-ink font-black text-xl px-10 py-4 rounded-2xl hover:bg-yellow/90 hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-xl inline-block"
          >
            Get In Touch
          </Link>
        </FadeIn>
      </section>
    </main>
  );
}
