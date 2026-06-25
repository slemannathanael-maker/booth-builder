import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const photos = [
  { id: "1623344106769-2c464a579b15", alt: "Group photo in booth" },
  { id: "1621374798732-33cc0c4a6f1b", alt: "Couple at photo booth" },
  { id: "1582510870942-6b1b57c94992", alt: "Family in photo booth" },
  { id: "1582510871461-27ff4aafa053", alt: "Party guests at photo booth" },
  { id: "1746587224861-521244472226", alt: "Event activation photo booth" },
  { id: "1778641603107-850c6a5f66c0", alt: "Photo booth setup" },
  { id: "1755983809878-8d582870769a", alt: "Guest in photo booth" },
  { id: "1739523915726-11090b742006", alt: "Modern photo booth" },
  { id: "1742991106935-eaec5df86ae1", alt: "Photos booth sign" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white px-8 py-24 border-b border-[#E0E0E0]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-[#0A0A0A]">Gallery</h1>
          <p className="text-xs uppercase tracking-widest text-[#6B6B6B]">09 images</p>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-white px-8 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <FadeIn key={photo.id} delay={i * 50}>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={`https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=800&q=80`}
                  alt={photo.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A0A0A] text-white py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to create your own moments?</h2>
          <p className="text-sm text-[#6B6B6B] mb-8 uppercase tracking-widest">Book your date today.</p>
          <Link
            href="/contact"
            className="px-8 py-3 border border-white text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#0A0A0A] transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
