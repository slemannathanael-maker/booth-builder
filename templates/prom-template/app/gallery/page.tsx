import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const photos = [
  { id: "1634291242590-df0182554c76", size: "col-span-2 row-span-2", label: "Photo booth at a wedding" },
  { id: "1727422612294-f95e92613f77", size: "col-span-1 row-span-1", label: "Corporate event photo booth" },
  { id: "1768776184419-b4df9f9844a6", size: "col-span-1 row-span-1", label: "Gala photo booth" },
  { id: "1759209816487-0677a49f01b8", size: "col-span-1 row-span-2", label: "Prom photo booth" },
  { id: "1770658586578-5dece945ad19", size: "col-span-1 row-span-1", label: "Birthday party booth" },
  { id: "1771167213382-ffdce7facf3f", size: "col-span-1 row-span-1", label: "Photo booth fun" },
  { id: "1778641603107-850c6a5f66c0", size: "col-span-2 row-span-1", label: "Wedding reception booth" },
  { id: "1701112501523-bc9f48e3753e", size: "col-span-1 row-span-1", label: "Graduation photo booth" },
  { id: "1755983809878-8d582870769a", size: "col-span-1 row-span-1", label: "Corporate photo booth" },
  { id: "1766086893043-d38b06175015", size: "col-span-2 row-span-1", label: "Event photo booth" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-border bg-mist">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">Gallery</p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-ink leading-[0.95] tracking-tight">
              The nights<br /><span className="italic text-purple">we framed.</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-3">
          {photos.map(({ id, size, label }, i) => (
            <FadeIn key={id} delay={i * 40} direction="none" className={size}>
              <div className="relative w-full h-full overflow-hidden group">
                <Image
                  src={`${UNSPLASH}${id}?w=800&h=800&fit=crop&q=80`}
                  alt={label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-purple-deep/0 group-hover:bg-purple-deep/20 transition-colors duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-purple-deep text-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white italic mb-4">Want your event here?</h2>
          <p className="text-white/50 text-sm mb-8">Weddings, proms, corporate events, birthdays, and more.</p>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ink px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-white transition-colors"
          >
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
