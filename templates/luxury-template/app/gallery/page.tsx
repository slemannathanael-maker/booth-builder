import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const photos = [
  { id: "1582510871461-27ff4aafa053", alt: "Private gala portrait" },
  { id: "1779308936221-89739e035a53", alt: "Evening event photography" },
  { id: "1775036422860-53d6582d510d", alt: "Black tie occasion" },
  { id: "1779763320302-767ad149e77b", alt: "Corporate dinner portrait" },
  { id: "1761110787206-2cc164e4913c", alt: "Formal event photography" },
  { id: "1779974796877-963abbc9a596", alt: "Wedding reception photography" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dark py-24 md:py-32 px-8 md:px-16 text-center">
        <FadeIn>
          <p className="text-xs tracking-[0.35em] uppercase text-gold mb-6">
            Selected Work
          </p>
          <h1 className="font-display text-5xl md:text-7xl italic text-ivory font-normal leading-tight">
            The Gallery
          </h1>
        </FadeIn>
      </section>

      {/* Photo grid */}
      <section className="bg-jet py-16 px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <FadeIn
              key={photo.id}
              delay={index * 60}
              className="relative aspect-[4/5] overflow-hidden group"
            >
              <Image
                src={`https://images.unsplash.com/photo-${photo.id}`}
                alt={photo.alt}
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="group-hover:scale-[1.04] transition-transform duration-700"
              />
              {/* Hover gold overlay */}
              <div className="absolute inset-0 ring-1 ring-gold/0 group-hover:ring-gold/30 transition-all duration-500" />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-24 md:py-32 px-8 md:px-16 text-center">
        <FadeIn>
          <div className="gold-rule mb-12 max-w-xs mx-auto">
            <span className="text-gold text-xs">◆</span>
          </div>
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-6">
            Commission your own
          </p>
          <h2 className="font-display text-3xl md:text-4xl italic text-ivory font-normal mb-10">
            Each event writes its own chapter.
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
