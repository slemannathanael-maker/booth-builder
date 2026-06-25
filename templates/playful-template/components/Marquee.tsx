"use client";

export default function Marquee() {
  const text = "BIRTHDAY PARTIES · WEDDINGS · CORPORATE EVENTS · SCHOOL DANCES · BABY SHOWERS · GRADUATIONS · ";
  const repeated = text.repeat(4);

  return (
    <div className="bg-pink py-4 overflow-hidden">
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-inner {
          animation: marquee 20s linear infinite;
        }
      `}</style>
      <div className="marquee-inner flex whitespace-nowrap">
        <span className="text-white font-black text-sm uppercase tracking-widest pr-0">
          {repeated}
        </span>
        <span className="text-white font-black text-sm uppercase tracking-widest pr-0">
          {repeated}
        </span>
      </div>
    </div>
  );
}
