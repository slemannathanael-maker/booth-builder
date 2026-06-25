import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* Header */}
      <section className="bg-pink py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-yellow font-black uppercase tracking-widest text-sm mb-3">Say Hello</p>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              Let&apos;s Make It Happen
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto mb-8">
              Ready to book or just have questions? We would love to hear from you.
            </p>
            {/* Contact info prominently in header */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="bg-yellow text-ink font-black text-lg px-8 py-4 rounded-2xl hover:bg-yellow/90 hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg flex items-center gap-3 justify-center"
              >
                <span>📞</span>
                <span>(555) 123-4567</span>
              </a>
              <a
                href="mailto:hello@snaphappy.com"
                className="bg-white text-pink font-black text-lg px-8 py-4 rounded-2xl hover:bg-white/90 hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg flex items-center gap-3 justify-center"
              >
                <span>✉️</span>
                <span>hello@snaphappy.com</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Form section */}
      <section className="py-16 md:py-24 px-6 md:px-10 bg-surface">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-border">
              <h2 className="text-3xl font-black text-ink mb-2">Tell us about your event</h2>
              <p className="text-muted text-sm mb-8">Fill this out and we will get back to you within 24 hours.</p>

              <form className="space-y-5">
                {/* Name row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="firstName">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="Your first name"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Your last name"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="(555) 000-0000"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                </div>

                {/* Event type */}
                <div>
                  <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="eventType">
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-pink transition-colors text-sm bg-white appearance-none"
                  >
                    <option value="" disabled selected>Select your event type</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="school">School Event</option>
                    <option value="baby-shower">Baby Shower</option>
                    <option value="graduation">Graduation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Event date and guest count */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="eventDate">
                      Event Date
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="guestCount">
                      Estimated Guest Count
                    </label>
                    <input
                      id="guestCount"
                      type="number"
                      placeholder="e.g. 50"
                      min="1"
                      className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                    />
                  </div>
                </div>

                {/* Venue */}
                <div>
                  <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="venue">
                    Venue or Location
                  </label>
                  <input
                    id="venue"
                    type="text"
                    placeholder="Name of venue or address"
                    className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink focus:scale-[1.01] transition-all duration-200 text-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-ink font-bold text-sm mb-1.5" htmlFor="message">
                    Anything else we should know?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your event, any special requests, or questions you have..."
                    className="w-full border-2 border-border rounded-xl px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-pink transition-colors text-sm resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-pink text-white font-black text-lg py-4 rounded-xl hover:bg-pink/90 hover:scale-105 active:scale-95 hover:-translate-y-1 transition-all duration-200 shadow-lg"
                >
                  Send My Request
                </button>

                <p className="text-muted text-xs text-center">
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Info cards */}
      <section className="py-12 px-6 md:px-10 bg-white border-t border-border">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <FadeIn delay={0} className="bg-pink-light rounded-2xl p-6 hover:scale-105 hover:-translate-y-1 transition-all duration-200">
            <p className="text-3xl mb-3">📞</p>
            <p className="font-black text-ink mb-1">Call Us</p>
            <a href="tel:+15551234567" className="text-pink font-bold text-sm hover:underline">(555) 123-4567</a>
            <p className="text-muted text-xs mt-1">Mon-Sun, 9am to 9pm</p>
          </FadeIn>
          <FadeIn delay={80} className="bg-blue-light rounded-2xl p-6 hover:scale-105 hover:-translate-y-1 transition-all duration-200">
            <p className="text-3xl mb-3">✉️</p>
            <p className="font-black text-ink mb-1">Email Us</p>
            <a href="mailto:hello@snaphappy.com" className="text-blue font-bold text-sm hover:underline">hello@snaphappy.com</a>
            <p className="text-muted text-xs mt-1">We reply within 24 hours</p>
          </FadeIn>
          <FadeIn delay={160} className="bg-yellow-light rounded-2xl p-6">
            <p className="text-3xl mb-3">📍</p>
            <p className="font-black text-ink mb-1">Service Area</p>
            <p className="text-muted text-sm">Available within 100 miles</p>
            <p className="text-muted text-xs mt-1">Travel fees may apply</p>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
