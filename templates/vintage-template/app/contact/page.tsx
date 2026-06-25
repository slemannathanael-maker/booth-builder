import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Contact Info */}
      <section className="bg-brown py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-gold/70 mb-3">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-6">Contact Us</h1>
            <div className="flex items-center gap-3 max-w-xs mx-auto mb-8">
              <div className="h-px flex-1 bg-gold/30" />
              <span className="text-gold/30 text-xs">◆</span>
              <div className="h-px flex-1 bg-gold/30" />
            </div>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-gold/60 mb-1">Phone</p>
                <a
                  href="tel:+15550123456"
                  className="font-display text-2xl font-bold text-cream hover:text-gold transition-colors"
                >
                  (555) 012-3456
                </a>
              </div>
              <div className="hidden sm:block w-px bg-gold/20" />
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-gold/60 mb-1">Email</p>
                <a
                  href="mailto:hello@flashbackbooth.com"
                  className="font-display text-2xl font-bold text-cream hover:text-gold transition-colors"
                >
                  hello@flashbackbooth.com
                </a>
              </div>
            </div>
            <p className="text-cream/50 text-sm mt-8">
              We typically respond within one business day. For urgent inquiries, please call.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-3 text-center">Send a Message</p>
            <h2 className="font-display text-3xl font-bold text-brown mb-8 text-center">Tell Us About Your Event</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Jane"
                    className="w-full border border-border bg-white px-4 py-3 text-brown placeholder:text-warm-gray/50 focus:outline-none focus:border-rust transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Hartley"
                    className="w-full border border-border bg-white px-4 py-3 text-brown placeholder:text-warm-gray/50 focus:outline-none focus:border-rust transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  className="w-full border border-border bg-white px-4 py-3 text-brown placeholder:text-warm-gray/50 focus:outline-none focus:border-rust transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="(555) 000-0000"
                  className="w-full border border-border bg-white px-4 py-3 text-brown placeholder:text-warm-gray/50 focus:outline-none focus:border-rust transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                  Event Type
                </label>
                <select
                  name="eventType"
                  className="w-full border border-border bg-white px-4 py-3 text-brown focus:outline-none focus:border-rust transition-colors duration-200"
                >
                  <option value="">Select an event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Milestone Birthday</option>
                  <option value="party">Private Party</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                  Event Date
                </label>
                <input
                  type="date"
                  name="eventDate"
                  className="w-full border border-border bg-white px-4 py-3 text-brown focus:outline-none focus:border-rust transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-warm-gray mb-2 font-semibold">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your event, venue, expected guest count, and any special requests."
                  className="w-full border border-border bg-white px-4 py-3 text-brown placeholder:text-warm-gray/50 focus:outline-none focus:border-rust transition-colors duration-200 resize-none"
                />
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  className="inline-block border-2 border-brown text-brown px-12 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-rust hover:border-rust hover:text-cream transition-colors duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
