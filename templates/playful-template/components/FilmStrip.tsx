import Image from "next/image";

const UNSPLASH = "https://images.unsplash.com/photo-";

const track1 = [
  "1778641603107-850c6a5f66c0",
  "1755983809878-8d582870769a",
  "1766086893043-d38b06175015",
  "1598658896948-0b31b21f14c8",
  "1623344106769-2c464a579b15",
  "1746587224861-521244472226",
];

const track2 = [
  "1744189578759-5103cc188897",
  "1780541027382-cf422369bdaa",
  "1770983437965-a88b456f2305",
  "1778641603107-850c6a5f66c0",
  "1766086893043-d38b06175015",
  "1623344106769-2c464a579b15",
];

const Sprockets = () => (
  <div className="flex gap-3 px-3 py-2">
    {Array.from({ length: 50 }).map((_, i) => (
      <div key={i} className="w-5 h-3 rounded-sm bg-white/20 flex-shrink-0" />
    ))}
  </div>
);

export default function FilmStrip() {
  return (
    <div className="bg-ink overflow-hidden select-none py-2">
      <Sprockets />

      <div className="overflow-hidden my-1">
        <div
          className="flex gap-2"
          style={{ animation: "film-scroll 22s linear infinite", width: "max-content" }}
        >
          {[...track1, ...track1].map((id, i) => (
            <div key={i} className="flex-shrink-0 w-44 h-32 bg-white p-2 pb-8 rotate-1 shadow-lg">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={`${UNSPLASH}${id}?w=200&h=150&fit=crop&q=75`}
                  alt="Photo booth moment"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden my-1">
        <div
          className="flex gap-2"
          style={{ animation: "film-scroll-reverse 28s linear infinite", width: "max-content" }}
        >
          {[...track2, ...track2].map((id, i) => (
            <div key={i} className="flex-shrink-0 w-44 h-32 bg-white p-2 pb-8 -rotate-1 shadow-lg">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={`${UNSPLASH}${id}?w=200&h=150&fit=crop&q=75`}
                  alt="Photo booth moment"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Sprockets />
    </div>
  );
}
