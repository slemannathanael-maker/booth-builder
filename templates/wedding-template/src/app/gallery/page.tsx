import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const photos = [
  { src: `${UNSPLASH}1594397990770-da1b421653cb?w=800&h=800&fit=crop&q=80`,  border: true,  col: "col-span-1", row: "row-span-2" },
  { src: `${UNSPLASH}1777670879437-1b94aeb0e1f5?w=800&h=400&fit=crop&q=80`,  border: false, col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1574309122960-34273ebda15e?w=800&h=400&fit=crop&q=80`,  border: true,  col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1623344106769-2c464a579b15?w=800&h=400&fit=crop&q=80`,  border: false, col: "col-span-2", row: "row-span-1" },
  { src: `${UNSPLASH}1758874088995-cbcf1fbda3f7?w=800&h=800&fit=crop&q=80`,  border: true,  col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1687361840145-3f71bb0097bf?w=800&h=800&fit=crop&q=80`,  border: false, col: "col-span-1", row: "row-span-2" },
  { src: `${UNSPLASH}1680092052163-a4acd249fb8e?w=800&h=400&fit=crop&q=80`,  border: true,  col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1656221008533-ebae2be98b48?w=800&h=400&fit=crop&q=80`,  border: false, col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1707193393283-7ba3fc331f11?w=800&h=400&fit=crop&q=80`,  border: true,  col: "col-span-2", row: "row-span-1" },
  { src: `${UNSPLASH}1509334824080-d74cace7f040?w=800&h=400&fit=crop&q=80`,  border: false, col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1624724698435-1f6ca7ebb0ec?w=800&h=400&fit=crop&q=80`,  border: true,  col: "col-span-1", row: "row-span-1" },
  { src: `${UNSPLASH}1574779726032-7c47ebbc1b65?w=800&h=400&fit=crop&q=80`,  border: false, col: "col-span-1", row: "row-span-1" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="pt-40 pb-16 px-6 bg-gradient-to-b from-blush-light/30 to-ivory text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">The Booth in Action</p>
          <h1 className="font-serif text-5xl md:text-6xl text-dark-brown mb-4">The Gallery</h1>
          <p className="text-medium-brown max-w-xl mx-auto leading-relaxed">
            Real people, real moments. Every photo was made right at the booth, on the night.
          </p>
        </FadeIn>
      </section>

      <section className="py-16 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] gap-4">
          {photos.map(({ src, col, row, border }, i) => (
            <FadeIn key={src} delay={i * 40} className={`${col} ${row}`}>
              <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group ${
                border ? "border-2 border-blush/50 hover:border-gold/60" : ""
              }`}>
                <Image
                  src={src}
                  alt="Photo booth moment"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-dark-brown/0 group-hover:bg-dark-brown/10 transition-colors duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-cream/40 text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Want Moments Like These?</p>
          <h2 className="font-serif text-4xl text-dark-brown mb-6">Book the Booth for Your Event</h2>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ivory px-10 py-4 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200"
          >
            Book Your Date
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
