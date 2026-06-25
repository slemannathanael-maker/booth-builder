import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const photos = [
  { id: "1623344106769-2c464a579b15", border: "border-coral" },
  { id: "1621374798732-33cc0c4a6f1b", border: "border-cobalt" },
  { id: "1582510870942-6b1b57c94992", border: "border-gold" },
  { id: "1582510871461-27ff4aafa053", border: "border-coral" },
  { id: "1746587224861-521244472226", border: "border-cobalt" },
  { id: "1778641603107-850c6a5f66c0", border: "border-gold" },
  { id: "1755983809878-8d582870769a", border: "border-coral" },
  { id: "1739523915726-11090b742006", border: "border-cobalt" },
  { id: "1742991106935-eaec5df86ae1", border: "border-gold" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero header */}
      <section className="bg-cobalt px-8 py-24">
        <FadeIn>
          <h1 className="font-display italic text-7xl text-ivory leading-none tracking-tight">Gallery</h1>
          <p className="text-gold font-semibold text-xl mt-4 tracking-wide">
            Real events. Real moments.
          </p>
        </FadeIn>
      </section>

      {/* Photo grid */}
      <section className="bg-ivory py-16 px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {photos.map(({ id, border }, i) => (
            <FadeIn key={id} direction="up" delay={i * 60}>
              <div className={`viva-card border-4 ${border} relative aspect-square overflow-hidden`}>
                <Image
                  src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`}
                  alt="Gallery photo"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-coral py-16 px-8 text-center">
        <FadeIn>
          <h2 className="font-display italic text-4xl text-ivory mb-6">
            Want this at your event?
          </h2>
          <a
            href="/contact"
            className="inline-block bg-ivory text-coral font-semibold text-lg px-12 py-4 border-4 border-ink hover:bg-gold hover:text-ink transition-all"
          >
            Book Viva Now
          </a>
        </FadeIn>
      </section>
    </>
  );
}
