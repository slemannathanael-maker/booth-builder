"use client";

import { useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const ALL_PHOTOS = [
  { id: `${UNSPLASH}1519741497674-611481863552?w=800&h=800&fit=crop&q=80`, category: "Ceremony", border: true,  col: "col-span-1", row: "row-span-2" },
  { id: `${UNSPLASH}1583939003579-730e3918a45a?w=800&h=400&fit=crop&q=80`, category: "Portraits", border: false, col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1606800052052-a08af7148866?w=800&h=400&fit=crop&q=80`, category: "Reception",  border: true,  col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1511285560929-80b456fea0bc?w=800&h=400&fit=crop&q=80`, category: "Details",   border: false, col: "col-span-2", row: "row-span-1" },
  { id: `${UNSPLASH}1515934751635-c81c6bc9a2d8?w=800&h=800&fit=crop&q=80`, category: "Details",   border: true,  col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1520854221256-17451cc331bf?w=800&h=800&fit=crop&q=80`, category: "Portraits", border: false, col: "col-span-1", row: "row-span-2" },
  { id: `${UNSPLASH}1537633552985-df8429e8048b?w=800&h=400&fit=crop&q=80`, category: "Reception",  border: true,  col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1464366400600-7168b8af9bc3?w=800&h=400&fit=crop&q=80`, category: "Ceremony",  border: false, col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1591604466107-ec97de577aff?w=800&h=400&fit=crop&q=80`, category: "Reception",  border: true,  col: "col-span-2", row: "row-span-1" },
  { id: `${UNSPLASH}1529636798458-92182e662485?w=800&h=400&fit=crop&q=80`, category: "Portraits", border: false, col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1550005809-91ad75fb315f?w=800&h=400&fit=crop&q=80`, category: "Details",   border: true,  col: "col-span-1", row: "row-span-1" },
  { id: `${UNSPLASH}1469371670807-013ccf25f16a?w=800&h=400&fit=crop&q=80`, category: "Ceremony",  border: false, col: "col-span-1", row: "row-span-1" },
];

const FILTERS = ["All", "Ceremony", "Reception", "Portraits", "Details"];

export default function GalleryGrid() {
  const [active, setActive] = useState("All");

  const visible = active === "All"
    ? ALL_PHOTOS
    : ALL_PHOTOS.filter((p) => p.category === active);

  return (
    <>
      {/* Filter Tabs */}
      <section className="py-8 px-6 bg-ivory border-b border-blush/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2 rounded-full text-sm transition-colors duration-200 ${
                active === f
                  ? "bg-gold text-ivory"
                  : "border border-dark-brown/20 text-medium-brown hover:border-gold hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-3 auto-rows-[200px] gap-4">
          {visible.map(({ id, col, row, border }, i) => (
            <FadeIn key={id} delay={i * 40} className={`${active === "All" ? col : "col-span-1"} ${active === "All" ? row : "row-span-1"}`}>
              <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group ${
                border ? "border-2 border-blush/50 hover:border-gold/60" : ""
              }`}>
                <Image
                  src={id}
                  alt="Wedding photo"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-dark-brown/0 group-hover:bg-dark-brown/10 transition-colors duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
