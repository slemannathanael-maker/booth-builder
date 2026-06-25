import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      {/* HERO: Full cobalt */}
      <section className="bg-cobalt min-h-screen flex flex-col justify-center relative overflow-hidden">
        {/* Marquee top */}
        <div className="overflow-hidden py-4 border-b-2 border-gold/20 absolute top-0 left-0 right-0">
          <div
            className="flex whitespace-nowrap"
            style={{ animation: "marquee-bold 20s linear infinite" }}
          >
            <span className="text-gold/40 text-2xl md:text-5xl font-black mr-8">
              VIVA PHOTO BOOTHS &middot; BOLD &middot; BEAUTIFUL &middot; UNFORGETTABLE &middot;&nbsp;
            </span>
            <span className="text-gold/40 text-2xl md:text-5xl font-black mr-8">
              VIVA PHOTO BOOTHS &middot; BOLD &middot; BEAUTIFUL &middot; UNFORGETTABLE &middot;&nbsp;
            </span>
          </div>
        </div>

        {/* Center content */}
        <div className="px-8 pt-24 pb-16 flex flex-col items-start">
          <h1
            className="font-display italic text-ivory leading-[0.85] tracking-tight mb-6"
            style={{ fontSize: "clamp(80px, 14vw, 200px)" }}
          >
            Viva
          </h1>
          <p className="text-gold font-semibold text-xl tracking-wide mb-10 max-w-2xl">
            Photo booths for events that refuse to be boring.
          </p>
          <div className="flex gap-4 flex-wrap mb-16">
            <Link
              href="/contact"
              className="bg-coral text-ivory font-semibold text-lg px-10 py-4 border-2 border-ivory hover:bg-gold hover:text-ink hover:border-gold transition-all"
            >
              Book Now
            </Link>
            <Link
              href="/gallery"
              className="border-2 border-ivory text-ivory font-semibold text-lg px-10 py-4 hover:bg-ivory hover:text-cobalt transition-all"
            >
              See the Work
            </Link>
          </div>

          {/* Pill tags */}
          <div className="flex flex-wrap gap-3">
            <span className="bg-coral text-ivory rounded-full px-4 py-2 text-sm font-bold">
              Weddings
            </span>
            <span className="bg-gold text-ink rounded-full px-4 py-2 text-sm font-bold">
              Corporate
            </span>
            <span className="bg-plum text-ivory rounded-full px-4 py-2 text-sm font-bold">
              Birthdays
            </span>
            <span className="bg-ivory text-ink rounded-full px-4 py-2 text-sm font-bold">
              Brand Events
            </span>
            <span className="border-2 border-ivory text-ivory rounded-full px-4 py-2 text-sm font-bold">
              Activations
            </span>
          </div>
        </div>
      </section>

      {/* PHOTO GRID: 3 columns */}
      <section className="grid grid-cols-1 sm:grid-cols-3">
        {[
          { id: "1623344106769-2c464a579b15", border: "border-b-4 border-coral" },
          { id: "1582510870942-6b1b57c94992", border: "border-b-4 border-cobalt" },
          { id: "1582510871461-27ff4aafa053", border: "border-b-4 border-gold" },
        ].map(({ id, border }) => (
          <div key={id} className={`relative h-[400px] overflow-hidden ${border} group`}>
            <Image
              src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`}
              alt="Photo booth moment"
              fill
              className="object-cover group-hover:brightness-110 transition-all duration-300"
            />
          </div>
        ))}
      </section>

      {/* MARQUEE STRIP */}
      <div className="bg-coral text-ivory py-4 overflow-hidden">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee-bold 20s linear infinite" }}
        >
          <span className="font-black uppercase text-lg mr-0">
            &#9733; PHOTO BOOTHS &#9733; EVENTS &#9733; ACTIVATIONS &#9733; CELEBRATIONS &#9733; EXPERIENCES &#9733; MOMENTS &#9733;&nbsp;
          </span>
          <span className="font-black uppercase text-lg mr-0">
            &#9733; PHOTO BOOTHS &#9733; EVENTS &#9733; ACTIVATIONS &#9733; CELEBRATIONS &#9733; EXPERIENCES &#9733; MOMENTS &#9733;&nbsp;
          </span>
        </div>
      </div>

      {/* SERVICES: 3 cards */}
      <section className="bg-ivory py-24 px-8">
        <FadeIn>
          <h2 className="font-display italic text-4xl mb-16">What Viva brings</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              num: "01",
              color: "text-coral",
              title: "The Booth",
              desc: "Sleek. Professional. Impossible to ignore.",
            },
            {
              num: "02",
              color: "text-cobalt",
              title: "The Prints",
              desc: "Custom photo strips guests take home instantly.",
            },
            {
              num: "03",
              color: "text-gold",
              title: "The Gallery",
              desc: "Your full gallery online within 24 hours.",
            },
          ].map(({ num, color, title, desc }, i) => (
            <FadeIn key={num} direction="up" delay={i * 100}>
              <div className="viva-card bg-white border-4 border-ink p-8">
                <div className={`font-display italic text-4xl mb-4 ${color}`}>{num}</div>
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-muted leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* SPLIT FEATURE */}
      <section className="flex flex-col md:flex-row h-auto md:h-[500px]">
        <div className="w-full md:w-1/2 bg-plum text-ivory flex items-center justify-center p-12">
          <div className="max-w-md">
            <FadeIn direction="left">
              <p className="font-display italic text-4xl leading-tight mb-6">
                Made to be remembered.
              </p>
              <p className="text-ivory/80 mb-8 leading-relaxed">
                Designed with intention. This is not a rental.
              </p>
              <Link
                href="/contact"
                className="bg-coral text-ivory font-black px-8 py-3 border-2 border-ivory hover:bg-gold hover:text-ink hover:border-gold transition-all inline-block"
              >
                Get in Touch
              </Link>
            </FadeIn>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1778641603107-850c6a5f66c0?auto=format&fit=crop&w=900&q=80"
            alt="Event photography"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* EVENT TYPES: 2x2 grid */}
      <section className="bg-ink py-24 px-8">
        <FadeIn>
          <h2 className="font-display italic text-4xl text-ivory mb-16">Every kind of event</h2>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            { num: "01", label: "Weddings", desc: "Your biggest day deserves the boldest booth.", bg: "bg-cobalt", text: "text-ivory" },
            { num: "02", label: "Corporate", desc: "Brand activations that people actually remember.", bg: "bg-coral", text: "text-ivory" },
            { num: "03", label: "Birthdays", desc: "Make every age worth celebrating out loud.", bg: "bg-gold", text: "text-ink" },
            { num: "04", label: "Brand Events", desc: "Experiential marketing with a photo to prove it.", bg: "bg-plum", text: "text-ivory" },
          ].map(({ num, label, desc, bg, text }, i) => (
            <FadeIn key={num} direction="up" delay={i * 80}>
              <div className={`viva-card ${bg} ${text} p-10 relative overflow-hidden aspect-[4/3] sm:aspect-square flex flex-col justify-end`}>
                <span
                  className="absolute top-2 left-4 font-black opacity-20 leading-none select-none"
                  style={{ fontSize: "80px" }}
                >
                  {num}
                </span>
                <h3 className="text-xl font-semibold relative z-10">{label}</h3>
                <p className="text-sm mt-2 opacity-80 relative z-10">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* PHOTO STRIP: 4 photos */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-[200px] md:h-[320px]">
        {[
          "1764255510960-deee566a91f0",
          "1768508950243-16fd93e88d7f",
          "1746587224861-521244472226",
          "1739523915726-11090b742006",
        ].map((id) => (
          <div key={id} className="relative overflow-hidden group">
            <Image
              src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`}
              alt="Event moment"
              fill
              className="object-cover group-hover:brightness-110 transition-all duration-300"
            />
          </div>
        ))}
      </section>

      {/* TESTIMONIAL: Yellow section */}
      <section className="bg-gold py-24 px-8 text-ink">
        <div className="max-w-4xl mx-auto relative">
          <FadeIn>
            <div
              className="font-black leading-none opacity-20 select-none absolute -top-8 -left-4"
              style={{ fontSize: "150px" }}
            >
              &ldquo;
            </div>
            <blockquote className="font-display italic text-3xl leading-snug relative z-10 pt-8">
              Viva turned our party into a full production. Every single guest had a moment.
            </blockquote>
            <p className="mt-8 font-semibold text-base tracking-wide">
              Sarah K., Bride, June 2025
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA: Split coral / cobalt */}
      <section className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-coral flex items-center justify-center py-16 md:py-24">
          <h2 className="font-display italic text-5xl text-ivory">Ready?</h2>
        </div>
        <div className="w-full md:w-1/2 bg-cobalt flex items-center justify-center py-16 md:py-24">
          <Link
            href="/contact"
            className="bg-ivory text-cobalt font-semibold text-xl px-12 py-5 border-4 border-ivory hover:bg-gold hover:text-ink transition-all"
          >
            Book Viva Now
          </Link>
        </div>
      </section>
    </>
  );
}
