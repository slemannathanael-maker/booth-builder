import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const photos = [
  { id: "1623344106769-2c464a579b15", alt: "Elegant photo booth setup at a wedding reception" },
  { id: "1746587224861-521244472226", alt: "Guests capturing memories at a gala" },
  { id: "1597771852010-7a7151a877c8", alt: "Custom backdrop with floral arrangement" },
  { id: "1621374798732-33cc0c4a6f1b", alt: "Candid moment during a private event" },
  { id: "1632239336383-5bfb856151f7", alt: "Wedding couple at the photo booth" },
  { id: "1701112501523-bc9f48e3753e", alt: "Corporate gala branded photo experience" },
  { id: "1744189578759-5103cc188897", alt: "Anniversary celebration photo strip" },
  { id: "1701433507837-563082c84e7e", alt: "Guests with instant photo prints" },
  { id: "1504578445021-765140cb8874", alt: "Beautifully lit evening event" },
];

const spans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
];

export default function GalleryPage() {
  return (
    <div>
      <section className="py-20 px-6 text-center bg-warm border-b border-border">
        <FadeIn direction="up">
          <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-4">Portfolio</p>
          <h1 className="font-display text-5xl md:text-6xl text-ink mb-5">The Work</h1>
          <p className="text-muted text-lg max-w-md mx-auto leading-relaxed">
            A selection of moments we have been trusted to capture.
          </p>
        </FadeIn>
      </section>

      <section className="p-4 bg-warm">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[280px] gap-2">
          {photos.map((photo, i) => (
            <div key={photo.id} className={`group relative overflow-hidden ${spans[i]}`}>
              <Image
                src={`https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=1200&q=80`}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-[1.06] group-hover:brightness-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal py-24 px-6 text-center">
        <FadeIn direction="up">
          <p className="font-display text-3xl md:text-4xl text-warm mb-4">
            Ready to create your own gallery?
          </p>
          <p className="text-warm/60 text-base mb-8 max-w-sm mx-auto">
            Every event is a new story. Let us help you tell yours.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-champagne text-ink text-sm tracking-widest uppercase hover:bg-champagne/80 transition-colors font-medium"
          >
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
