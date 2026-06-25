import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const photos = [
  { id: "1605964604905-774647507505", alt: "Couple laughing in photo booth" },
  { id: "1780541027382-cf422369bdaa", alt: "Group photo with vintage props" },
  { id: "1770983437965-a88b456f2305", alt: "Wedding reception photo strip" },
  { id: "1634291242590-df0182554c76", alt: "Film-style vintage print" },
  { id: "1727422612294-f95e92613f77", alt: "Friends in a photo booth" },
  { id: "1768776184419-b4df9f9844a6", alt: "Vintage booth at an event" },
  { id: "1759209816487-0677a49f01b8", alt: "Guests enjoying photo booth" },
  { id: "1770658586578-5dece945ad19", alt: "Styled photo booth setup" },
  { id: "1771167213382-ffdce7facf3f", alt: "Photo prints laid out on table" },
];

export default function GalleryPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Title Section */}
      <section className="py-16 px-4 text-center border-b border-border">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">Our Work</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brown">The Gallery</h1>
            <div className="flex items-center gap-3 max-w-xs mx-auto my-6">
              <div className="h-px flex-1 bg-border" />
              <span className="text-border text-xs">◆</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <p className="text-warm-gray text-lg leading-relaxed">
              Moments captured at weddings, corporate events, milestone birthdays, and private parties.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((photo, i) => (
              <FadeIn key={photo.id} direction="up" delay={i * 60}>
                <div className="relative h-64 overflow-hidden border-4 border-parchment shadow-md group hover:shadow-lg transition-shadow">
                  <Image
                    src={`https://images.unsplash.com/photo-${photo.id}`}
                    alt={photo.alt}
                    fill
                    className="object-cover gallery-photo"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-parchment py-16 px-4 text-center">
        <FadeIn>
          <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Like What You See?</p>
          <h2 className="font-display text-3xl font-bold text-brown mb-4">Your event could be next.</h2>
          <p className="text-warm-gray mb-8 max-w-md mx-auto">
            Reach out to check availability and get a custom quote for your occasion.
          </p>
          <a
            href="/contact"
            className="inline-block border-2 border-brown text-brown px-10 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-brown hover:text-cream transition-colors duration-300 hover:scale-105 active:scale-95 transition-transform"
          >
            Get in Touch
          </a>
        </FadeIn>
      </section>
    </div>
  );
}
