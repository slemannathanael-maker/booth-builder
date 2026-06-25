import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const photos = [
  {
    id: "1623344106769-2c464a579b15",
    alt: "Guests laughing at vineyard wedding",
  },
  {
    id: "1621374798732-33cc0c4a6f1b",
    alt: "Outdoor wedding ceremony",
  },
  {
    id: "1582510870942-6b1b57c94992",
    alt: "Farmhouse celebration",
  },
  {
    id: "1582510871461-27ff4aafa053",
    alt: "Garden party moments",
  },
  {
    id: "1746587224861-521244472226",
    alt: "Boho outdoor event",
  },
  {
    id: "1778641603107-850c6a5f66c0",
    alt: "Warm golden hour portrait",
  },
  {
    id: "1755983809878-8d582870769a",
    alt: "Natural light photo",
  },
  {
    id: "1739523915726-11090b742006",
    alt: "Vineyard event photography",
  },
  {
    id: "1742991106935-eaec5df86ae1",
    alt: "Candid wedding moment",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-linen py-20 px-8 text-center">
        <FadeIn>
          <div className="h-1 w-16 bg-terra rounded mx-auto mb-8" />
          <h1 className="font-display italic text-5xl md:text-6xl text-bark mb-5">
            The Grove Gallery
          </h1>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Every frame a feeling. This is what we live for.
          </p>
        </FadeIn>
      </section>

      {/* 3-column grid */}
      <section className="bg-linen pb-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, i) => (
              <FadeIn key={photo.id} delay={i * 60}>
                <div className="rounded-2xl overflow-hidden aspect-square relative group cursor-pointer">
                  <Image
                    src={`https://images.unsplash.com/photo-${photo.id}`}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-[1.03] group-hover:brightness-105"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-bark text-linen py-20 px-8 text-center">
        <FadeIn>
          <h2 className="font-display italic text-4xl text-linen mb-5">
            Ready to add your story?
          </h2>
          <p className="text-linen/60 mb-8 max-w-md mx-auto">
            Let's make your celebration part of the Grove gallery.
          </p>
          <a
            href="/contact"
            className="bg-terra text-linen rounded-full px-10 py-4 font-semibold hover:bg-clay transition-colors inline-block"
          >
            Book Grove for Your Event
          </a>
        </FadeIn>
      </section>
    </>
  );
}
