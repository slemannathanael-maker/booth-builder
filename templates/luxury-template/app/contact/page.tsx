import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <>
      {/* Hero with contact details prominent */}
      <section className="bg-jet py-24 md:py-32 px-8 md:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <p className="text-xs tracking-[0.35em] uppercase text-muted mb-8">
              Get in touch
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
            <FadeIn direction="right">
              <h1 className="font-display text-5xl md:text-6xl italic text-ivory font-normal leading-tight mb-10">
                Begin your enquiry.
              </h1>
              <p className="text-sm text-muted leading-relaxed mb-14 max-w-sm">
                We respond to all enquiries within one business day. For urgent requests, please call directly.
              </p>

              {/* Prominent contact details */}
              <div className="space-y-8">
                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-muted mb-2">Telephone</p>
                  <a
                    href="tel:+442079460321"
                    className="font-display text-3xl italic text-gold hover:text-gold/80 transition-colors font-normal"
                  >
                    +44 20 7946 0321
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-muted mb-2">Email</p>
                  <a
                    href="mailto:enquiries@studiornoir.co.uk"
                    className="font-display text-2xl italic text-gold hover:text-gold/80 transition-colors font-normal"
                  >
                    enquiries@studiornoir.co.uk
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-[0.25em] uppercase text-muted mb-2">Location</p>
                  <p className="font-display text-xl italic text-ivory/70 font-normal">
                    London, United Kingdom
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn direction="left" delay={150}>
              <div className="bg-dark p-8 md:p-10">
                <form className="space-y-8">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs tracking-widest uppercase text-muted mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-transparent border-b border-gold/30 focus:border-gold/80 outline-none text-sm text-ivory pb-2 transition-colors placeholder:text-muted/40"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs tracking-widest uppercase text-muted mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-transparent border-b border-gold/30 focus:border-gold/80 outline-none text-sm text-ivory pb-2 transition-colors placeholder:text-muted/40"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Event type */}
                  <div>
                    <label
                      htmlFor="event_type"
                      className="block text-xs tracking-widest uppercase text-muted mb-2"
                    >
                      Event Type
                    </label>
                    <select
                      id="event_type"
                      name="event_type"
                      className="w-full bg-transparent border-b border-gold/30 focus:border-gold/80 outline-none text-sm text-ivory/70 pb-2 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-dark">Select event type</option>
                      <option value="corporate_gala" className="bg-dark">Corporate Gala</option>
                      <option value="private_dinner" className="bg-dark">Private Dinner</option>
                      <option value="wedding" className="bg-dark">Wedding</option>
                      <option value="charity_event" className="bg-dark">Charity Event</option>
                      <option value="product_launch" className="bg-dark">Product Launch</option>
                      <option value="other" className="bg-dark">Other</option>
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-xs tracking-widest uppercase text-muted mb-2"
                    >
                      Event Date
                    </label>
                    <input
                      type="text"
                      id="date"
                      name="date"
                      className="w-full bg-transparent border-b border-gold/30 focus:border-gold/80 outline-none text-sm text-ivory pb-2 transition-colors placeholder:text-muted/40"
                      placeholder="DD / MM / YYYY"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs tracking-widest uppercase text-muted mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full bg-transparent border-b border-gold/30 focus:border-gold/80 outline-none text-sm text-ivory pb-2 transition-colors placeholder:text-muted/40 resize-none"
                      placeholder="Tell us about your event and what you have in mind."
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full bg-gold text-jet text-xs tracking-widest uppercase py-4 font-medium hover:bg-gold/80 transition-colors"
                  >
                    Send Enquiry
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
