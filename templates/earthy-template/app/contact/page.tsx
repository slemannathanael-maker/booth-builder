import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-20 px-8 text-center"
        style={{ background: "rgba(212,184,150,0.2)" }}
      >
        <FadeIn>
          <div className="h-1 w-16 bg-terra rounded mx-auto mb-8" />
          <h1 className="font-display italic text-5xl md:text-6xl text-terra mb-5">
            Let's talk about your day.
          </h1>
          <p className="text-muted max-w-xl mx-auto leading-relaxed text-lg">
            Tell us about your event. We respond within one business day, no pressure.
          </p>
        </FadeIn>
      </section>

      {/* Form + sidebar */}
      <section className="bg-linen py-20 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact form */}
          <FadeIn direction="left" className="lg:col-span-3">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block text-sm font-semibold text-bark mb-2"
                  >
                    First name
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    name="first-name"
                    placeholder="Sarah"
                    className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark placeholder:text-muted/60 outline-none focus:border-terra transition-colors text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="last-name"
                    className="block text-sm font-semibold text-bark mb-2"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    name="last-name"
                    placeholder="Johnson"
                    className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark placeholder:text-muted/60 outline-none focus:border-terra transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-bark mb-2"
                >
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="sarah@example.com"
                  className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark placeholder:text-muted/60 outline-none focus:border-terra transition-colors text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="event-date"
                  className="block text-sm font-semibold text-bark mb-2"
                >
                  Event date
                </label>
                <input
                  type="date"
                  id="event-date"
                  name="event-date"
                  className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark outline-none focus:border-terra transition-colors text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="event-type"
                  className="block text-sm font-semibold text-bark mb-2"
                >
                  Type of event
                </label>
                <select
                  id="event-type"
                  name="event-type"
                  className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark outline-none focus:border-terra transition-colors text-sm appearance-none"
                >
                  <option value="">Select an event type...</option>
                  <option value="wedding">Wedding</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="garden-party">Garden Party</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="package"
                  className="block text-sm font-semibold text-bark mb-2"
                >
                  Package interest
                </label>
                <select
                  id="package"
                  name="package"
                  className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark outline-none focus:border-terra transition-colors text-sm appearance-none"
                >
                  <option value="">Not sure yet...</option>
                  <option value="seedling">Seedling (2 hours)</option>
                  <option value="grove">Grove (4 hours)</option>
                  <option value="canopy">Canopy (Full day)</option>
                  <option value="custom">Something custom</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-bark mb-2"
                >
                  Tell us about your event
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="The venue, the vibe, what matters most to you."
                  className="w-full rounded-xl bg-linen border border-border px-4 py-3 text-bark placeholder:text-muted/60 outline-none focus:border-terra transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-terra text-linen rounded-full py-4 font-semibold hover:bg-clay transition-colors text-sm"
              >
                Send My Inquiry
              </button>
            </form>
          </FadeIn>

          {/* Sidebar */}
          <FadeIn direction="right" delay={200} className="lg:col-span-2">
            <div className="space-y-10">
              <div>
                <h3 className="font-display italic text-2xl text-bark mb-4">
                  Good to know
                </h3>
                <ul className="space-y-4 text-muted text-sm leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-terra font-bold">01.</span>
                    <span>
                      We respond within one business day, often sooner.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-terra font-bold">02.</span>
                    <span>
                      Dates are held with a 25% deposit. No date is confirmed
                      without one.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-terra font-bold">03.</span>
                    <span>
                      We serve events within 50 miles of base. Travel fees
                      apply beyond that.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-terra font-bold">04.</span>
                    <span>
                      Every booking includes a pre-event consultation.
                    </span>
                  </li>
                </ul>
              </div>

              <div
                className="rounded-2xl p-8"
                style={{ background: "rgba(212,184,150,0.3)" }}
              >
                <h4 className="font-display italic text-xl text-bark mb-3">
                  Prefer to call?
                </h4>
                <p className="text-muted text-sm mb-4 leading-relaxed">
                  We're real people. You're welcome to pick up the phone.
                </p>
                <p className="text-terra font-semibold text-sm">
                  +1 (555) 867-5309
                </p>
                <p className="text-muted text-xs mt-1">
                  Mon-Fri, 9am-6pm local time
                </p>
              </div>

              <div>
                <h4 className="font-display italic text-xl text-bark mb-3">
                  Email us directly
                </h4>
                <a
                  href="mailto:hello@grovephotobooths.com"
                  className="text-terra font-semibold text-sm underline underline-offset-4 hover:text-clay transition-colors"
                >
                  hello@grovephotobooths.com
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
