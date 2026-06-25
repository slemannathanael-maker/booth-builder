import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const polaroids = [
  { id: "1778641603107-850c6a5f66c0", alt: "Photo booth at wedding",        rot: -3, border: "border-pink"   },
  { id: "1755983809878-8d582870769a", alt: "Birthday party photo booth",     rot:  2, border: "border-blue"   },
  { id: "1766086893043-d38b06175015", alt: "Corporate event photo booth",    rot: -1, border: "border-yellow" },
  { id: "1598658896948-0b31b21f14c8", alt: "Graduation photo booth",         rot:  4, border: "border-orange" },
  { id: "1623344106769-2c464a579b15", alt: "School dance photo booth",       rot: -3, border: "border-pink"   },
  { id: "1746587224861-521244472226", alt: "Private party photo booth",      rot:  1, border: "border-blue"   },
  { id: "1744189578759-5103cc188897", alt: "Birthday celebration",           rot: -4, border: "border-yellow" },
  { id: "1780541027382-cf422369bdaa", alt: "Fun event photo booth",          rot:  3, border: "border-pink"   },
  { id: "1770983437965-a88b456f2305", alt: "Guests at photo booth",          rot: -2, border: "border-blue"   },
];

export default function GalleryPage() {
  return (
    <main className="flex-1">

      {/* Header */}
      <section className="bg-ink py-20 px-6 md:px-10 text-center relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-yellow/20 blur-2xl pointer-events-none"
          style={{ animation: "blob-pulse 12s ease-in-out infinite" }} />
        <div className="absolute -left-16 bottom-0 w-48 h-48 rounded-full bg-pink/20 blur-2xl pointer-events-none"
          style={{ animation: "blob-pulse 9s ease-in-out infinite 2s" }} />
        <FadeIn className="relative z-10">
          <p className="text-yellow font-black uppercase tracking-widest text-sm mb-4">Our Work</p>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4">The Gallery</h1>
          <p className="text-white/60 text-xl max-w-xl mx-auto">
            Real photos from real events. Every one taken in a Snap Happy booth.
          </p>
        </FadeIn>
      </section>

      {/* Polaroid grid */}
      <section className="py-20 px-6 md:px-10"
        style={{ background: "radial-gradient(circle at 1px 1px, #D8D6E8 1px, transparent 0)", backgroundSize: "22px 22px", backgroundColor: "#F8F7FF" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {polaroids.map(({ id, alt, rot, border }, i) => (
            <FadeIn key={id} delay={i * 60}>
              <div
                className={`bg-white p-4 pb-16 shadow-xl hover:scale-105 hover:rotate-0 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer border-4 ${border} relative`}
                style={{ transform: `rotate(${rot}deg)` }}
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={`${UNSPLASH}${id}?w=500&h=500&fit=crop&q=80`}
                    alt={alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-muted font-black uppercase tracking-[0.25em]">
                  Snap Happy 📸
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-10 bg-yellow text-center relative overflow-hidden">
        <div className="absolute top-6 left-10 w-6 h-6 rounded-full bg-pink opacity-60"
          style={{ animation: "float 3s ease-in-out infinite" }} />
        <div className="absolute bottom-8 right-16 w-8 h-8 rounded-full bg-blue opacity-50"
          style={{ animation: "floatReverse 4s ease-in-out infinite 1s" }} />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-ink mb-4">Want photos like these?</h2>
          <p className="text-ink/70 text-lg mb-8 max-w-md mx-auto">Book your booth and give your guests memories they will talk about for years.</p>
          <Link href="/contact"
            className="bg-pink text-white font-black text-xl px-10 py-4 rounded-2xl hover:bg-pink/90 hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-lg inline-block">
            Book Now
          </Link>
        </FadeIn>
      </section>

    </main>
  );
}
