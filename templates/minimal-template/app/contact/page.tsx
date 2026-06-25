import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  return (
    <>
      {/* Black header */}
      <section className="bg-[#0A0A0A] text-white px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-[#6B6B6B] mb-12">Get in touch</p>
          <div className="flex flex-col gap-4">
            <a
              href="tel:+15550000000"
              className="text-2xl sm:text-4xl md:text-6xl font-bold text-white hover:text-[#6B6B6B] transition-colors break-all"
            >
              +1 (555) 000-0000
            </a>
            <a
              href="mailto:hello@framelab.co"
              className="text-2xl sm:text-4xl md:text-6xl font-bold text-white hover:text-[#6B6B6B] transition-colors break-all"
            >
              hello@framelab.co
            </a>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-white px-8 py-24">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <form className="flex flex-col gap-12">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#6B6B6B]">Name</label>
                <input
                  type="text"
                  name="name"
                  className="border-b border-[#E0E0E0] bg-transparent py-3 text-[#0A0A0A] outline-none focus:border-[#0A0A0A] transition-colors"
                  placeholder=""
                />
              </div>
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#6B6B6B]">Email</label>
                <input
                  type="email"
                  name="email"
                  className="border-b border-[#E0E0E0] bg-transparent py-3 text-[#0A0A0A] outline-none focus:border-[#0A0A0A] transition-colors"
                  placeholder=""
                />
              </div>
              {/* Event Date */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#6B6B6B]">Event Date</label>
                <input
                  type="date"
                  name="eventDate"
                  className="border-b border-[#E0E0E0] bg-transparent py-3 text-[#0A0A0A] outline-none focus:border-[#0A0A0A] transition-colors"
                />
              </div>
              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#6B6B6B]">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="border-b border-[#E0E0E0] bg-transparent py-3 text-[#0A0A0A] outline-none focus:border-[#0A0A0A] transition-colors resize-none"
                  placeholder=""
                />
              </div>
              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#0A0A0A] text-white py-4 text-xs uppercase tracking-widest hover:bg-[#1A1A1A] transition-colors"
              >
                Send message
              </button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
