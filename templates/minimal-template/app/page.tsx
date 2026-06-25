import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const features = [
  { num: "01", title: "Custom Setup",       desc: "Designed around your palette, signage, and venue aesthetic."        },
  { num: "02", title: "Film Prints",         desc: "Premium paper prints, same-night takeaways. Guests keep them."      },
  { num: "03", title: "Digital Archive",     desc: "Full high-res gallery delivered within 24 hours."                   },
  { num: "04", title: "On-Site Team",        desc: "Our staff run the booth so you never have to think about it."      },
  { num: "05", title: "Props + Backdrops",   desc: "Curated selection matched to your event theme and palette."         },
  { num: "06", title: "Unlimited Sessions",  desc: "Guests return as many times as they like during your booking."      },
];

const eventTypes = [
  { type: "Weddings",              bullets: ["Matches your florals and palette", "Unlimited guest sessions", "Keepsake prints for every table", "Guestbook add-on available"] },
  { type: "Corporate Events",      bullets: ["Custom branded overlay", "Bulk digital delivery", "Real-time social sharing", "Post-event analytics report"] },
  { type: "Birthday Parties",      bullets: ["Themed props included", "Instant social sharing", "Same-night print takeaways", "Flexible half-day bookings"] },
  { type: "Galas and Charity",     bullets: ["Elegant minimal setup", "VIP experience add-ons", "Silent auction tie-in options", "White-glove staff throughout"] },
];

const tagline = ["Weddings", "Corporate", "Birthdays", "Galas", "Activations", "Graduations", "Private Dinners", "Charity Events"];

const stripPhotos = [
  { id: "1778641603107-850c6a5f66c0", alt: "Photo booth setup" },
  { id: "1582510870942-6b1b57c94992", alt: "Guests in photo booth" },
  { id: "1739523915726-11090b742006", alt: "Modern photo booth" },
];

export default function Home() {
  return (
    <>
      {/* ── HERO: dark, full-viewport, editorial ── */}
      <section className="bg-ink text-white min-h-screen flex flex-col relative overflow-hidden">
        {/* Giant watermark number */}
        <span
          className="absolute right-0 bottom-0 text-white font-bold leading-none select-none pointer-events-none"
          style={{ fontSize: "clamp(200px, 35vw, 520px)", opacity: 0.04, lineHeight: 0.85, animation: "slow-pulse 8s ease-in-out infinite" }}
          aria-hidden
        >
          500
        </span>

        <div className="max-w-7xl mx-auto w-full px-8 flex-1 flex flex-col justify-center pt-24 pb-12 relative z-10">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.45em] text-white/35 mb-16">Frame Studio</p>
            <h1 className="font-bold leading-[0.92] tracking-tight text-white mb-10" style={{ fontSize: "clamp(56px, 9vw, 120px)" }}>
              The booth.<br />
              <span className="text-white/50">Designed</span><br />
              for the room.
            </h1>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed mb-12 tracking-wide">
              Premium photo booths for weddings, galas, corporate events, and private occasions.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/contact"
                className="px-8 py-3.5 bg-white text-ink text-[10px] uppercase tracking-widest font-medium hover:bg-white/90 transition-colors">
                Book a date
              </Link>
              <Link href="/gallery"
                className="px-8 py-3.5 border border-white/25 text-white text-[10px] uppercase tracking-widest hover:border-white/60 transition-colors">
                View gallery
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Trust strip */}
        <div className="relative z-10 border-t border-white/8 px-8 pt-8 pb-10 max-w-7xl mx-auto w-full">
          <p className="text-[9px] uppercase tracking-[0.45em] text-white/25 mb-5">Trusted for every occasion</p>
          <div className="flex flex-wrap gap-3">
            {tagline.map((tag) => (
              <span key={tag} className="text-[9px] uppercase tracking-widest text-white/40 border border-white/12 px-4 py-2">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO STRIP: full-bleed, 3 images, no gap ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 h-auto sm:h-[340px]">
        {stripPhotos.map(({ id, alt }) => (
          <div key={id} className="relative h-[220px] sm:h-full overflow-hidden group">
            <Image
              src={`${UNSPLASH}${id}?w=700&h=340&fit=crop&q=80`}
              alt={alt}
              fill
              className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
              sizes="33vw"
            />
          </div>
        ))}
      </div>

      {/* ── SCROLLING TAG MARQUEE ── */}
      <div className="overflow-hidden border-y border-border bg-surface py-3">
        <div
          className="flex gap-10 whitespace-nowrap"
          style={{ animation: "marquee-left 22s linear infinite", width: "max-content" }}
        >
          {[...tagline, ...tagline, ...tagline].map((tag, i) => (
            <span key={i} className="text-[9px] uppercase tracking-[0.4em] text-mid">
              {tag}&nbsp;&nbsp;◆
            </span>
          ))}
        </div>
      </div>

      {/* ── STATEMENT ── */}
      <section className="bg-white py-28 md:py-36 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
          {/* Left: big statement */}
          <FadeIn className="md:w-[60%]">
            <p className="text-[10px] uppercase tracking-[0.4em] text-mid mb-10">[ 01 ]&nbsp;&nbsp;Our philosophy</p>
            <p className="text-3xl md:text-[2.5rem] font-light leading-snug text-ink max-w-2xl">
              We build photo booth setups that{" "}
              <span className="border-b-2 border-ink font-medium">disappear into the venue</span>
              {" "}so your guests remember the moment,{" "}
              <span className="border-b-2 border-ink font-medium">not the equipment</span>.
            </p>
          </FadeIn>
          {/* Right: editorial stat block */}
          <FadeIn direction="left" delay={150} className="md:w-[40%] flex flex-col gap-px bg-border self-stretch">
            <div className="bg-white p-8 flex-1 flex flex-col justify-center">
              <p className="text-[60px] md:text-[80px] font-bold leading-none text-ink mb-2">500+</p>
              <p className="text-[10px] uppercase tracking-widest text-mid">Events delivered</p>
            </div>
            <div className="bg-surface p-8 flex-1 flex flex-col justify-center">
              <p className="text-[60px] md:text-[80px] font-bold leading-none text-ink mb-2">12k+</p>
              <p className="text-[10px] uppercase tracking-widest text-mid">Prints taken home</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FEATURE SECTION: DARK — the visual centrepiece ── */}
      <section className="bg-dark py-28 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
          {/* Left label */}
          <div className="md:w-44 flex-shrink-0">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4">[ 02 ]</p>
            <p className="text-sm text-white font-medium tracking-wide leading-relaxed">Frame<br />includes</p>
            <div className="w-px h-16 bg-white/10 mt-6" />
          </div>
          {/* Tile grid — white on dark */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/8">
            {features.map(({ num, title, desc }, i) => (
              <FadeIn key={num} delay={i * 60}
                className="bg-dark p-8 group hover:bg-white/5 transition-colors duration-200 cursor-default">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/25 mb-6">{num}</p>
                <h3 className="text-sm font-medium text-white mb-3">{title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPLIT COMPARISON: photo behind, two text columns ── */}
      <section className="relative min-h-[560px] md:h-[500px]">
        <Image
          src={`${UNSPLASH}1768508950243-16fd93e88d7f?w=1600&h=500&fit=crop&q=80`}
          alt="Event with Frame booth"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 flex items-center px-8 py-16 md:py-0">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <FadeIn className="text-white">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/35 mb-6">[ 03 ]&nbsp;&nbsp;For planners</p>
              <h2 className="text-xl md:text-2xl font-medium mb-8">Why planners choose Frame</h2>
              <ul className="space-y-4">
                {["Arrives 90 minutes early, fully set before doors open", "One contact, one invoice, no subcontractors", "White-glove teardown with zero cleanup for your team", "Post-event analytics and print counts included"].map(item => (
                  <li key={item} className="flex gap-3 text-sm text-white/70">
                    <span className="text-white/25 mt-0.5 flex-shrink-0">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn direction="left" delay={150} className="text-white">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/35 mb-6">For guests</p>
              <h2 className="text-xl md:text-2xl font-medium mb-8">What guests experience</h2>
              <ul className="space-y-4">
                {["Instant prints to take home the same night", "Digital copies texted or emailed on the spot", "Props, lighting, and a backdrop that photographs beautifully", "A reason to keep coming back to the booth all night"].map(item => (
                  <li key={item} className="flex gap-3 text-sm text-white/70">
                    <span className="text-white/25 mt-0.5 flex-shrink-0">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── EVENT TYPE CARDS ── */}
      <section className="bg-surface py-28 px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.4em] text-mid mb-4">[ 04 ]</p>
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">Built for every occasion.</h2>
            <p className="text-sm text-mid mb-16 max-w-lg leading-relaxed">
              From black-tie galas to garden parties, Frame adapts to the event.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {eventTypes.map(({ type, bullets }, i) => (
              <FadeIn key={type} delay={i * 80}
                className="bg-white p-8 group hover:bg-ink transition-all duration-300 cursor-default">
                <h3 className="text-sm font-medium text-ink mb-6 group-hover:text-white transition-colors">{type}</h3>
                <ul className="space-y-3 mb-8">
                  {bullets.map(b => (
                    <li key={b} className="flex gap-3 text-sm text-mid group-hover:text-white/50 transition-colors">
                      <span className="text-border group-hover:text-white/25 mt-0.5 flex-shrink-0 text-xs">+</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[10px] uppercase tracking-widest text-mid group-hover:text-white/40 transition-colors">Enquire →</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESOURCE GRID ── */}
      <section className="bg-white py-28 px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.4em] text-mid mb-16">[ 05 ]&nbsp;&nbsp;Get started</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { num: "01", label: "Plan your event",  action: "Start planning →", href: "/contact", dark: true  },
              { num: "02", label: "See the booth",    action: "View gallery →",   href: "/gallery", dark: false },
              { num: "03", label: "Browse pricing",   action: "See packages →",   href: "/pricing", dark: false },
              { num: "04", label: "Get in touch",     action: "Contact us →",     href: "/contact", dark: false },
            ].map(({ num, label, action, href, dark }) => (
              <Link key={label} href={href}
                className={`relative overflow-hidden ${dark ? "bg-ink text-white" : "bg-white text-ink"} p-10 flex flex-col justify-between h-60 group hover:opacity-90 transition-opacity`}>
                {/* Watermark number */}
                <span
                  className={`absolute right-4 bottom-2 font-bold leading-none select-none pointer-events-none ${dark ? "text-white" : "text-ink"}`}
                  style={{ fontSize: "96px", opacity: 0.06 }}
                  aria-hidden
                >
                  {num}
                </span>
                <span className={`text-[10px] uppercase tracking-widest ${dark ? "text-white/35" : "text-mid"} relative z-10`}>{label}</span>
                <span className="text-xs font-medium tracking-wide group-hover:underline underline-offset-2 relative z-10">{action}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL STRIP ── */}
      <section className="bg-ink text-white py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-8">[ 06 ]&nbsp;&nbsp;From our clients</p>
            <blockquote className="text-2xl md:text-3xl font-light italic text-white/75 leading-snug mb-8">
              "The booth blended perfectly into our venue. Our guests were obsessed."
            </blockquote>
            <p className="text-[10px] uppercase tracking-widest text-white/35">The Aldrich Event, 2024</p>
          </FadeIn>
          <FadeIn direction="left" delay={150}>
            {/* Full-bleed gallery preview */}
            <div className="grid grid-cols-2 gap-2">
              {["1623344106769-2c464a579b15", "1746587224861-521244472226", "1582510871461-27ff4aafa053", "1621374798732-33cc0c4a6f1b"].map(id => (
                <div key={id} className="relative aspect-square overflow-hidden">
                  <Image
                    src={`${UNSPLASH}${id}?w=300&h=300&fit=crop&q=80`}
                    alt="Event photo"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="200px"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-white py-24 px-8 border-t border-border relative overflow-hidden">
        {/* Watermark */}
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 font-bold leading-none text-ink select-none pointer-events-none"
          style={{ fontSize: "clamp(100px, 20vw, 280px)", opacity: 0.04 }}
          aria-hidden
        >
          Frame
        </span>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-mid mb-4">[ 07 ]&nbsp;&nbsp;Book a date</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">Your event. Our booth.</h2>
          </div>
          <Link href="/contact"
            className="flex-shrink-0 px-10 py-4 bg-ink text-white text-[10px] uppercase tracking-widest hover:bg-dark transition-colors">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
