import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-blush/30 min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <FadeIn direction="left">
              <div className="flex flex-col gap-8">
                <span className="text-sage text-2xl">✦</span>
                <h1 className="font-display italic text-6xl md:text-8xl text-ink leading-tight">
                  Every moment, beautifully captured.
                </h1>
                <p className="text-muted text-lg leading-relaxed max-w-md">
                  Dreamy photo booth experiences for weddings and celebrations. Soft prints, lasting memories.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="bg-sage text-cream text-sm tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-sage-dark transition-all duration-300 text-center"
                  >
                    Book Your Date
                  </Link>
                  <Link
                    href="/gallery"
                    className="border-2 border-sage text-sage-dark text-sm tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-sage hover:text-cream transition-all duration-300 text-center"
                  >
                    View Gallery
                  </Link>
                </div>
              </div>
            </FadeIn>
            {/* Right */}
            <FadeIn direction="right" delay={150}>
              <div className="flex justify-center">
                <div className="relative h-[600px] w-full max-w-sm rotate-1 shadow-[8px_8px_0px_#F2C4CE] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1582510870942-6b1b57c94992"
                    alt="Beautiful wedding photo booth moment"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Tags row */}
          <FadeIn delay={300}>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-16">
              {["Weddings", "Engagements", "Baby Showers", "Garden Parties", "Elopements"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-sage text-sage-dark bg-sage/10 px-4 py-1.5 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Soft divider */}
      <div className="relative h-px bg-border my-0">
        <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-rose text-sm bg-cream px-3">
          ✦
        </span>
      </div>

      {/* Statement section */}
      <section className="bg-cream py-28">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <p className="text-sage text-xs tracking-widest uppercase mb-6">Why couples choose Bloom</p>
            <h2 className="font-display italic text-4xl md:text-5xl text-ink font-normal leading-tight mb-8">
              We believe every love story deserves a beautiful frame.
            </h2>
            <p className="text-muted text-lg leading-relaxed mx-auto max-w-xl">
              Every glance, every laugh, every quiet moment between two people in love.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* Services */}
      <section className="bg-sage/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🌸", title: "Custom Booth Design", desc: "Styled to match your event, down to the last detail." },
              { icon: "📸", title: "Film + Digital Prints", desc: "Instant prints to take home. Full digital gallery within 48 hours." },
              { icon: "🎞️", title: "Full Gallery Delivery", desc: "Beautifully edited photos in a private gallery, ready to share." },
            ].map((service, i) => (
              <FadeIn key={service.title} delay={i * 100}>
                <div className="rounded-2xl bg-white border border-sage/30 p-8 hover:shadow-lg hover:border-sage transition-all duration-300 h-full">
                  <div className="text-4xl mb-6">{service.icon}</div>
                  <h3 className="font-display italic text-xl text-ink mb-4">{service.title}</h3>
                  <p className="text-muted leading-relaxed">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed photo strip */}
      <div className="flex h-[360px] overflow-hidden">
        {[
          { id: "1623344106769-2c464a579b15", alt: "Wedding celebration" },
          { id: "1621374798732-33cc0c4a6f1b", alt: "Romantic portrait" },
          { id: "1582510871461-27ff4aafa053", alt: "Photo booth fun" },
        ].map((photo) => (
          <div key={photo.id} className="relative flex-1">
            <Image
              src={`https://images.unsplash.com/photo-${photo.id}`}
              alt={photo.alt}
              fill
              className="object-cover brightness-105 saturate-110"
              sizes="33vw"
            />
          </div>
        ))}
      </div>

      {/* Gallery preview */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-center text-sage text-xs tracking-widest uppercase mb-12">A glimpse into our world</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: "1778641603107-850c6a5f66c0", alt: "Gallery photo 1" },
              { id: "1739523915726-11090b742006", alt: "Gallery photo 2" },
              { id: "1764255510960-deee566a91f0", alt: "Gallery photo 3" },
              { id: "1768508950243-16fd93e88d7f", alt: "Gallery photo 4" },
            ].map((photo, i) => (
              <FadeIn key={photo.id} delay={i * 80}>
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <Image
                    src={`https://images.unsplash.com/photo-${photo.id}`}
                    alt={photo.alt}
                    fill
                    className="object-cover hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-sage/10 py-24">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="text-sage text-3xl mb-8">✦ ✦ ✦</div>
            <blockquote className="font-display italic text-3xl text-sage-dark font-normal leading-snug mb-8">
              "Our guests absolutely loved the Bloom booth. It felt like it was made for our wedding."
            </blockquote>
            <p className="text-ink/60 text-sm tracking-widest uppercase">Sophia and James, June 2024</p>
            <div className="text-sage text-3xl mt-8">✦ ✦ ✦</div>
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="bg-sage-dark text-cream py-24">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="font-display italic text-5xl font-normal mb-6">Ready to bloom?</h2>
            <p className="text-cream/80 text-lg leading-relaxed mb-10">
              Tell us about your day. We will take care of the rest.
            </p>
            <Link
              href="/contact"
              className="border border-cream text-cream text-sm tracking-widest uppercase px-10 py-4 rounded-full hover:bg-cream hover:text-sage-dark transition-all duration-300 inline-block"
            >
              Get in Touch
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
