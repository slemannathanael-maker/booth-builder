import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          style={{ animation: 'vintageZoom 25s ease-in-out infinite alternate' }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1578376706507-35e6dd7af19c"
            alt="Vintage photo booth scene"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-brown/60" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
          <FadeIn direction="up">
            <h2 className="font-display text-5xl md:text-7xl font-black italic leading-tight tracking-wide">
              Where Every Click<br />Tells a Story
            </h2>
            <div className="flex items-center gap-3 max-w-xs mx-auto my-6">
              <div className="h-px flex-1 bg-gold/60" />
              <span className="text-gold/60 text-xs">◆</span>
              <div className="h-px flex-1 bg-gold/60" />
            </div>
            <p className="text-lg text-white/80 font-light max-w-xl mx-auto">
              Handcrafted photo booth rentals with a timeless touch.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="inline-block border-2 border-white text-white px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-white hover:text-brown transition-colors duration-300 hover:scale-105 active:scale-95"
              >
                View Packages
              </Link>
              <Link
                href="/contact"
                className="inline-block border-2 border-gold text-gold px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold hover:text-brown transition-colors duration-300 hover:scale-105 active:scale-95"
              >
                Book Now
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The Experience */}
      <section className="bg-cream py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">The Experience</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brown mb-12">What We Bring</h2>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="flex items-start gap-6 text-left py-8 group">
              <div className="font-display text-5xl font-black text-gold/40 leading-none select-none w-12 shrink-0 text-center group-hover:text-gold transition-colors duration-300">I</div>
              <div>
                <h3 className="font-display text-xl font-bold text-brown mb-2">The Booth</h3>
                <p className="text-warm-gray leading-relaxed">A custom setup styled to match your event&#39;s era.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-w-xs mx-auto">
              <div className="h-px flex-1 bg-border" />
              <span className="text-border text-xs">◆</span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="flex items-start gap-6 text-left py-8 group">
              <div className="font-display text-5xl font-black text-gold/40 leading-none select-none w-12 shrink-0 text-center group-hover:text-gold transition-colors duration-300">II</div>
              <div>
                <h3 className="font-display text-xl font-bold text-brown mb-2">The Prints</h3>
                <p className="text-warm-gray leading-relaxed">Instant 4x6 film-style prints with custom vintage borders and overlays.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 max-w-xs mx-auto">
              <div className="h-px flex-1 bg-border" />
              <span className="text-border text-xs">◆</span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="flex items-start gap-6 text-left py-8 group">
              <div className="font-display text-5xl font-black text-gold/40 leading-none select-none w-12 shrink-0 text-center group-hover:text-gold transition-colors duration-300">III</div>
              <div>
                <h3 className="font-display text-xl font-bold text-brown mb-2">The Gallery</h3>
                <p className="text-warm-gray leading-relaxed">Every shot preserved in a private digital archive, yours to keep forever.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="flex flex-col md:flex-row">
        <div className="relative flex-1 h-64">
          <Image
            src="https://images.unsplash.com/photo-1583258919354-95996dcc7ea2"
            alt="Photo booth guests laughing"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative flex-1 h-64">
          <Image
            src="https://images.unsplash.com/photo-1762449871048-9e9232cc6990"
            alt="Vintage photo booth setup"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative flex-1 h-64">
          <Image
            src="https://images.unsplash.com/photo-1779614710015-0cc3f428113f"
            alt="Film strip photo prints"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Events We Serve */}
      <section className="bg-brown py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-gold/70 mb-4">Events We Serve</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-12">Made for Every Occasion</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { numeral: "I", title: "Weddings", desc: "Timeless keepsakes that give your guests a piece of the celebration to take home." },
              { numeral: "II", title: "Corporate Events", desc: "On-brand photo experiences that energize your team and impress your clients." },
              { numeral: "III", title: "Milestone Birthdays", desc: "Mark the moment with prints that feel as special as the occasion itself." },
              { numeral: "IV", title: "Private Parties", desc: "From intimate gatherings to lively soirees, we bring the fun and the film." },
            ].map((item) => (
              <FadeIn key={item.numeral} direction="up">
                <div className="border border-gold/30 p-6 text-left h-full hover:-translate-y-1 hover:border-gold/60 transition-all duration-300">
                  <div className="font-display text-3xl font-black text-gold/40 mb-3">{item.numeral}</div>
                  <h3 className="font-display text-lg font-bold text-cream mb-2">{item.title}</h3>
                  <p className="text-cream/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-parchment py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <div className="flex items-center gap-3 max-w-xs mx-auto mb-8">
              <div className="h-px flex-1 bg-brown/20" />
              <span className="text-brown/20 text-xs">◆</span>
              <div className="h-px flex-1 bg-brown/20" />
            </div>
            <blockquote className="font-display text-2xl md:text-3xl italic font-medium text-brown leading-relaxed">
              &ldquo;It felt like stepping into another era. Our guests could not stop talking about the prints.&rdquo;
            </blockquote>
            <p className="mt-6 text-xs tracking-[0.2em] uppercase text-warm-gray font-semibold">
              The Hartley Wedding, 2024
            </p>
            <div className="flex items-center gap-3 max-w-xs mx-auto mt-8">
              <div className="h-px flex-1 bg-brown/20" />
              <span className="text-brown/20 text-xs">◆</span>
              <div className="h-px flex-1 bg-brown/20" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-cream py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-2 text-center">From Our Gallery</p>
            <h2 className="font-display text-3xl font-bold text-brown mb-8 text-center">Captured Moments</h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "1767976517439-695377970a0c", alt: "Couple in vintage photo booth" },
              { id: "1601891023793-0211514059ea", alt: "Friends posing with vintage props" },
              { id: "1771681642922-41dd9128474a", alt: "Wedding party photo booth strip" },
              { id: "1767976517374-3a917cc30dea", alt: "Vintage photo booth candid" },
            ].map((photo) => (
              <div key={photo.id} className="relative h-64 overflow-hidden">
                <Image
                  src={`https://images.unsplash.com/photo-${photo.id}`}
                  alt={photo.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/gallery"
              className="inline-block border-2 border-brown text-brown px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-brown hover:text-cream transition-colors duration-300 hover:scale-105 active:scale-95"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brown py-20 px-4 text-center">
        <FadeIn>
          <p className="text-xs tracking-[0.3em] uppercase text-gold/70 mb-4">Ready to Begin?</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">Book Your Booth</h2>
          <p className="text-cream/60 max-w-md mx-auto mb-8">
            Reach out to check availability and reserve your date. We would love to be part of your story.
          </p>
          <Link
            href="/contact"
            className="inline-block border-2 border-gold text-gold px-10 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold hover:text-brown transition-colors duration-300 hover:scale-105 active:scale-95"
          >
            Get in Touch
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
