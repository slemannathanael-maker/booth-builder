import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <>
      {/* Cobalt hero */}
      <section className="bg-cobalt px-8 py-24">
        <FadeIn>
          <h1 className="font-display italic text-[clamp(60px,10vw,130px)] text-coral leading-none tracking-tight">
            Let&apos;s talk.
          </h1>
          <p className="text-ivory font-semibold text-xl mt-4 max-w-xl tracking-wide">
            Tell us about your event.
          </p>
        </FadeIn>
      </section>

      {/* Form section */}
      <section className="bg-ivory py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium"
                    placeholder="Smith"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Event Type
                </label>
                <select className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium">
                  <option value="">Select an event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="brand">Brand Activation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Event Date
                </label>
                <input
                  type="date"
                  className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
                  Tell us about your event
                </label>
                <textarea
                  rows={5}
                  className="w-full border-2 border-ink bg-white px-4 py-3 text-ink focus:outline-none focus:border-coral transition-colors font-medium resize-none"
                  placeholder="Guest count, venue, vibe, anything special you have in mind..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-coral text-ivory font-semibold text-lg py-4 border-2 border-ink hover:bg-cobalt transition-colors uppercase tracking-wide"
              >
                Send My Enquiry
              </button>
            </form>
          </FadeIn>

          {/* Contact details below form */}
          <FadeIn delay={200}>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t-4 border-ink pt-12">
              <div>
                <h3 className="font-semibold text-sm uppercase tracking-wide mb-2">Email</h3>
                <p className="text-muted">hello@vivaphotobooths.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm uppercase tracking-wide mb-2">Phone</h3>
                <p className="text-muted">+1 (555) 867-5309</p>
              </div>
              <div>
                <h3 className="font-semibold text-sm uppercase tracking-wide mb-2">Hours</h3>
                <p className="text-muted">Mon-Sun, 9am-8pm</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Bottom strip */}
      <section className="bg-plum py-16 px-8 text-center">
        <FadeIn>
          <p className="text-ivory font-semibold text-2xl">
            We respond within 24 hours. Usually much faster.
          </p>
        </FadeIn>
      </section>
    </>
  );
}
