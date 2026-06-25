import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const services = [
  { icon: "✦", title: "Open-Air Booth", description: "A sleek, stationary setup that fits any venue. Guests walk up, strike a pose, and walk away with a print." },
  { icon: "◈", title: "Enclosed Booth", description: "The classic curtained booth experience. Step inside, pull the curtain, and let the fun begin." },
  { icon: "❋", title: "GIF + Slow-Mo", description: "Animated GIFs, boomerangs, and slow-motion video clips your guests will share all night." },
  { icon: "◎", title: "Instant Print Strips", description: "Classic 2x6 photo strips printed on the spot. Every guest walks away with a keepsake in hand." },
];

const steps = [
  { number: "01", title: "Book Your Date", description: "Fill out our inquiry form and lock in your date. We confirm within 24 hours." },
  { number: "02", title: "Design Your Strip", description: "Pick your backdrop, overlay layout, and prop selection with our team." },
  { number: "03", title: "We Set Up Early", description: "We arrive before your guests, set the booth up completely, and run a test print." },
  { number: "04", title: "Prints on the Night", description: "Guests step in, strike a pose, and walk away with a printed strip. No waiting." },
];

const galleryImages = [
  `${UNSPLASH}1638108413764-3ca5cefc242d?w=600&h=600&fit=crop&q=80`,
  `${UNSPLASH}1582510870942-6b1b57c94992?w=600&h=600&fit=crop&q=80`,
  `${UNSPLASH}1638403893944-15170f65a9fd?w=600&h=600&fit=crop&q=80`,
  `${UNSPLASH}1623344106769-2c464a579b15?w=600&h=600&fit=crop&q=80`,
  `${UNSPLASH}1738156684532-b79bfb589344?w=600&h=600&fit=crop&q=80`,
  `${UNSPLASH}1777670881319-d304133879fb?w=600&h=600&fit=crop&q=80`,
];

const packages = [
  {
    name: "Essential",
    tagline: "Everything you need",
    price: "$[Price]",
    features: ["3-hour rental", "Open-air booth", "Unlimited prints", "Digital gallery", "1 backdrop choice"],
    featured: false,
  },
  {
    name: "Beloved",
    tagline: "Our most popular",
    price: "$[Price]",
    features: ["5-hour rental", "Open-air or enclosed", "Unlimited prints", "Digital gallery + USB", "2 backdrop choices", "Custom overlay design", "Guest book add-on"],
    featured: true,
  },
  {
    name: "Signature",
    tagline: "The full experience",
    price: "$[Price]",
    features: ["All-day rental", "Booth of your choice", "Unlimited prints", "Digital gallery + USB", "Unlimited backdrops", "Custom overlay design", "Guest book + attendant", "Video messages"],
    featured: false,
  },
];

const testimonials = [
  {
    quote: "Every guest spent time in that booth and we have the most beautiful keepsakes.",
    author: "Emily and James",
    event: "Anniversary Gala, 2024",
  },
  {
    quote: "The setup was flawless, the attendant was so kind, and the photos came out stunning.",
    author: "Sophia and Marcus",
    event: "Birthday Celebration, 2024",
  },
  {
    quote: "Our guests are still talking about it months later. Absolutely unforgettable.",
    author: "Ava and Daniel",
    event: "Corporate Dinner, 2025",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex overflow-hidden">
        {/* Left panel — text */}
        <div className="relative z-10 w-full lg:w-[62%] flex flex-col justify-center bg-gradient-to-br from-ivory via-blush-light/50 to-cream pt-24 pb-16 px-8 lg:px-20">
          <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-blush/25 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-wood/15 blur-3xl pointer-events-none" />

          <div className="relative max-w-lg">
            <FadeIn direction="left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-5">
                Photo Booth Experiences
              </p>
            </FadeIn>
            <FadeIn direction="left" delay={100}>
              <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl text-dark-brown leading-tight mb-6">
                Every Moment,{" "}
                <span className="italic text-medium-brown">Made for</span>{" "}
                Remembering
              </h1>
            </FadeIn>
            <FadeIn direction="left" delay={200}>
              <p className="text-medium-brown text-lg leading-relaxed mb-10">
                A photo booth built for any occasion. Guests strike a pose, prints come out in seconds, and everyone leaves with something to keep.
              </p>
            </FadeIn>
            <FadeIn direction="left" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/pricing" className="bg-gold text-ivory px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200 text-center">
                  See Our Packages
                </Link>
                <Link href="/gallery" className="border border-dark-brown/30 text-dark-brown px-8 py-3.5 rounded-full text-sm font-medium hover:border-gold hover:text-gold transition-colors duration-200 text-center">
                  View Gallery
                </Link>
              </div>
            </FadeIn>
          </div>

        </div>

        {/* Right panel — balloon release photo, faded */}
        <div className="hidden lg:block lg:w-[38%] relative opacity-50">
          <Image
            src={`${UNSPLASH}1769230387364-8b0c2b63e18b?w=900&h=1600&fit=crop&crop=faces&q=80`}
            alt="Event celebration"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ivory/80 via-ivory/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/60 via-transparent to-cream/20" />
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">What We Offer</p>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-brown">Crafted for Your Day</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map(({ icon, title, description }, i) => (
              <FadeIn key={title} delay={i * 80}>
                <div className="bg-cream/60 rounded-2xl p-8 border border-blush/30 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 group h-full">
                  <span className="text-2xl text-gold block mb-4 group-hover:scale-110 transition-transform duration-200">{icon}</span>
                  <h3 className="font-serif text-xl text-dark-brown mb-3">{title}</h3>
                  <p className="text-sm text-medium-brown leading-relaxed">{description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-dark-brown relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">The Process</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory">How It Works</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ number, title, description }, i) => (
              <FadeIn key={number} delay={i * 100}>
                <div className="text-center px-4">
                  <p className="font-serif text-6xl text-gold/30 mb-3 leading-none">{number}</p>
                  <h3 className="font-serif text-xl text-ivory mb-3">{title}</h3>
                  <p className="text-sm text-ivory/50 leading-relaxed">{description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 px-6 bg-cream/40">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Our Work</p>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-brown">Moments We Have Captured</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {galleryImages.map((src, i) => (
              <FadeIn key={src} delay={i * 60}>
                <div className={`aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 ${
                  i % 3 !== 1 ? "border-2 border-blush/40 hover:border-gold/50" : ""
                }`}>
                  <div className="relative w-full h-full">
                    <Image src={src} alt="Event moment" fill className="object-cover" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="text-center">
            <Link href="/gallery" className="inline-block border border-dark-brown/30 text-dark-brown px-8 py-3.5 rounded-full text-sm hover:border-gold hover:text-gold transition-colors duration-200">
              View Full Gallery
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-blush-light/30 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Why Choose Us</p>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-brown mb-6 leading-snug">
              More than photos. A piece of your story.
            </h2>
            <p className="text-medium-brown leading-relaxed mb-8">
              We set up before guests arrive and stay all night. Everyone walks away with a printed strip they will actually keep.
            </p>
            <ul className="space-y-4">
              {[
                "Stationary booth, no roaming",
                "Printed strips in under 10 seconds",
                "Unlimited sessions for all your guests",
                "Full online gallery the morning after",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-medium-brown">
                  <span className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn direction="right">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border-2 border-blush/40 shadow-xl aspect-[4/5] relative">
                <Image
                  src={`${UNSPLASH}1529636798458-92182e662485?w=700&h=900&fit=crop&q=80`}
                  alt="Photo booth moment"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 w-44 h-44 animate-float">
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-ivory shadow-lg">
                  <Image
                    src={`${UNSPLASH}1553915632-175f60dd8e36?w=400&h=400&fit=crop&q=80`}
                    alt="Celebration detail"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Packages</p>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-brown">Perfect for Every Celebration</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {packages.map(({ name, tagline, price, features, featured }, i) => (
              <FadeIn key={name} delay={i * 100}>
                <div className={`rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                  featured
                    ? "bg-dark-brown text-ivory border-dark-brown md:scale-105 shadow-xl"
                    : "bg-cream/60 text-dark-brown border-blush/30 hover:border-gold/40"
                }`}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-1">{tagline}</p>
                  <h3 className={`font-serif text-3xl mb-2 ${featured ? "text-ivory" : "text-dark-brown"}`}>{name}</h3>
                  <p className={`text-4xl font-serif mb-8 ${featured ? "text-blush" : "text-medium-brown"}`}>{price}</p>
                  <ul className="space-y-3 mb-8">
                    {features.map((f) => (
                      <li key={f} className={`text-sm flex items-center gap-3 ${featured ? "text-ivory/80" : "text-medium-brown"}`}>
                        <span className="text-gold">✓</span>{f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/pricing"
                    className={`block text-center text-sm px-6 py-3 rounded-full transition-colors duration-200 ${
                      featured
                        ? "bg-gold text-ivory hover:bg-gold-dark"
                        : "border border-dark-brown/30 text-dark-brown hover:border-gold hover:text-gold"
                    }`}
                  >
                    Learn More
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gradient-to-br from-blush-light/40 via-ivory to-cream/60">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Testimonials</p>
            <h2 className="font-serif text-4xl md:text-5xl text-dark-brown">Love Notes</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ quote, author, event }, i) => (
              <FadeIn key={author} delay={i * 100}>
                <div className="bg-ivory rounded-2xl p-8 border border-blush/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <span className="text-4xl text-blush font-serif leading-none block mb-4">&ldquo;</span>
                  <p className="text-medium-brown text-sm leading-relaxed mb-6 italic">{quote}</p>
                  <div>
                    <p className="font-serif text-dark-brown text-sm">{author}</p>
                    <p className="text-xs text-gold mt-0.5">{event}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-28 px-6 bg-dark-brown text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <FadeIn className="relative z-10 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Ready to Book?</p>
          <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-6 leading-snug">
            Your celebration deserves a booth this good.
          </h2>
          <p className="text-ivory/60 text-lg mb-10">Dates fill up fast. Lock yours in.</p>
          <Link href="/contact" className="inline-block bg-gold text-ivory px-10 py-4 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200">
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
