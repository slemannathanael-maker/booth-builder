import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function GalleryPage() {
  const photos = [
    { id: "1623344106769-2c464a579b15", alt: "Wedding celebration" },
    { id: "1621374798732-33cc0c4a6f1b", alt: "Romantic portrait" },
    { id: "1582510870942-6b1b57c94992", alt: "Beautiful couple" },
    { id: "1582510871461-27ff4aafa053", alt: "Photo booth fun" },
    { id: "1746587224861-521244472226", alt: "Floral arrangement" },
    { id: "1778641603107-850c6a5f66c0", alt: "Wedding details" },
    { id: "1755983809878-8d582870769a", alt: "Garden party" },
    { id: "1739523915726-11090b742006", alt: "Soft romance" },
    { id: "1742991106935-eaec5df86ae1", alt: "Dreamy moment" },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-petal py-24 text-center">
        <FadeIn>
          <p className="text-sage text-xs tracking-widest uppercase mb-4">Our work</p>
          <h1 className="font-display italic text-6xl text-ink">Our Gallery</h1>
          <p className="text-muted mt-6 max-w-md mx-auto leading-relaxed">
            Soft, beautiful moments from weddings and celebrations.
          </p>
        </FadeIn>
      </section>

      {/* Grid */}
      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((photo, i) => (
              <FadeIn key={photo.id} delay={i * 60}>
                <div className="relative aspect-square rounded-xl overflow-hidden group">
                  <Image
                    src={`https://images.unsplash.com/photo-${photo.id}`}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-[1.03] group-hover:brightness-105 transition-all duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
