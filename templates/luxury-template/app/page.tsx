import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        {/* Animated photo background */}
        <div
          className="absolute inset-0"
          style={{ animation: "slowZoom 24s ease-in-out infinite alternate" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1687087172783-3a9f16246579"
            alt="Elegant private event atmosphere"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="100vw"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-jet/70" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-4xl mx-auto">
          <FadeIn delay={0}>
            <p className="text-xs tracking-[0.35em] uppercase text-gold mb-8">
              Private Photo Booth Experiences
            </p>
          </FadeIn>

          <FadeIn delay={150}>
            <h1 className="font-display text-6xl md:text-8xl italic text-ivory font-normal leading-tight mb-8">
              An evening worth remembering.
            </h1>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="h-px w-16 bg-gold mx-auto mb-8" />
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-ivory/60 text-sm tracking-widest uppercase mb-12">
              Bespoke. Curated. Considered.
            </p>
          </FadeIn>

          <FadeIn delay={500}>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link
                href="/contact"
                className="border border-gold text-gold text-xs tracking-widest uppercase px-8 py-3.5 hover:bg-gold hover:text-jet transition-all"
              >
                Enquire Now
              </Link>
              <Link
                href="/gallery"
                className="text-xs tracking-widest uppercase text-muted hover:text-ivory transition-colors px-8 py-3.5"
              >
                View Gallery
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="h-12 w-px bg-gold/50 mx-auto animate-pulse" />
        </div>
      </section>

      {/* 2. INTRO STATEMENT */}
      <section className="bg-dark py-24 md:py-32 px-8 md:px-16">
        <div className="max-w-5xl mx-auto flex">
          {/* Gold vertical rule */}
          <div className="w-px bg-gold/40 hidden md:block mr-12 self-stretch flex-shrink-0" />

          {/* Text */}
          <FadeIn className="flex-1" direction="right">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-6">
              Our philosophy
            </p>
            <h2 className="font-display text-3xl md:text-4xl italic text-ivory font-normal leading-snug mb-6">
              We build photo booth experiences that belong in the room, not at the back of it.
            </h2>
            <p className="text-sm text-muted leading-relaxed max-w-lg">
              Each engagement is designed in concert with the venue, the occasion, and the host. Nothing is standard. Nothing is afterthought.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 3A. SHOWCASE PANEL A: Photo left, text right */}
      <section className="flex flex-col md:flex-row md:h-[520px]">
        {/* Photo */}
        <div className="relative flex-1 min-h-[280px] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1768508950243-16fd93e88d7f"
            alt="Elegant venue setting"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="50vw"
          />
        </div>

        {/* Text */}
        <div className="flex-1 bg-dark flex items-center px-10 md:px-16 py-16">
          <FadeIn direction="left">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-5">
              The setting
            </p>
            <h3 className="font-display text-3xl md:text-4xl italic text-ivory font-normal leading-snug mb-5">
              Designed for your venue.
            </h3>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              We study the room before we arrive. Dimensions, lighting, flow: our setup integrates as an architectural element, not a feature. Guests encounter it as they would a work of art.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 3B. SHOWCASE PANEL B: Text left, photo right */}
      <section className="flex flex-col-reverse md:flex-row md:h-[520px]">
        {/* Text */}
        <div className="flex-1 bg-charcoal flex items-center px-10 md:px-16 py-16 min-h-0">
          <FadeIn direction="right">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-5">
              The occasion
            </p>
            <h3 className="font-display text-3xl md:text-4xl italic text-ivory font-normal leading-snug mb-5">
              Built for the evening.
            </h3>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              A gala demands something different from a private dinner. We calibrate every element, from the lighting and print finish to the archive format, to the specific weight of the night.
            </p>
          </FadeIn>
        </div>

        {/* Photo */}
        <div className="relative flex-1 min-h-[280px] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1772127822525-7eda37383b9f"
            alt="Refined evening event"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="50vw"
          />
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="bg-jet py-24 md:py-32 px-8 md:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">What we offer</p>
            <h2 className="font-display text-3xl italic text-ivory font-normal">Our services</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Service I */}
            <FadeIn delay={0} className="md:border-r border-border px-0 md:pr-10 pb-10 md:pb-0">
              <div className="h-px w-10 bg-gold/40 mb-8" />
              <p className="font-display text-gold text-sm italic mb-3">I.</p>
              <h3 className="font-display text-2xl italic text-ivory font-normal mb-4">The Booth</h3>
              <p className="text-sm text-muted leading-relaxed">
                A purpose-built enclosure of brushed metal and dark linen, scaled to the occasion. Fully staffed. Completely silent in operation.
              </p>
            </FadeIn>

            {/* Service II */}
            <FadeIn delay={100} className="md:border-r border-border border-t md:border-t-0 pt-10 md:pt-0 px-0 md:px-10 pb-10 md:pb-0">
              <div className="h-px w-10 bg-gold/40 mb-8" />
              <p className="font-display text-gold text-sm italic mb-3">II.</p>
              <h3 className="font-display text-2xl italic text-ivory font-normal mb-4">The Prints</h3>
              <p className="text-sm text-muted leading-relaxed">
                Archival-quality prints delivered to guests within two minutes, finished on cotton-fibre paper with a matte coating. Each one signed and dated.
              </p>
            </FadeIn>

            {/* Service III */}
            <FadeIn delay={200} className="border-t md:border-t-0 pt-10 md:pt-0 px-0 md:pl-10">
              <div className="h-px w-10 bg-gold/40 mb-8" />
              <p className="font-display text-gold text-sm italic mb-3">III.</p>
              <h3 className="font-display text-2xl italic text-ivory font-normal mb-4">The Archive</h3>
              <p className="text-sm text-muted leading-relaxed">
                A private digital gallery delivered to the host within 48 hours. Full-resolution, fully retouched, organised by table or time.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. GALLERY STRIP */}
      <section className="grid grid-cols-2 md:grid-cols-4 overflow-hidden">
        {[
          { id: "1742991106935-eaec5df86ae1", alt: "Gallery image one" },
          { id: "1764255510960-deee566a91f0", alt: "Gallery image two" },
          { id: "1582510870942-6b1b57c94992", alt: "Gallery image three" },
          { id: "1768508948276-89dbbd918977", alt: "Gallery image four" },
        ].map((photo) => (
          <div
            key={photo.id}
            className="relative h-[200px] md:h-[360px]"
          >
            <Image
              src={`https://images.unsplash.com/photo-${photo.id}`}
              alt={photo.alt}
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              sizes="25vw"
              className="hover:brightness-110 transition-all duration-700"
            />
          </div>
        ))}
      </section>

      {/* 6. TESTIMONIAL */}
      <section className="bg-dark py-24 md:py-32 px-8 md:px-16">
        <FadeIn className="max-w-3xl mx-auto text-center">
          <p className="font-display text-6xl text-gold/40 leading-none mb-4">&ldquo;</p>
          <blockquote className="font-display text-2xl md:text-3xl italic text-ivory font-normal leading-snug mb-8">
            From the moment they arrived, we knew the evening was in the right hands. Our guests spoke about it for weeks.
          </blockquote>
          <p className="text-xs tracking-[0.25em] uppercase text-muted">
            Lady H., Private Gala, London
          </p>
        </FadeIn>
      </section>

      {/* 7. CTA */}
      <section className="bg-charcoal py-24 md:py-32 px-8 md:px-16">
        <FadeIn className="max-w-2xl mx-auto text-center">
          <div className="gold-rule mb-12">
            <span className="text-gold text-xs">◆</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl italic text-ivory font-normal mb-10">
            Reserve your evening.
          </h2>
          <Link
            href="/contact"
            className="inline-block border border-gold text-gold text-xs tracking-widest uppercase px-10 py-4 hover:bg-gold hover:text-jet transition-all"
          >
            Enquire Now
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
