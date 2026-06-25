import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      {/* ── Hero: full-screen split ── */}
      <section className="bg-linen min-h-screen flex">
        {/* Left 55% */}
        <div className="flex flex-col justify-center px-12 lg:px-20 py-24 w-full lg:w-[55%]">
          <FadeIn>
            <div className="h-1 w-16 bg-terra rounded mb-8" />
            <h1 className="font-display italic text-6xl md:text-[80px] text-bark leading-tight mb-6">
              Rooted in the moment.
            </h1>
            <p className="text-muted text-lg leading-relaxed max-w-md mb-10">
              Grove brings organic, warmly crafted photo experiences to weddings,
              birthday parties, corporate events, and every celebration worth
              remembering. No studio gloss. Just real light, real people, real
              memories.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-terra text-linen rounded-full px-8 py-3.5 font-semibold hover:bg-clay transition-colors"
              >
                Book Your Date
              </Link>
              <Link
                href="/gallery"
                className="border-2 border-terra text-terra rounded-full px-8 py-3.5 font-semibold hover:bg-terra hover:text-linen transition-colors"
              >
                See Our Work
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Right 45%: full-height photo with terracotta left border */}
        <div className="hidden lg:flex w-[45%] relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-terra z-10" />
          <div className="relative w-full h-full">
            <Image
              src="https://images.unsplash.com/photo-1778641603107-850c6a5f66c0"
              alt="Outdoor wedding photo moment"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Scrolling nature label strip ── */}
      <div className="bg-sage py-3 overflow-hidden">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee-scroll 25s linear infinite" }}
        >
          {/* Repeated twice for seamless loop */}
          {[0, 1].map((i) => (
            <span
              key={i}
              className="text-linen text-xs uppercase tracking-widest font-semibold mr-0"
            >
              Grove Photo Booths&nbsp;&nbsp;·&nbsp;&nbsp;Weddings&nbsp;&nbsp;·&nbsp;&nbsp;Birthday
              Parties&nbsp;&nbsp;·&nbsp;&nbsp;Corporate
              Events&nbsp;&nbsp;·&nbsp;&nbsp;Every
              Celebration&nbsp;&nbsp;·&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── Philosophy section ── */}
      <section className="bg-linen py-28 px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left: tall portrait photo */}
          <FadeIn direction="left" className="w-full lg:w-2/5 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden relative aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1764255510960-deee566a91f0"
                alt="Natural wedding photography"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>

          {/* Right: text */}
          <FadeIn direction="right" className="w-full lg:w-3/5">
            <span className="text-terra text-xs uppercase tracking-widest font-semibold mb-4 block">
              Our Philosophy
            </span>
            <h2 className="font-display italic text-4xl text-bark mb-8 leading-snug">
              We photograph life as it actually is.
            </h2>
            <p className="text-muted leading-relaxed mb-5">
              The best moments happen when nobody is posing. We catch them anyway.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Grove is designed to feel like part of the space, woven into the atmosphere you spent months creating.
            </p>
            <Link
              href="/gallery"
              className="text-terra text-sm font-semibold underline underline-offset-4 hover:text-clay transition-colors"
            >
              Learn more about Grove
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── Services: organic card layout ── */}
      <section className="py-24 px-8" style={{ background: "rgba(212,184,150,0.3)" }}>
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="font-display italic text-4xl text-bark text-center mb-16">
              How we work
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌿",
                title: "We arrive early",
                desc: "We set up quietly before guests arrive, styled to complement your decor.",
                delay: 0,
              },
              {
                icon: "📷",
                title: "Guests find their frame",
                desc: "No instructions needed. Just people being themselves.",
                delay: 150,
              },
              {
                icon: "🌱",
                title: "You keep every moment",
                desc: "Digital gallery in 48 hours. No watermarks, no hidden fees.",
                delay: 300,
              },
            ].map((item) => (
              <FadeIn key={item.title} delay={item.delay}>
                <div className="rounded-2xl bg-linen border border-border p-8 h-full">
                  <div className="text-3xl mb-5">{item.icon}</div>
                  <h3 className="font-display italic text-xl text-bark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Photo grid (masonry-feel, staggered middle column) ── */}
      <section className="bg-linen py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="font-display italic text-4xl text-bark text-center mb-16">
              Moments worth keeping
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Left column */}
            <FadeIn delay={0}>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] relative group">
                <Image
                  src="https://images.unsplash.com/photo-1623344106769-2c464a579b15"
                  alt="Photo booth moment"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </FadeIn>

            {/* Middle column: offset downward */}
            <FadeIn delay={150} className="mt-12">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] relative group">
                <Image
                  src="https://images.unsplash.com/photo-1621374798732-33cc0c4a6f1b"
                  alt="Outdoor wedding guests"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </FadeIn>

            {/* Right column */}
            <FadeIn delay={300}>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] relative group">
                <Image
                  src="https://images.unsplash.com/photo-1582510870942-6b1b57c94992"
                  alt="Vineyard celebration"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className="bg-terra text-linen py-24 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="h-px w-12 bg-linen/40 mx-auto mb-10" />
            <blockquote className="font-display italic text-2xl md:text-3xl leading-relaxed mb-8">
              "From the golden hour to the last dance, Grove captured everything
              we didn't even know we wanted."
            </blockquote>
            <p className="text-linen/70 text-sm tracking-wide uppercase font-semibold">
              Sarah + James, Wedding 2024
            </p>
            <div className="h-px w-12 bg-linen/40 mx-auto mt-10" />
          </FadeIn>
        </div>
      </section>

      {/* ── Event types: 4 horizontal cards ── */}
      <section className="bg-linen py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="font-display italic text-4xl text-bark text-center mb-16">
              Where Grove belongs
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Weddings",
                desc: "Your day, told exactly as it happened.",
                delay: 0,
              },
              {
                title: "Birthday Parties",
                desc: "Every age is worth celebrating with something beautiful.",
                delay: 100,
              },
              {
                title: "Corporate Events",
                desc: "Warm, memorable activations that people actually talk about.",
                delay: 200,
              },
              {
                title: "Private Gatherings",
                desc: "Intimate celebrations that deserve to be remembered.",
                delay: 300,
              },
            ].map((card) => (
              <FadeIn key={card.title} delay={card.delay}>
                <div className="rounded-2xl p-6 border border-border hover:border-terra transition-colors h-full"
                  style={{ background: "rgba(212,184,150,0.4)" }}>
                  <h3 className="font-display italic text-terra text-lg mb-2">
                    {card.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{card.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-bark text-linen py-24 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="h-1 w-16 bg-terra rounded mx-auto mb-10" />
            <h2 className="font-display italic text-5xl text-linen mb-6 leading-tight">
              Let's find your frame.
            </h2>
            <p className="text-linen/60 mb-10 leading-relaxed">
              Tell us about your day. We'll tell you how Grove can be part of
              it.
            </p>
            <Link
              href="/contact"
              className="bg-terra text-linen rounded-full px-10 py-4 font-semibold hover:bg-clay transition-colors inline-block"
            >
              Start a Conversation
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
