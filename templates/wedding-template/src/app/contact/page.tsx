import FadeIn from "@/components/FadeIn";

const contactInfo = [
  { label: "Email",    value: "hello@bloombooths.com",  href: "mailto:hello@bloombooths.com" },
  { label: "Phone",   value: "(000) 000-0000",           href: "tel:+10000000000" },
  { label: "Hours",   value: "Mon to Sun, 9am to 8pm",  href: null },
  { label: "Location", value: "[City, State]",           href: null },
];

const eventTypes = ["Wedding", "Birthday", "Corporate Event", "Anniversary", "Gala", "Private Party", "Other"];

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-40 pb-16 px-6 bg-gradient-to-b from-blush-light/30 to-ivory text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-3">Let us Connect</p>
          <h1 className="font-serif text-5xl md:text-6xl text-dark-brown mb-4">Book Your Date</h1>
          <p className="text-medium-brown max-w-xl mx-auto leading-relaxed">
            Fill out the form and we will get back to you within 24 hours.
          </p>
        </FadeIn>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 bg-ivory">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Form */}
          <FadeIn direction="left" className="lg:col-span-3">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">First Name</label>
                  <input type="text" placeholder="Jane" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Last Name</label>
                  <input type="text" placeholder="Smith" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Email Address</label>
                <input type="email" placeholder="jane@example.com" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors" />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Phone Number</label>
                <input type="tel" placeholder="(555) 000-0000" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Event Date</label>
                  <input type="date" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown/60 focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Event Type</label>
                  <select className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown/60 focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option value="">Select type...</option>
                    {eventTypes.map((t) => <option key={t} value={t.toLowerCase()}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Venue or Location</label>
                <input type="text" placeholder="The Grand Ballroom, New York" className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors" />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-medium-brown mb-2">Tell Us About Your Vision</label>
                <textarea rows={5} placeholder="Share details about your event, color palette, expected guest count, or any questions..." className="w-full bg-cream/60 border border-blush/40 rounded-xl px-4 py-3 text-sm text-dark-brown placeholder:text-dark-brown/30 focus:outline-none focus:border-gold transition-colors resize-none" />
              </div>

              <button type="submit" className="w-full bg-gold text-ivory py-4 rounded-full text-sm font-medium hover:bg-gold-dark transition-colors duration-200">
                Send Your Inquiry
              </button>
            </form>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn direction="right" delay={100} className="lg:col-span-2 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4">Contact Information</p>
              <div className="space-y-5">
                {contactInfo.map(({ label, value, href }) => (
                  <div key={label}>
                    <p className="text-xs text-medium-brown/60 uppercase tracking-widest mb-1">{label}</p>
                    {href
                      ? <a href={href} className="text-dark-brown hover:text-gold transition-colors text-sm">{value}</a>
                      : <p className="text-dark-brown text-sm">{value}</p>
                    }
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl bg-gradient-to-br from-cream to-wood/20 border-2 border-blush/30 aspect-square flex items-center justify-center">
              <p className="text-xs text-medium-brown/40 uppercase tracking-widest">Map Placeholder</p>
            </div>

            <div className="bg-blush-light/40 rounded-2xl p-6 border border-blush/30">
              <p className="font-serif text-dark-brown mb-2">We respond quickly.</p>
              <p className="text-xs text-medium-brown leading-relaxed">
                We typically reply to all inquiries within 24 hours. For urgent requests, feel free to call us directly.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
