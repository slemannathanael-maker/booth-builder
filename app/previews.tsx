// Template-specific live preview components.
// Each one mimics the visual fingerprint of the real template website,
// using live colors + font so every selection updates instantly.

import { FontPairing } from "@/lib/fonts";

export interface CustomColors {
  background: string;
  nav: string;
  surface: string;
  brand: string;
  brandText: string;
  heading: string;
  body: string;
  accent: string;
}

interface P {
  colors: CustomColors;
  font: FontPairing | null;
  businessName: string;
  tagline: string;
  logoPreview: string | null;
  galleryPreviews: string[];
}

// Route to the right template preview
export default function TemplatePreview(props: P & { templateId: string }) {
  const map: Record<string, (p: P) => React.ReactNode> = {
    romantic:    RomanticPreview,
    earthy:      EarthyPreview,
    maximalist:  MaximalistPreview,
    luxury:      LuxuryPreview,
    minimal:     MinimalPreview,
    playful:     PlayfulPreview,
    elegant:     ElegantPreview,
    vintage:     VintagePreview,
    wedding:     WeddingPreview,
    holiday:     HolidayPreview,
    prom:        PromPreview,
    birthday:    BirthdayPreview,
    corporate:   CorporatePreview,
  };
  const Fn = map[props.templateId] ?? RomanticPreview;
  return <>{Fn(props)}</>;
}

// ─────────────────────────────────────────────────────────────
// ROMANTIC (Bloom) — italic serif, ✦ star, split layout, pill tags
// ─────────────────────────────────────────────────────────────
function RomanticPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  const tags = ["Weddings", "Garden Parties", "Baby Showers", "Elopements"];
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Nav */}
      <div style={{ background: c.nav }} className="px-8 h-14 flex items-center justify-between border-b border-black/5">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold italic text-lg">{businessName}</span>}
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase">Book Your Date</div>
      </div>

      {/* Hero — split */}
      <div style={{ background: c.surface }} className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-[420px]">
        <div className="flex flex-col justify-center px-10 py-14 gap-6">
          <span style={{ color: c.accent }} className="text-2xl">✦</span>
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-5xl italic font-bold leading-tight">
            Every moment,<br />beautifully captured.
          </h1>
          <p style={{ color: c.body }} className="text-base leading-relaxed max-w-sm">
            {tagline || "Dreamy photo booth experiences for weddings and celebrations. Soft prints, lasting memories."}
          </p>
          <div className="flex gap-3 flex-wrap">
            <div style={{ background: c.brand, color: c.brandText }} className="px-7 py-3 rounded-full text-sm font-semibold tracking-wide uppercase cursor-default">Book Your Date</div>
            <div style={{ border: `2px solid ${c.brand}`, color: c.brand }} className="px-7 py-3 rounded-full text-sm font-semibold tracking-wide uppercase cursor-default">View Gallery</div>
          </div>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="relative w-56 h-72 rounded-2xl overflow-hidden rotate-1"
            style={{ boxShadow: `8px 8px 0px ${c.brand}66`, background: c.background }}>
            {galleryPreviews[0]
              ? <img src={galleryPreviews[0]} className="w-full h-full object-cover" alt="" />
              : <div className="w-full h-full flex items-center justify-center text-4xl opacity-20">📸</div>}
          </div>
        </div>
      </div>

      {/* Tags strip */}
      <div style={{ background: c.nav }} className="px-8 py-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} style={{ border: `1px solid ${c.brand}66`, color: c.body }} className="px-4 py-1.5 rounded-full text-xs font-medium cursor-default">{t}</span>
        ))}
      </div>

      {/* Gallery row */}
      <div style={{ background: c.background }} className="px-8 py-10">
        <p style={{ color: c.accent }} className="text-xs uppercase tracking-widest font-bold mb-4">Our Gallery</p>
        <div className="grid grid-cols-3 gap-3">
          {[0,1,2].map((i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden" style={{ background: c.surface }}>
              {galleryPreviews[i] ? <img src={galleryPreviews[i]} className="w-full h-full object-cover" alt="" /> : <div className="w-full h-full opacity-30 flex items-center justify-center" style={{ background: c.brand }}>📸</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// EARTHY (Grove) — split with accent bar, terracotta accent
// ─────────────────────────────────────────────────────────────
function EarthyPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      <div style={{ background: c.nav }} className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold italic">{businessName}</span>}
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-semibold">Book Your Date</div>
      </div>

      {/* Split hero */}
      <div className="flex min-h-[420px]">
        <div className="flex flex-col justify-center px-10 py-14 gap-6 flex-1">
          <div style={{ background: c.brand }} className="h-1 w-16 rounded" />
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-5xl italic font-bold leading-tight">
            Rooted in<br />the moment.
          </h1>
          <p style={{ color: c.body }} className="text-base leading-relaxed max-w-sm">
            {tagline || "Organic, warmly crafted photo experiences for every celebration worth remembering."}
          </p>
          <div className="flex gap-3 flex-wrap">
            <div style={{ background: c.brand, color: c.brandText }} className="px-7 py-3 rounded-full text-sm font-semibold cursor-default">Book Your Date</div>
            <div style={{ border: `2px solid ${c.brand}`, color: c.brand }} className="px-7 py-3 rounded-full text-sm font-semibold cursor-default">See Our Work</div>
          </div>
        </div>
        {/* Right: image with vertical accent bar */}
        <div className="hidden md:flex w-[42%] relative overflow-hidden">
          <div style={{ background: c.brand }} className="absolute left-0 top-0 bottom-0 w-1 z-10" />
          <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${c.surface} 0%, ${c.nav} 100%)` }}>
            {galleryPreviews[0] && <img src={galleryPreviews[0]} className="w-full h-full object-cover" alt="" />}
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div style={{ background: c.accent, color: c.nav }} className="py-3 overflow-hidden text-xs font-semibold uppercase tracking-widest opacity-80 text-center">
        {"Weddings · Birthdays · Corporate Events · Garden Parties · Elopements · ".repeat(3)}
      </div>

      {/* Feature blocks */}
      <div style={{ background: c.surface }} className="px-8 py-10 grid grid-cols-3 gap-4">
        {["Instant Prints", "Custom Props", "Digital Gallery"].map((feat, i) => (
          <div key={feat} className="p-5 rounded-xl" style={{ background: c.background, border: `1px solid ${c.brand}22` }}>
            <div style={{ color: c.brand }} className="text-xs font-bold uppercase tracking-widest mb-2">0{i + 1}</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="font-semibold">{feat}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAXIMALIST (Viva) — huge italic title, dark bg, marquee, pill tags
// ─────────────────────────────────────────────────────────────
function MaximalistPreview({ colors: c, font, businessName, tagline, logoPreview }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.nav, fontFamily: bf }}>
      {/* Top marquee strip */}
      <div style={{ borderBottom: `2px solid ${c.accent}40`, color: `${c.accent}60` }} className="py-3 overflow-hidden text-xl font-black text-center">
        {`${businessName.toUpperCase()} · BOLD · BEAUTIFUL · UNFORGETTABLE · `.repeat(4)}
      </div>

      {/* Nav */}
      <div className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-black italic text-xl">{businessName}</span>}
        <div className="flex gap-3 items-center">
          <div style={{ background: c.brand, color: c.brandText, border: `2px solid ${c.heading}` }} className="px-6 py-2 text-sm font-semibold cursor-default">Book Now</div>
          <div style={{ border: `2px solid ${c.heading}`, color: c.heading }} className="px-6 py-2 text-sm font-semibold cursor-default">Gallery</div>
        </div>
      </div>

      {/* Huge italic heading */}
      <div className="px-8 pt-8 pb-10">
        <h1 style={{ color: c.heading, fontFamily: hf, fontSize: "clamp(72px, 14vw, 160px)", lineHeight: 0.88 }} className="font-bold italic">
          {businessName.split(" ")[0] || "Viva"}
        </h1>
        <p style={{ color: c.accent }} className="text-xl font-semibold mt-4 tracking-wide max-w-lg">
          {tagline || "Photo booths for events that refuse to be boring."}
        </p>
        <div className="flex gap-3 mt-8 flex-wrap">
          {["Weddings", "Corporate", "Birthdays", "Galas", "School Events"].map((tag, i) => (
            <span key={tag} style={{
              background: [c.brand, c.accent, c.surface, c.accent, c.brand][i % 3],
              color: [c.brandText, c.nav, c.heading, c.nav, c.brandText][i % 3]
            }} className="px-4 py-2 rounded-full text-sm font-bold cursor-default">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom band */}
      <div style={{ background: c.brand }} className="px-8 py-8 flex items-center justify-between">
        <span style={{ color: c.brandText, fontFamily: hf }} className="text-2xl italic font-bold">Ready to make it unforgettable?</span>
        <div style={{ background: c.nav, color: c.heading, border: `2px solid ${c.heading}` }} className="px-8 py-3 font-bold text-sm cursor-default">LET'S TALK →</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LUXURY (NOIR) — dark overlay, centered, gold line, uppercase
// ─────────────────────────────────────────────────────────────
function LuxuryPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.nav, fontFamily: bf }}>
      {/* Hero: dark image overlay */}
      <div className="relative min-h-[420px] flex flex-col items-center justify-center overflow-hidden">
        {galleryPreviews[0]
          ? <img src={galleryPreviews[0]} className="absolute inset-0 w-full h-full object-cover" alt="" />
          : <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c.nav} 60%, ${c.surface} 100%)` }} />
        }
        <div className="absolute inset-0" style={{ background: `${c.nav}B8` }} />
        <div className="relative z-10 text-center px-8 flex flex-col items-center gap-6">
          <p style={{ color: c.accent }} className="text-xs tracking-[0.35em] uppercase font-medium">Private Photo Booth Experiences</p>
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-4xl md:text-6xl italic font-normal leading-tight max-w-2xl">
            An evening worth remembering.
          </h1>
          <div style={{ background: c.accent }} className="h-px w-16" />
          <p style={{ color: `${c.heading}99` }} className="text-xs tracking-widest uppercase">Bespoke. Curated. Considered.</p>
          <div className="flex gap-4 mt-2">
            <div style={{ border: `1px solid ${c.accent}`, color: c.accent }} className="px-8 py-3 text-xs tracking-widest uppercase cursor-default">Enquire Now</div>
            <div style={{ border: `1px solid ${c.heading}44`, color: `${c.heading}88` }} className="px-8 py-3 text-xs tracking-widest uppercase cursor-default">View Gallery</div>
          </div>
        </div>
      </div>

      {/* Nav (shown below hero) */}
      <div style={{ background: c.surface, borderTop: `1px solid ${c.accent}33` }} className="px-8 py-5 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-6 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold tracking-widest text-sm uppercase">{businessName}</span>}
        <div className="flex gap-8 text-xs tracking-widest uppercase" style={{ color: `${c.heading}60` }}>
          <span>Gallery</span><span>Pricing</span><span>Contact</span>
        </div>
      </div>

      {/* Services */}
      <div style={{ background: c.background }} className="px-8 py-10 grid grid-cols-3 gap-6">
        {["Bespoke Setup", "Instant Prints", "Digital Gallery"].map((s, i) => (
          <div key={s} style={{ borderTop: `1px solid ${c.accent}44` }} className="pt-5">
            <div style={{ color: c.accent }} className="text-xs tracking-widest uppercase mb-2">0{i + 1}</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="text-sm italic">{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MINIMAL (Frame Studio) — dark, editorial, giant faded number
// ─────────────────────────────────────────────────────────────
function MinimalPreview({ colors: c, font, businessName, tagline, logoPreview }: P) {
  const hf = font?.headingCss ?? "inherit";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.nav, fontFamily: bf }}>
      {/* Nav */}
      <div className="px-8 h-14 flex items-center justify-between" style={{ borderBottom: `1px solid ${c.accent}22` }}>
        {logoPreview ? <img src={logoPreview} className="h-6 w-auto" alt="" /> : <span style={{ color: `${c.heading}55`, fontFamily: bf }} className="text-[10px] uppercase tracking-[0.45em]">{businessName}</span>}
        <div style={{ color: `${c.accent}80` }} className="text-xs uppercase tracking-widest">Portfolio &nbsp;·&nbsp; Pricing &nbsp;·&nbsp; Contact</div>
      </div>

      {/* Hero */}
      <div className="relative px-8 pt-16 pb-20 overflow-hidden min-h-[360px] flex flex-col justify-center">
        {/* Giant watermark */}
        <span style={{ color: c.heading, opacity: 0.04, fontFamily: hf }} className="absolute right-0 bottom-0 font-bold text-[260px] leading-none select-none pointer-events-none">500</span>
        <p style={{ color: `${c.heading}44` }} className="text-[10px] uppercase tracking-[0.45em] mb-12">Photo Booth Experiences</p>
        <h1 style={{ color: c.heading, fontFamily: hf, fontSize: "clamp(48px, 7vw, 100px)", lineHeight: 0.92 }} className="font-bold tracking-tight mb-8">
          The booth.<br />
          <span style={{ color: `${c.heading}55` }}>Designed</span><br />
          for the room.
        </h1>
        <p style={{ color: `${c.heading}60` }} className="max-w-sm text-sm leading-relaxed">
          {tagline || "Handcrafted photo booth rentals with a timeless touch."}
        </p>
        <div className="flex gap-4 mt-8">
          <div style={{ background: c.heading, color: c.nav }} className="px-8 py-3 text-xs uppercase tracking-widest cursor-default">View Work</div>
          <div style={{ border: `1px solid ${c.heading}44`, color: `${c.heading}88` }} className="px-8 py-3 text-xs uppercase tracking-widest cursor-default">Enquire</div>
        </div>
      </div>

      {/* Numbered features */}
      <div style={{ borderTop: `1px solid ${c.accent}22`, background: c.surface }} className="px-8 py-10 grid grid-cols-3 gap-6">
        {["Custom Setup", "Film Prints", "Digital Archive"].map((f, i) => (
          <div key={f}>
            <div style={{ color: c.accent }} className="text-xs font-bold mb-2">0{i + 1}</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="font-semibold mb-1">{f}</div>
            <div style={{ color: `${c.body}77` }} className="text-xs leading-relaxed">Premium quality. Delivered fast.</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PLAYFUL (Snap Happy) — dark + colorful blobs, ALL CAPS, bento grid
// ─────────────────────────────────────────────────────────────
function PlayfulPreview({ colors: c, font, businessName, tagline, logoPreview }: P) {
  const hf = font?.headingCss ?? "inherit";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.nav, fontFamily: bf }}>
      {/* Hero with blobs */}
      <div className="relative px-8 pt-6 pb-10 min-h-[360px] flex items-center overflow-hidden">
        {/* Colorful glow blobs */}
        <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-20" style={{ background: c.brand }} />
        <div className="absolute bottom-1/4 left-8 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-20" style={{ background: c.accent }} />
        {/* Sticker icons */}
        <span style={{ color: c.brand }} className="absolute top-6 left-10 text-4xl pointer-events-none select-none font-black">✦</span>
        <span style={{ color: c.accent }} className="absolute top-10 right-16 text-3xl pointer-events-none select-none">★</span>
        <span style={{ color: c.brand }} className="absolute bottom-12 right-1/3 text-2xl pointer-events-none select-none">◆</span>

        <div className="relative z-10">
          <p style={{ color: c.brand }} className="font-black text-xs uppercase tracking-[0.35em] mb-5">📸 Photo Booth Rentals</p>
          <div style={{ fontFamily: hf, lineHeight: 0.9, fontWeight: 900 }}>
            <div style={{ color: c.heading, fontSize: "clamp(52px, 10vw, 100px)" }}>SNAP</div>
            <div style={{ color: c.brand, fontSize: "clamp(52px, 10vw, 100px)" }}>HAPPY</div>
          </div>
          <p style={{ color: `${c.heading}60` }} className="text-base mt-5 max-w-xs">
            {tagline || "The most fun photo booth rental around."}
          </p>
          <div className="flex gap-3 mt-6">
            <div style={{ background: c.brand, color: c.brandText }} className="px-7 py-3 rounded-full font-bold cursor-default">Book Now 🎉</div>
            <div style={{ background: c.surface, color: c.heading }} className="px-7 py-3 rounded-full font-bold cursor-default">See Work</div>
          </div>
        </div>
      </div>

      {/* Bento grid */}
      <div style={{ background: c.surface }} className="px-8 py-8 grid grid-cols-3 gap-3">
        {[["🎂","Birthday Parties"], ["🎓","Graduations"], ["💍","Weddings"], ["🎉","School Events"], ["💼","Corporate"], ["✨","Parties"]].map(([emoji, label]) => (
          <div key={label} style={{ background: c.background, border: `2px solid ${c.brand}22` }} className="rounded-2xl p-4 text-center">
            <div className="text-2xl mb-1">{emoji}</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="text-xs font-bold">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ELEGANT — centered hero with image overlay, alternating panels
// ─────────────────────────────────────────────────────────────
function ElegantPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Hero with overlay */}
      <div className="relative min-h-[380px] flex items-center justify-center text-center overflow-hidden">
        {galleryPreviews[0]
          ? <img src={galleryPreviews[0]} className="absolute inset-0 w-full h-full object-cover" alt="" />
          : <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c.nav} 40%, ${c.surface} 100%)` }} />
        }
        <div className="absolute inset-0" style={{ background: `${c.nav}CC` }} />
        <div className="relative z-10 px-8 flex flex-col items-center gap-4">
          {logoPreview ? <img src={logoPreview} className="h-8 w-auto mb-2" alt="" /> : <p style={{ color: `${c.heading}66` }} className="text-[10px] uppercase tracking-[0.4em] mb-2">{businessName}</p>}
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-4xl md:text-6xl italic font-normal leading-tight">
            Moments made beautiful.
          </h1>
          <div className="flex gap-4 mt-4">
            <div style={{ border: `1px solid ${c.accent}`, color: c.accent }} className="px-8 py-3 text-xs tracking-widest uppercase cursor-default">View Portfolio</div>
            <div style={{ background: c.accent, color: c.nav }} className="px-8 py-3 text-xs tracking-widest uppercase cursor-default">Book Now</div>
          </div>
        </div>
      </div>

      {/* Alternating panels */}
      {[["WEDDINGS", "From ceremony to reception, a booth that matches your aesthetic."],
        ["CORPORATE", "Branded, polished, seamlessly integrated into your event."]].map(([label, desc], i) => (
        <div key={label} className={`flex items-stretch min-h-[120px] ${i % 2 ? "flex-row-reverse" : ""}`}>
          <div style={{ background: c.surface }} className="w-2/5 hidden md:block overflow-hidden">
            {galleryPreviews[i + 1] ? <img src={galleryPreviews[i + 1]} className="w-full h-full object-cover" alt="" /> : <div className="w-full h-full" style={{ background: c.nav }} />}
          </div>
          <div className="flex-1 px-10 flex flex-col justify-center" style={{ background: c.background }}>
            <p style={{ color: c.accent }} className="text-[10px] font-semibold uppercase tracking-widest mb-2">{label}</p>
            <p style={{ color: c.body }} className="text-sm leading-relaxed max-w-xs">{desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// VINTAGE — full-bg image, brown overlay, ornamental divider
// ─────────────────────────────────────────────────────────────
function VintagePreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  return (
    <div style={{ fontFamily: bf }}>
      {/* Hero: full image */}
      <div className="relative min-h-[420px] flex items-center justify-center text-center overflow-hidden">
        {galleryPreviews[0]
          ? <img src={galleryPreviews[0]} className="absolute inset-0 w-full h-full object-cover" alt="" />
          : <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c.nav} 0%, ${c.surface} 100%)` }} />
        }
        <div className="absolute inset-0" style={{ background: `${c.nav}99` }} />
        <div className="relative z-10 flex flex-col items-center gap-4 px-8">
          {logoPreview && <img src={logoPreview} className="h-8 w-auto mb-2" alt="" />}
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-5xl italic font-black leading-tight">
            Where Every Click<br />Tells a Story
          </h1>
          {/* Ornamental divider */}
          <div className="flex items-center gap-3 w-48">
            <div style={{ background: `${c.accent}66` }} className="h-px flex-1" />
            <span style={{ color: `${c.accent}80` }} className="text-xs">◆</span>
            <div style={{ background: `${c.accent}66` }} className="h-px flex-1" />
          </div>
          <p style={{ color: `${c.heading}CC` }} className="text-base font-light max-w-sm">
            {tagline || "Handcrafted photo booth rentals with a timeless touch."}
          </p>
          <div className="flex gap-4 mt-2">
            <div style={{ border: `2px solid ${c.heading}CC`, color: c.heading }} className="px-7 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold cursor-default">View Packages</div>
            <div style={{ border: `2px solid ${c.accent}`, color: c.accent }} className="px-7 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold cursor-default">Book Now</div>
          </div>
        </div>
      </div>

      {/* Cream section */}
      <div style={{ background: c.background }} className="px-8 py-10 text-center">
        <p style={{ color: c.accent }} className="text-xs font-bold uppercase tracking-widest mb-3">The Experience</p>
        <h2 style={{ color: c.heading, fontFamily: hf }} className="text-3xl italic mb-6">A Story in Every Shot</h2>
        <div className="grid grid-cols-3 gap-4">
          {["Quality Props", "Instant Prints", "Digital Archive"].map((s, i) => (
            <div key={s} style={{ borderTop: `2px solid ${c.accent}44` }} className="pt-4">
              <div style={{ color: c.accent }} className="text-xs font-bold mb-1 uppercase tracking-wider">0{i + 1}</div>
              <div style={{ color: c.heading, fontFamily: hf }} className="text-sm font-semibold italic">{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// WEDDING — cream/white, service icons, numbered steps
// ─────────────────────────────────────────────────────────────
function WeddingPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  const services = [
    { icon: "✦", title: "Open-Air Booth" },
    { icon: "◈", title: "Enclosed Booth" },
    { icon: "❋", title: "GIF + Slow-Mo" },
    { icon: "◎", title: "Instant Prints" },
  ];
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Nav */}
      <div style={{ background: c.nav, borderBottom: `1px solid ${c.accent}22` }} className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold italic">{businessName}</span>}
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-semibold">Book Your Date</div>
      </div>

      {/* Hero */}
      <div className="grid md:grid-cols-2 gap-0 min-h-[360px]">
        <div className="flex flex-col justify-center px-10 py-12 gap-5">
          <p style={{ color: c.accent }} className="text-xs uppercase tracking-widest font-semibold">A Photo Booth Built for Weddings</p>
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-4xl italic font-bold leading-tight">
            {businessName}
          </h1>
          <p style={{ color: c.body }} className="text-sm leading-relaxed max-w-sm">
            {tagline || "Guests strike a pose, prints come out in seconds, and everyone leaves with something to keep."}
          </p>
          <div className="flex gap-3">
            <div style={{ background: c.brand, color: c.brandText }} className="px-6 py-3 rounded-full text-sm font-semibold cursor-default">View Packages</div>
            <div style={{ border: `2px solid ${c.brand}`, color: c.brand }} className="px-6 py-3 rounded-full text-sm font-semibold cursor-default">See Gallery</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-0">
          {galleryPreviews.slice(0, 4).map((src, i) => (
            <div key={i} className="overflow-hidden aspect-square" style={{ background: c.surface }}>
              <img src={src} className="w-full h-full object-cover" alt="" />
            </div>
          ))}
          {galleryPreviews.length < 4 && Array.from({ length: 4 - galleryPreviews.length }).map((_, i) => (
            <div key={`ph-${i}`} className="aspect-square flex items-center justify-center text-4xl opacity-20" style={{ background: c.surface }}>📸</div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div style={{ background: c.surface }} className="px-8 py-8 grid grid-cols-4 gap-3">
        {services.map((s) => (
          <div key={s.title} style={{ background: c.background, border: `1px solid ${c.accent}33` }} className="rounded-xl p-4 text-center">
            <div style={{ color: c.accent }} className="text-xl mb-2">{s.icon}</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="text-xs font-semibold italic">{s.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// HOLIDAY (Shimmer Co.) — season cards grid, editorial points
// ─────────────────────────────────────────────────────────────
function HolidayPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  const seasons = [
    { label: "Weddings",        tagline: "Celebrate your perfect day" },
    { label: "Birthday Parties", tagline: "Make every year memorable" },
    { label: "Corporate Events", tagline: "Elevate your next gathering" },
    { label: "Holiday Parties",  tagline: "Festive moments that last" },
  ];
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Nav */}
      <div style={{ background: c.nav }} className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold">{businessName}</span>}
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-semibold">Book Now</div>
      </div>

      {/* Hero: image with bottom overlay */}
      <div className="relative h-64 overflow-hidden flex items-end">
        {galleryPreviews[0]
          ? <img src={galleryPreviews[0]} className="absolute inset-0 w-full h-full object-cover" alt="" />
          : <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c.surface} 0%, ${c.nav} 100%)` }} />
        }
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.nav}E0 0%, transparent 50%)` }} />
        <div className="relative z-10 px-8 pb-8">
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-4xl font-bold italic">{businessName}</h1>
          <p style={{ color: `${c.heading}99` }} className="text-sm mt-1">{tagline || "Festive moments that last a lifetime."}</p>
        </div>
      </div>

      {/* Season cards */}
      <div className="px-8 py-8 grid grid-cols-2 gap-3">
        {seasons.map((s, i) => (
          <div key={s.label} className="relative rounded-xl overflow-hidden min-h-[100px] flex flex-col justify-end p-4"
            style={{ background: [c.surface, c.nav, c.surface, c.nav][i % 2] }}>
            <div style={{ color: c.heading, fontFamily: hf }} className="font-bold text-sm">{s.label}</div>
            <div style={{ color: `${c.body}99` }} className="text-xs mt-0.5">{s.tagline}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PROM (Crown & Frame) — dark dramatic, numbered occasions
// ─────────────────────────────────────────────────────────────
function PromPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "'Georgia', serif";
  const bf = font?.bodyCss ?? "inherit";
  const occasions = [
    { num: "01", label: "WEDDINGS",         tagline: "A frame for your forever" },
    { num: "02", label: "PROMS & GALAS",     tagline: "The night everyone remembers" },
    { num: "03", label: "CORPORATE",         tagline: "Branded moments that stick" },
    { num: "04", label: "BIRTHDAYS",         tagline: "Every age deserves a frame" },
  ];
  return (
    <div style={{ background: c.nav, fontFamily: bf }}>
      {/* Full-screen hero */}
      <div className="relative min-h-[380px] flex flex-col items-center justify-center overflow-hidden">
        {galleryPreviews[0]
          ? <img src={galleryPreviews[0]} className="absolute inset-0 w-full h-full object-cover" alt="" />
          : <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${c.nav} 0%, ${c.surface} 100%)` }} />
        }
        <div className="absolute inset-0" style={{ background: `${c.nav}BB` }} />
        <div className="relative z-10 text-center px-8">
          {logoPreview ? <img src={logoPreview} className="h-8 w-auto mx-auto mb-5" alt="" /> : <p style={{ color: `${c.heading}55` }} className="text-[10px] uppercase tracking-[0.4em] mb-5">{businessName}</p>}
          <h1 style={{ color: c.heading, fontFamily: hf }} className="text-5xl italic font-bold leading-tight mb-4">
            {businessName}
          </h1>
          <p style={{ color: `${c.heading}88` }} className="text-sm max-w-sm mx-auto">{tagline || "Elegant photo booth experiences for your most memorable moments."}</p>
          <div className="flex gap-4 justify-center mt-6">
            <div style={{ background: c.brand, color: c.brandText }} className="px-8 py-3 font-semibold cursor-default">{businessName}</div>
            <div style={{ border: `1px solid ${c.heading}55`, color: `${c.heading}88` }} className="px-8 py-3 font-semibold cursor-default">Gallery</div>
          </div>
        </div>
      </div>

      {/* Occasions list */}
      <div style={{ background: c.background }} className="px-8 py-8">
        {occasions.map((o) => (
          <div key={o.num} style={{ borderBottom: `1px solid ${c.accent}22` }} className="flex items-center gap-6 py-4">
            <span style={{ color: `${c.accent}66` }} className="text-xs font-semibold w-8 flex-shrink-0">{o.num}</span>
            <span style={{ color: c.heading, fontFamily: hf }} className="font-semibold flex-1">{o.label}</span>
            <span style={{ color: `${c.body}77` }} className="text-xs italic hidden sm:block">{o.tagline}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// BIRTHDAY (Confetti Co.) — warm bg, polaroid fan, color tags
// ─────────────────────────────────────────────────────────────
function BirthdayPreview({ colors: c, font, businessName, tagline, logoPreview, galleryPreviews }: P) {
  const hf = font?.headingCss ?? "inherit";
  const bf = font?.bodyCss ?? "inherit";
  const rotations = ["rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];
  const occasions = ["Weddings", "Birthday Parties", "Corporate Events", "Baby Showers", "Graduation", "Sweet 16"];
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Nav */}
      <div style={{ background: c.nav }} className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-7 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold">{businessName}</span>}
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-bold">Book Now 🎉</div>
      </div>

      {/* Hero */}
      <div className="px-8 pt-10 pb-6">
        <span style={{ background: `${c.brand}22`, color: c.brand }} className="inline-block text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">📸 Photo Booth Rentals</span>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 style={{ color: c.heading, fontFamily: hf }} className="text-4xl font-bold leading-tight mb-4">
              Make it <span style={{ color: c.brand }}>memorable.</span>
            </h1>
            <p style={{ color: c.body }} className="text-sm leading-relaxed mb-6">
              {tagline || "Professional photo booth experiences for weddings, birthdays, and every celebration."}
            </p>
            <div className="flex gap-3 flex-wrap">
              <div style={{ background: c.brand, color: c.brandText }} className="px-6 py-2.5 rounded-full font-bold text-sm cursor-default">Get a Quote</div>
              <div style={{ border: `2px solid ${c.brand}`, color: c.brand }} className="px-6 py-2.5 rounded-full font-bold text-sm cursor-default">View Gallery</div>
            </div>
          </div>
          {/* Polaroid fan */}
          <div className="relative h-48 flex items-center justify-center">
            {galleryPreviews.slice(0, 4).map((src, i) => (
              <div key={i} className={`absolute w-28 h-32 bg-white shadow-lg p-1.5 ${rotations[i]}`}
                style={{ left: `${i * 20}%`, zIndex: i }}>
                <img src={src} className="w-full h-full object-cover" alt="" />
              </div>
            ))}
            {galleryPreviews.length === 0 && [0,1,2,3].map((i) => (
              <div key={i} className={`absolute w-28 h-32 bg-white shadow-lg p-1.5 ${rotations[i]} flex items-center justify-center text-3xl`}
                style={{ left: `${i * 20}%`, zIndex: i, background: [c.surface, c.nav, c.surface, c.background][i] }}>
                📸
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Occasion tags */}
      <div style={{ background: c.surface }} className="px-8 py-6 flex flex-wrap gap-2">
        {occasions.map((o, i) => (
          <span key={o} style={{
            background: [c.brand, c.accent, c.brand, c.accent, c.brand, c.accent][i % 2] + "22",
            color: [c.brand, c.accent][i % 2],
            border: `1px solid ${[c.brand, c.accent][i % 2]}44`
          }} className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-default">
            {o}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CORPORATE (Frame & Co.) — white, huge heading + brand accent
// ─────────────────────────────────────────────────────────────
function CorporatePreview({ colors: c, font, businessName, tagline, logoPreview }: P) {
  const hf = font?.headingCss ?? "inherit";
  const bf = font?.bodyCss ?? "inherit";
  const features = [
    { heading: "Custom branded prints",   body: "Every print carries your logo, colors, and event name." },
    { heading: "Digital gallery same day", body: "All photos delivered to a shareable link before guests leave." },
    { heading: "Pixel-perfect overlays",  body: "Approve your branded overlay design in advance." },
    { heading: "Up in under 30 minutes",  body: "Our team handles setup, breakdown, and troubleshooting." },
  ];
  return (
    <div style={{ background: c.background, fontFamily: bf }}>
      {/* Nav */}
      <div style={{ background: c.nav, borderBottom: `1px solid ${c.accent}22` }} className="px-8 h-14 flex items-center justify-between">
        {logoPreview ? <img src={logoPreview} className="h-6 w-auto" alt="" /> : <span style={{ color: c.heading, fontFamily: hf }} className="font-bold">{businessName}</span>}
        <div className="flex gap-5 text-xs" style={{ color: `${c.body}88` }}>
          <span>Events</span><span>Features</span><span>Pricing</span>
        </div>
        <div style={{ background: c.brand, color: c.brandText }} className="px-5 py-2 rounded-full text-xs font-semibold">Request Quote</div>
      </div>

      {/* Hero */}
      <div className="px-8 pt-14 pb-10 text-center max-w-3xl mx-auto">
        <span style={{ color: c.brand }} className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-5">Photo Booth Rentals for Every Event</span>
        <h1 style={{ color: c.heading, fontFamily: hf, fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 0.92 }} className="font-bold tracking-tight mb-6">
          Photo booths<br /><span style={{ color: c.brand }}>for every moment.</span>
        </h1>
        <p style={{ color: c.body }} className="text-base max-w-xl mx-auto mb-8">
          {tagline || "Premium photo booths for weddings, galas, corporate events, and private occasions."}
        </p>
        <div className="flex gap-3 justify-center">
          <div style={{ background: c.brand, color: c.brandText }} className="px-8 py-3 rounded-full font-semibold cursor-default">Get a Quote →</div>
          <div style={{ border: `2px solid ${c.brand}`, color: c.brand }} className="px-8 py-3 rounded-full font-semibold cursor-default">See Our Work</div>
        </div>
      </div>

      {/* Feature grid */}
      <div style={{ background: c.surface, borderTop: `1px solid ${c.accent}22` }} className="px-8 py-8 grid grid-cols-2 gap-4">
        {features.map((f) => (
          <div key={f.heading} style={{ background: c.background, border: `1px solid ${c.accent}22` }} className="rounded-xl p-5">
            <div style={{ color: c.brand }} className="text-xs font-bold uppercase tracking-widest mb-2">Feature</div>
            <div style={{ color: c.heading, fontFamily: hf }} className="font-semibold text-sm mb-1">{f.heading}</div>
            <div style={{ color: c.body }} className="text-xs">{f.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
