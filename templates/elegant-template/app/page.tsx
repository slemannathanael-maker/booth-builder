import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const showcasePanels = [
  {
    id: "1653578759971-1bdca77af2e9",
    photoLeft: true,
    label: "WEDDINGS",
    description: "From ceremony to reception, a booth that matches your aesthetic.",
  },
  {
    id: "1606216769783-a7dbe227a17f",
    photoLeft: false,
    label: "CORPORATE GALAS",
    description: "Branded, polished, and seamlessly integrated into your event.",
  },
  {
    id: "1543132220-e7fef0b974e7",
    photoLeft: true,
    label: "PRIVATE EVENTS",
    description: "Birthdays, anniversaries, and celebrations that deserve more.",
  },
];

const services = [
  {
    number: "01",
    heading: "Bespoke Backdrops",
    description: "Custom built around your color palette and event aesthetic.",
  },
  {
    number: "02",
    heading: "Instant Film Prints",
    description: "Premium paper, custom overlays, taken home the same night.",
  },
  {
    number: "03",
    heading: "Digital Archive",
    description: "Full-resolution gallery delivered to a private link within hours.",
  },
];

const galleryPhotos = [
  { id: "1623344106769-2c464a579b15", alt: "Photo booth moment" },
  { id: "1746587224861-521244472226", alt: "Guests enjoying the photo booth" },
  { id: "1597771852010-7a7151a877c8", alt: "Elegant photo booth setup" },
  { id: "1621374798732-33cc0c4a6f1b", alt: "Gala event photography" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ animation: "heroZoom 20s ease-in-out infinite alternate" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1572288012187-7b1bea5b307e?auto=format&fit=crop&w=2000&q=80"
            alt="Elegant event atmosphere"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative z-10 flex flex-col items-center px-6 max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-6">
            Bespoke Photo Booth Experiences
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-warm font-normal leading-tight mb-6">
            THE ART OF
            <br />
            THE MOMENT
          </h1>
          <div className="w-24 h-px bg-champagne mb-6" />
          <p className="text-warm/80 text-lg mb-10 max-w-md leading-relaxed">
            Bespoke photo booth experiences for weddings, galas, and private events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-champagne text-ink text-sm tracking-widest uppercase hover:bg-champagne/80 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 font-medium"
            >
              Book an Event
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 border border-warm/50 text-warm text-sm tracking-widest uppercase hover:border-warm hover:bg-warm/10 transition-colors"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <FadeIn direction="up" className="max-w-2xl mx-auto text-center">
          <p className="font-display text-3xl md:text-4xl italic text-ink leading-snug">
            &ldquo;Every great event deserves a moment worth keeping.&rdquo;
          </p>
        </FadeIn>
      </section>

      <section className="flex flex-col">
        {showcasePanels.map((panel) => (
          <div key={panel.id} className={`flex flex-col md:flex-row md:h-[420px] group overflow-hidden ${panel.photoLeft ? "" : "md:flex-row-reverse"}`}>
            <div className="relative w-full md:w-[60%] h-[260px] md:h-auto">
              <Image
                src={`https://images.unsplash.com/photo-${panel.id}?auto=format&fit=crop&w=1200&q=80`}
                alt={panel.label}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
              />
            </div>
            <div className="w-full md:w-[40%] bg-warm flex items-center justify-center px-6 md:px-12 py-10 md:py-0">
              <FadeIn direction={panel.photoLeft ? "right" : "left"} className="text-center md:text-left">
                <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-3">
                  {panel.label}
                </p>
                <p className="font-display text-2xl text-ink leading-snug">
                  {panel.description}
                </p>
              </FadeIn>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="up" className="mb-16 text-center">
            <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-3">
              What We Offer
            </p>
            <h2 className="font-display text-4xl text-ink">Our Services</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-border">
            {services.map((service, i) => (
              <FadeIn key={service.number} direction="up" delay={i * 120} className="group pt-6 pb-8 px-8 md:px-10">
                <div className="border-t border-border hover:border-champagne transition-colors duration-300 mb-6" />
                <p className="text-xs text-muted tracking-widest mb-4 group-hover:text-champagne transition-colors">{service.number}</p>
                <h3 className="font-display text-xl text-ink mb-3">{service.heading}</h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-2 px-2 bg-warm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {galleryPhotos.map((photo) => (
            <div key={photo.id} className="relative h-[200px] md:h-[300px] overflow-hidden hover:scale-105 hover:brightness-110 transition-all duration-500">
              <Image
                src={`https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=800&q=80`}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-champagne-light py-24 px-6">
        <FadeIn direction="up" className="max-w-2xl mx-auto text-center">
          <blockquote className="hover:scale-[1.01] transition-transform duration-500">
            <p className="font-display text-3xl md:text-4xl italic text-ink leading-snug mb-8">
              &ldquo;The booth became the most-talked about part of our reception. Every guest left with a print they actually kept.&rdquo;
            </p>
            <p className="text-sm tracking-widest uppercase text-muted">
              Sarah &amp; James, The Grand Venue
            </p>
          </blockquote>
        </FadeIn>
      </section>

      <section className="bg-charcoal py-24 px-6 text-center">
        <FadeIn direction="up">
          <p className="font-display text-3xl md:text-4xl text-warm mb-8">
            Your event. Perfectly framed.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-champagne text-ink text-sm tracking-widest uppercase hover:bg-champagne/80 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 font-medium"
          >
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
