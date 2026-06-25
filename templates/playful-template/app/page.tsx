import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Marquee from "@/components/Marquee";
import FilmStrip from "@/components/FilmStrip";

const UNSPLASH = "https://images.unsplash.com/photo-";

const bentoCards = [
  { emoji: "🎂", title: "Birthday Parties",  desc: "The booth everyone crowds around.",      bg: "bg-pink-light",   rot: "hover:rotate-1"  },
  { emoji: "🎓", title: "Graduations",        desc: "Cap, gown, great group shot.",           bg: "bg-blue-light",   rot: "hover:-rotate-1" },
  { emoji: "💼", title: "Corporate Events",   desc: "Brand it, book it, impress everyone.",  bg: "bg-yellow-light", rot: "hover:rotate-1"  },
  { emoji: "💍", title: "Weddings",           desc: "Fun for every guest at every table.",   bg: "bg-orange-light", rot: "hover:-rotate-1" },
  { emoji: "🎉", title: "School Events",      desc: "Prom, homecoming, the works.",          bg: "bg-pink-light",   rot: "hover:rotate-1"  },
  { emoji: "✨", title: "Private Parties",    desc: "Any excuse to celebrate.",              bg: "bg-blue-light",   rot: "hover:-rotate-1" },
];

const polaroids = [
  { id: "1778641603107-850c6a5f66c0", rot: -4, border: "border-pink"   },
  { id: "1623344106769-2c464a579b15", rot:  3, border: "border-blue"   },
  { id: "1770983437965-a88b456f2305", rot: -2, border: "border-yellow" },
];

export default function Home() {
  return (
    <main className="flex-1">

      {/* ── HERO: dark, cinematic ── */}
      <section className="relative bg-ink min-h-[92vh] flex items-center overflow-hidden">

        {/* Animated glow blobs */}
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-pink/20 blur-3xl pointer-events-none"
          style={{ animation: "blob-pulse 10s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 left-16 w-64 h-64 rounded-full bg-blue/20 blur-3xl pointer-events-none"
          style={{ animation: "blob-pulse 14s ease-in-out infinite 3s" }} />

        {/* Floating sticker icons */}
        <span className="absolute top-10 left-14 text-yellow text-5xl select-none pointer-events-none font-black"
          style={{ animation: "spin-slow 14s linear infinite" }}>✦</span>
        <span className="absolute top-20 right-24 text-pink text-4xl select-none pointer-events-none"
          style={{ animation: "spin-slow 9s linear infinite reverse" }}>★</span>
        <span className="absolute bottom-20 right-1/3 text-blue text-3xl select-none pointer-events-none"
          style={{ animation: "float 6s ease-in-out infinite" }}>◆</span>
        <span className="absolute bottom-28 left-20 text-orange text-2xl select-none pointer-events-none"
          style={{ animation: "float 4s ease-in-out infinite 1s" }}>●</span>

        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10 py-24">
          {/* Text */}
          <div>
            <p className="text-pink font-black text-xs uppercase tracking-[0.35em] mb-6">📸 Photo Booth Rentals</p>
            <h1 className="font-black leading-[0.9] tracking-tight mb-8">
              <span className="block text-white text-6xl md:text-8xl lg:text-[110px]">SNAP</span>
              <span className="block text-6xl md:text-8xl lg:text-[110px] rainbow-text">HAPPY</span>
            </h1>
            <p className="text-white/60 text-xl mb-10 max-w-sm leading-relaxed">
              The most fun photo booth rental around.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact"
                className="bg-pink text-white font-black text-lg px-8 py-4 rounded-2xl hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-lg shadow-pink/40">
                Book Your Booth
              </Link>
              <Link href="/pricing"
                className="bg-yellow text-ink font-black text-lg px-8 py-4 rounded-2xl hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-lg shadow-yellow/40">
                See Pricing
              </Link>
            </div>
          </div>

          {/* Floating photo collage */}
          <div className="relative h-[500px] hidden md:block">
            <div className="absolute top-0 left-6 w-52 h-52 rotate-3 rounded-2xl overflow-hidden shadow-[10px_10px_0px_#FF3E9A]"
              style={{ animation: "float 4s ease-in-out infinite" }}>
              <Image src={`${UNSPLASH}1584890132374-d69d5d01483e?w=400&h=400&fit=crop&q=80`}
                alt="Photo booth fun" fill className="object-cover" />
            </div>
            <div className="absolute top-10 right-2 w-52 h-52 -rotate-2 rounded-2xl overflow-hidden shadow-[10px_10px_0px_#5CE1E6] z-10"
              style={{ animation: "floatReverse 5.5s ease-in-out infinite 0.7s" }}>
              <Image src={`${UNSPLASH}1575252663512-b25714ec27f9?w=400&h=400&fit=crop&q=80`}
                alt="Party photo booth" fill className="object-cover" />
            </div>
            <div className="absolute top-40 left-20 w-52 h-52 rotate-1 rounded-2xl overflow-hidden shadow-[10px_10px_0px_#FFE234] z-20"
              style={{ animation: "floatSlow 7s ease-in-out infinite 1.4s" }}>
              <Image src={`${UNSPLASH}1721308303481-1b72cdd51912?w=400&h=400&fit=crop&q=80`}
                alt="Happy guests at photo booth" fill className="object-cover" />
            </div>
            <div className="absolute bottom-8 left-2 w-36 h-36 -rotate-3 rounded-2xl overflow-hidden shadow-[8px_8px_0px_#FF6B35] z-30"
              style={{ animation: "float 5s ease-in-out infinite 0.3s" }}>
              <Image src={`${UNSPLASH}1778641603107-850c6a5f66c0?w=300&h=300&fit=crop&q=80`}
                alt="Photo booth moment" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* Diagonal cut into marquee */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: "48px" }}>
          <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-full">
            <polygon points="0,48 1440,0 1440,48" fill="#FF3E9A" />
          </svg>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee />

      {/* ── FILM STRIP: dual-track scrolling reel ── */}
      <FilmStrip />

      {/* ── BENTO GRID ── dot-pattern bg */}
      <section className="py-24 px-6 md:px-10"
        style={{ background: "radial-gradient(circle at 1px 1px, #D8D6E8 1px, transparent 0)", backgroundSize: "22px 22px", backgroundColor: "#F8F7FF" }}>
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-5xl md:text-7xl font-black text-ink mb-3">Any occasion.</h2>
            <p className="text-muted text-xl">We show up, set up, and your guests have the time of their lives.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {bentoCards.map(({ emoji, title, desc, bg, rot }, i) => (
              <FadeIn key={title} delay={i * 70}
                className={`bento-card group ${bg} rounded-2xl p-8 h-52 flex flex-col justify-between hover:scale-105 hover:-translate-y-2 ${rot} transition-all duration-200 cursor-pointer shadow-sm hover:shadow-xl`}>
                <div className="card-emoji text-5xl">{emoji}</div>
                <div>
                  <h3 className="font-black text-ink text-xl mb-1">{title}</h3>
                  <p className="text-muted text-sm">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS: bold full-color panels ── */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="bg-pink text-white px-10 py-24 flex flex-col items-center text-center relative overflow-hidden group cursor-default hover:brightness-110 transition-all duration-300">
            <div className="absolute -bottom-8 -right-8 text-white/8 font-black text-[200px] leading-none select-none group-hover:scale-110 transition-transform duration-500">1</div>
            <div className="relative z-10">
              <div className="text-6xl mb-6" style={{ animation: "float 4s ease-in-out infinite" }}>📅</div>
              <h3 className="text-4xl font-black mb-3">Pick a Date</h3>
              <p className="text-white/70 text-lg">Tell us when and where. Done in minutes.</p>
            </div>
          </div>
          <div className="bg-blue text-ink px-10 py-24 flex flex-col items-center text-center relative overflow-hidden group cursor-default hover:brightness-110 transition-all duration-300">
            <div className="absolute -bottom-8 -right-8 text-ink/8 font-black text-[200px] leading-none select-none group-hover:scale-110 transition-transform duration-500">2</div>
            <div className="relative z-10">
              <div className="text-6xl mb-6" style={{ animation: "floatSlow 5s ease-in-out infinite 0.5s" }}>🚐</div>
              <h3 className="text-4xl font-black mb-3">We Set Up</h3>
              <p className="text-ink/70 text-lg">We arrive early and make it look amazing.</p>
            </div>
          </div>
          <div className="bg-yellow text-ink px-10 py-24 flex flex-col items-center text-center relative overflow-hidden group cursor-default hover:brightness-110 transition-all duration-300">
            <div className="absolute -bottom-8 -right-8 text-ink/8 font-black text-[200px] leading-none select-none group-hover:scale-110 transition-transform duration-500">3</div>
            <div className="relative z-10">
              <div className="text-6xl mb-6" style={{ animation: "floatReverse 4.5s ease-in-out infinite 1s" }}>📸</div>
              <h3 className="text-4xl font-black mb-3">Strike a Pose</h3>
              <p className="text-ink/70 text-lg">Guests grab props, snap away, leave smiling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW: tilted polaroids ── */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-ink mb-3">See it in action</h2>
            <p className="text-muted text-xl">Real events. Real smiles. Really good photos.</p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 items-start">
            {polaroids.map(({ id, rot, border }, i) => (
              <FadeIn key={id} delay={i * 120}>
                <div
                  className={`bg-white p-4 pb-16 shadow-2xl hover:scale-105 hover:rotate-0 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer border-4 ${border} relative`}
                  style={{ transform: `rotate(${rot}deg)` }}
                >
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image src={`${UNSPLASH}${id}?w=400&h=400&fit=crop&q=80`}
                      alt="Photo booth moment" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-muted font-black uppercase tracking-[0.25em]">
                    Snap Happy 📸
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link href="/gallery"
              className="bg-ink text-white font-black text-lg px-10 py-4 rounded-2xl hover:bg-ink/80 hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg inline-block">
              See Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL: dark + oversized quote ── */}
      <section className="bg-ink py-24 px-6 md:px-10 relative overflow-hidden">
        <div className="absolute top-6 right-6 text-yellow/8 font-black text-[240px] leading-none select-none pointer-events-none">&ldquo;</div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="text-4xl mb-6">⭐⭐⭐⭐⭐</div>
            <blockquote className="text-3xl md:text-4xl font-black text-white leading-snug mb-8">
              We&apos;ve had photo booths before but nothing this FUN. Our guests are still texting us the photos.
            </blockquote>
            <p className="font-bold text-yellow text-xl">Jamie R. &middot; Birthday Party Host</p>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA: yellow with floating confetti dots ── */}
      <section className="bg-yellow py-24 px-6 md:px-10 relative overflow-hidden">
        <div className="absolute top-8  left-14  w-8 h-8 rounded-full bg-pink   opacity-70" style={{ animation: "float 3s ease-in-out infinite" }} />
        <div className="absolute top-20 left-1/3 w-5 h-5 rounded-full bg-blue   opacity-60" style={{ animation: "float 4.5s ease-in-out infinite 0.5s" }} />
        <div className="absolute top-10 right-28 w-10 h-10 rounded-full bg-orange opacity-50" style={{ animation: "float 5s ease-in-out infinite 1s" }} />
        <div className="absolute bottom-12 left-24 w-6 h-6 rounded-full bg-ink  opacity-15" style={{ animation: "floatReverse 4s ease-in-out infinite 0.3s" }} />
        <div className="absolute bottom-20 right-1/4 w-4 h-4 rounded-full bg-pink opacity-80" style={{ animation: "floatSlow 6s ease-in-out infinite 1.5s" }} />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-black text-ink mb-4 leading-tight">
              Ready to make it unforgettable?
            </h2>
            <p className="text-ink/70 text-xl mb-10">Spots fill fast. Book now and lock in your date.</p>
            <Link href="/contact"
              className="bg-pink text-white font-black text-2xl px-12 py-5 rounded-2xl hover:bg-pink/90 hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-xl shadow-pink/30 inline-block">
              Let&apos;s Go! 🎉
            </Link>
          </FadeIn>
        </div>
      </section>

    </main>
  );
}
