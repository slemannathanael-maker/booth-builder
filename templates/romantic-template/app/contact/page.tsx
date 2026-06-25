import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <>
      {/* Soft hero header */}
      <section className="bg-petal py-24 text-center">
        <FadeIn>
          <p className="text-sage text-xs tracking-widest uppercase mb-4">Let us talk</p>
          <h1 className="font-display italic text-6xl text-ink">Get in Touch</h1>
          <p className="text-muted mt-6 max-w-md mx-auto leading-relaxed">
            Tell us about your event. We respond within 24 hours.
          </p>
        </FadeIn>
      </section>

      {/* Form */}
      <section className="bg-cream py-24">
        <div className="max-w-2xl mx-auto px-6">
          <FadeIn>
            <div className="rounded-2xl bg-white border border-border p-6 md:p-12">
              <p className="text-muted leading-relaxed mb-10">
                Fill in below and we will be in touch soon.
              </p>
              <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs text-muted tracking-widest uppercase">First Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs text-muted tracking-widest uppercase">Last Name</label>
                    <input
                      type="text"
                      placeholder="Partner's name"
                      className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-muted tracking-widest uppercase">Email</label>
                  <input
                    type="email"
                    placeholder="hello@youremail.com"
                    className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-muted tracking-widest uppercase">Event Date</label>
                  <input
                    type="date"
                    className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-muted tracking-widest uppercase">Event Type</label>
                  <select className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300">
                    <option>Wedding</option>
                    <option>Engagement Party</option>
                    <option>Baby Shower</option>
                    <option>Garden Party</option>
                    <option>Elopement</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-muted tracking-widest uppercase">Tell us about your event</label>
                  <textarea
                    rows={5}
                    placeholder="Your vision, guest count, venue..."
                    className="rounded-xl bg-petal border border-border px-4 py-3 text-ink text-sm focus:outline-none focus:border-rose transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-rose text-cream rounded-xl py-4 text-sm tracking-widest uppercase hover:bg-rose/90 transition-colors duration-300 mt-2"
                >
                  Send Message
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
