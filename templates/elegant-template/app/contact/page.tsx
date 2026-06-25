import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <div>
      <section className="bg-ink py-20 px-6 text-center">
        <FadeIn direction="up">
          <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl text-warm mb-10">Let&rsquo;s Talk</h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16">
            <div>
              <p className="text-xs tracking-widest uppercase text-warm/40 mb-2">Phone</p>
              <a
                href="tel:+12125550198"
                className="font-display text-2xl text-warm hover:text-champagne transition-colors"
              >
                +1 (212) 555-0198
              </a>
            </div>
            <div className="w-px h-10 bg-warm/20 hidden sm:block" />
            <div>
              <p className="text-xs tracking-widest uppercase text-warm/40 mb-2">Email</p>
              <a
                href="mailto:hello@lumiere.studio"
                className="font-display text-2xl text-warm hover:text-champagne transition-colors"
              >
                hello@lumiere.studio
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="py-20 px-6 bg-warm">
        <div className="max-w-2xl mx-auto">
          <FadeIn direction="up" className="mb-12 text-center">
            <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-3">
              Send an Enquiry
            </p>
            <h2 className="font-display text-4xl text-ink">Tell Us About Your Event</h2>
          </FadeIn>

          <FadeIn direction="up" delay={100}>
            <form className="flex flex-col gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase text-muted" htmlFor="first-name">
                    First Name
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    name="first_name"
                    placeholder="Jane"
                    className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase text-muted" htmlFor="last-name">
                    Last Name
                  </label>
                  <input
                    id="last-name"
                    type="text"
                    name="last_name"
                    placeholder="Smith"
                    className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-muted" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-muted" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase text-muted" htmlFor="event-type">
                    Event Type
                  </label>
                  <select
                    id="event-type"
                    name="event_type"
                    className="border border-border bg-white px-4 py-3 text-ink text-sm focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200 appearance-none"
                  >
                    <option value="">Select one</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Gala</option>
                    <option value="private">Private Event</option>
                    <option value="birthday">Birthday Celebration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs tracking-widest uppercase text-muted" htmlFor="event-date">
                    Event Date
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    name="event_date"
                    className="border border-border bg-white px-4 py-3 text-ink text-sm focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-muted" htmlFor="venue">
                  Venue or Location
                </label>
                <input
                  id="venue"
                  type="text"
                  name="venue"
                  placeholder="The Grand Ballroom, New York"
                  className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-muted" htmlFor="message">
                  Additional Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us a bit about your vision, guest count, or any specific requirements."
                  className="border border-border bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-champagne focus:scale-[1.01] transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="py-4 bg-ink text-warm text-sm tracking-widest uppercase hover:bg-charcoal hover:-translate-y-1 hover:shadow-lg active:translate-y-0 transition-all duration-200 font-medium"
              >
                Send Enquiry
              </button>
            </form>
          </FadeIn>
        </div>
      </section>

      <section className="bg-champagne-light py-16 px-6">
        <FadeIn direction="up" className="max-w-xl mx-auto text-center">
          <p className="font-display text-2xl italic text-ink mb-4">
            We typically respond within one business day.
          </p>
          <p className="text-sm text-muted leading-relaxed">
            For urgent inquiries or same-week event requests, please call us directly. We are based in New York and available Monday through Saturday, 9am to 6pm.
          </p>
        </FadeIn>
      </section>
    </div>
  );
}
