import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const UNSPLASH = "https://images.unsplash.com/photo-";

const stats = [
  { number: "[###]", label: "Weddings Captured" },
  { number: "[###]", label: "Happy Couples" },
  { number: "[##]", label: "Cities Served" },
  { number: "[###k]", label: "Photos Delivered" },
];

const values = [
  {
    title: "Elegance in Every Detail",
    description: "From our equipment to our presentation, we care about the little things because so do you.",
  },
  {
    title: "Seamless on Your Day",
    description: "We set up early, troubleshoot quietly, and stay out of the way while always being exactly where we are needed.",
  },
  {
    title: "Memories That Last",
    description: "Every print, every digital file, every guest book page is a keepsake your family will treasure for generations.",
  },
];

const team = [
  { name: "[Name]", role: "Founder and Lead", photo: "1494790108377-be9c29b29330" },
  { name: "[Name]", role: "Event Coordinator", photo: "1514960919797-5ff58c52e5ba" },
  { name: "[Name]", role: "Creative Director", photo: "1500648767791-00dcc994a43e" },
  { name: "[Name]", role: "Booth Technician",  photo: "1506863530036-1efeddceb993" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-b from-blush-light/30 to-ivory text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Who We Are</p>
          <h1 className="font-serif text-5xl md:text-6xl text-dark-brown mb-4">About Bloom Booths</h1>
          <p className="text-medium-brown max-w-xl mx-auto leading-relaxed">
            Every wedding deserves a photo booth worth talking about.
          </p>
        </FadeIn>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Our Story</p>
            <h2 className="font-serif text-4xl text-dark-brown mb-6 leading-snug">Born from a love of beautiful moments</h2>
            <div className="space-y-4 text-medium-brown text-sm leading-relaxed">
              <p>[Your story goes here. Share how Bloom Booths started, what inspired you, and what makes your approach to photo booth experiences unique.]</p>
              <p>[Continue with your journey, milestones, the couples you have worked with, and what drives you to create exceptional experiences at every event.]</p>
              <p>[End with your mission or what you hope every couple walks away feeling after working with you.]</p>
            </div>
          </FadeIn>

          <FadeIn direction="right" className="relative">
            <div className="rounded-3xl overflow-hidden border-2 border-blush/40 shadow-xl aspect-[4/5] relative">
              <Image
                src={`${UNSPLASH}1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop&q=80`}
                alt="Our story"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-4 -left-4 w-40 h-40 rounded-2xl overflow-hidden border-4 border-ivory shadow-lg">
              <Image
                src={`${UNSPLASH}1519225421980-715cb0215aed?w=300&h=300&fit=crop&q=80`}
                alt="Behind the scenes"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-dark-brown">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ number, label }, i) => (
            <FadeIn key={label} delay={i * 80}>
              <p className="font-serif text-4xl md:text-5xl text-gold mb-2">{number}</p>
              <p className="text-xs uppercase tracking-widest text-ivory/50">{label}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-cream/40">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">What Drives Us</p>
            <h2 className="font-serif text-4xl text-dark-brown">Our Values</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ title, description }, i) => (
              <FadeIn key={title} delay={i * 100}>
                <div className="bg-ivory rounded-2xl p-8 border border-blush/30 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-px bg-gold mb-6" />
                  <h3 className="font-serif text-xl text-dark-brown mb-3">{title}</h3>
                  <p className="text-sm text-medium-brown leading-relaxed">{description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-ivory">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">The People Behind the Lens</p>
            <h2 className="font-serif text-4xl text-dark-brown">Meet the Team</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map(({ name, role, photo }, i) => (
              <FadeIn key={`${name}-${i}`} delay={i * 80}>
                <div className="text-center">
                  <div className="aspect-square rounded-2xl overflow-hidden border-2 border-blush/40 mb-4 relative hover:border-gold/50 transition-colors duration-300">
                    <Image
                      src={`${UNSPLASH}${photo}?w=400&h=400&fit=crop&crop=faces&q=80`}
                      alt={name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="font-serif text-dark-brown">{name}</p>
                  <p className="text-xs text-medium-brown mt-1">{role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-blush-light/30 to-cream text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Work With Us</p>
          <h2 className="font-serif text-4xl text-dark-brown mb-6">We would love to be there.</h2>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ivory px-10 py-4 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
