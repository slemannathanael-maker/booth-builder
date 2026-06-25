import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const occasions = [
  {
    num: "01",
    label: "WEDDINGS",
    tagline: "A frame for your forever",
    id: "1763236606697-01190f65d493",
  },
  {
    num: "02",
    label: "PROMS & GALAS",
    tagline: "The night everyone remembers",
    id: "1666950948031-18691c4a80af",
  },
  {
    num: "03",
    label: "CORPORATE EVENTS",
    tagline: "Branded moments that stick",
    id: "1727764894973-28e7283a600c",
  },
  {
    num: "04",
    label: "BIRTHDAY CELEBRATIONS",
    tagline: "Every age deserves a frame",
    id: "1761973193217-4908920fcad5",
  },
];

const features = [
  { num: "01", heading: "Hassle-free coordination", body: "We provide insurance documentation, vendor forms, and liaise with your venue so nothing falls through the cracks." },
  { num: "02", heading: "Custom branded prints", body: "Every print is tailored to your event with your colors, logo, and theme. Guests take home a keepsake they will actually keep." },
  { num: "03", heading: "Same-night digital gallery", body: "Every shot uploaded to a shareable link so guests can access photos before the night is even over." },
];

const galleryPreview = [
  "1779974797057-e10cb9afb336",
  "1598658896948-0b31b21f14c8",
];

export default function HomePage() {
  return (
    <>
      {/* Full-screen hero */}
      <section className="relative h-[100svh] min-h-[640px] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={`${UNSPLASH}1525921429624-479b6a26d84d?w=1800&h=1200&fit=crop&q=85`}
            alt="Graduation ceremony"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-deep/70 via-purple-deep/50 to-purple-deep/80" />
        </div>

        <div className="relative z-10 text-center px-6">
          <FadeIn direction="none" delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-8">
              Photo Booth Experiences
            </p>
            <h1 className="font-display text-5xl sm:text-7xl md:text-[90px] lg:text-[110px] font-bold text-white leading-[0.88] tracking-tight mb-4">
              CROWN
            </h1>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-gold" />
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-bold italic text-gold">&amp;</span>
              <div className="h-px w-12 bg-gold" />
            </div>
            <h1 className="font-display text-5xl sm:text-7xl md:text-[90px] lg:text-[110px] font-bold text-white leading-[0.88] tracking-tight mb-10">
              FRAME
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block bg-gold text-ink px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Book Your Event
              </Link>
              <Link
                href="/gallery"
                className="inline-block border border-white/60 text-white px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:border-white hover:bg-white/10 transition-colors"
              >
                View Gallery
              </Link>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40">
          <div className="w-px h-10 bg-white/30" />
          <p className="text-xs font-medium uppercase tracking-widest">Scroll</p>
        </div>
      </section>

      {/* Intro statement */}
      <section className="py-16 px-6 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-5">Every moment deserves a frame.</p>
            <p className="font-display text-2xl md:text-4xl font-medium text-ink leading-[1.3] tracking-tight">
              We partner with couples, planners, schools, and companies to bring a professional photo booth to any occasion worth celebrating.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Numbered occasions */}
      <section className="py-16 px-6 bg-mist border-b border-border">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">Events We Cover</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">Every occasion.<br />One booth.</h2>
          </FadeIn>

          <div className="border-t border-border">
            {occasions.map(({ num, label, tagline, id }, i) => (
              <FadeIn key={num} delay={i * 60} direction="none">
                <div className="group border-b border-border py-6 md:py-7 flex items-center gap-6 md:gap-10 cursor-default hover:bg-purple-light/40 transition-colors px-4 -mx-4">
                  <span className="font-display text-xs font-semibold text-gold tracking-wider flex-shrink-0 w-8">
                    [{num}]
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-ink leading-none tracking-tight">
                      {label}
                    </p>
                    <p className="text-sm text-muted mt-1.5 hidden sm:block">{tagline}</p>
                  </div>
                  <p className="text-xs text-muted sm:hidden flex-shrink-0 max-w-[80px] text-right leading-snug">{tagline}</p>
                  <div className="relative overflow-hidden flex-shrink-0 h-14 md:h-20 transition-all duration-500 ease-out w-0 group-hover:w-20 md:group-hover:w-28">
                    <Image
                      src={`${UNSPLASH}${id}?w=280&h=200&fit=crop&q=80`}
                      alt={label}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <svg className="w-4 h-4 text-muted group-hover:text-purple flex-shrink-0 transition-colors duration-300" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Split section */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[500px] lg:h-auto min-h-[500px]">
            <Image
              src={`${UNSPLASH}1762918397943-52319c1cebf3?w=900&h=900&fit=crop&q=80`}
              alt="Photo booth setup at an event"
              fill
              className="object-cover"
            />
          </div>
          <div className="px-10 py-16 lg:px-16 flex flex-col justify-center bg-mist">
            <FadeIn direction="right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-6">How We Work</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-10 leading-tight">
                Seamless from<br />setup to last dance.
              </h2>
              <div className="space-y-7">
                {features.map(({ num, heading, body }) => (
                  <div key={num} className="flex gap-6 border-t border-border pt-6">
                    <span className="font-display text-3xl font-bold text-border leading-none flex-shrink-0 select-none">{num}</span>
                    <div>
                      <h3 className="font-semibold text-ink mb-1.5">{heading}</h3>
                      <p className="text-sm text-slate leading-relaxed">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/pricing"
                className="inline-block mt-10 border border-ink text-ink text-xs font-semibold uppercase tracking-widest px-7 py-3.5 hover:bg-ink hover:text-white transition-colors"
              >
                See Packages
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="py-20 px-6 bg-mist border-b border-border">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">Recent Work</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
                Nights we<br />helped frame.
              </h2>
            </div>
            <Link href="/gallery" className="hidden md:inline-block text-xs font-semibold uppercase tracking-widest text-slate border-b border-slate pb-px hover:text-ink hover:border-ink transition-colors">
              Full Gallery
            </Link>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {galleryPreview.map((id, i) => (
              <FadeIn key={id} delay={i * 80} direction="none">
                <div className="relative overflow-hidden h-[380px]">
                  <Image
                    src={`${UNSPLASH}${id}?w=700&h=700&fit=crop&q=80`}
                    alt="Photo booth moment"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-6 md:hidden text-center">
            <Link href="/gallery" className="text-xs font-semibold uppercase tracking-widest text-slate border-b border-slate pb-px">
              Full Gallery
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-6 bg-purple-deep">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <span className="font-display text-7xl font-bold text-gold/40 leading-none block mb-4">&ldquo;</span>
            <blockquote className="font-display text-xl md:text-3xl font-medium italic text-white leading-snug mb-8">
              Our guests still talk about it. The booth was the centerpiece of the entire evening. Crown and Frame made the night feel like something out of a magazine.
            </blockquote>
            <p className="text-sm font-semibold text-gold/70 uppercase tracking-widest">Rivera Events, Lead Planner</p>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-white border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-6">Ready to Book?</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight tracking-tight mb-10">
              Your event deserves<br />
              <span className="italic text-purple">a frame.</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block bg-purple text-white px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-purple-deep transition-colors"
              >
                Book Your Booth
              </Link>
              <Link
                href="/pricing"
                className="inline-block border border-ink text-ink px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-ink hover:text-white transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
