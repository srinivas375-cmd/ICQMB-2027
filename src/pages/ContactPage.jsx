import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { CONFERENCE_INFO } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">Get in touch</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Contact <span className="text-[#0b63b8]">Us</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto">
            Reach the ICQMB 2027 organizing desk for paper submissions, sponsorships, or venue
            details at Nalanda Auditorium, VBIT.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-900/10 space-y-4">
              <h2 className="text-lg font-semibold text-[#111827]">Conference Helpdesk</h2>
              <a
                href={`mailto:${CONFERENCE_INFO.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6b7487]">Email</p>
                  <p className="text-sm font-medium text-[#0b63b8]">{CONFERENCE_INFO.email}</p>
                </div>
              </a>
              <a
                href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6b7487]">Phone</p>
                  <p className="text-sm font-medium text-[#0b63b8]">{CONFERENCE_INFO.phone}</p>
                </div>
              </a>
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f5f7fa] border border-slate-900/10">
                <MapPin className="h-4 w-4 text-[#6b7487] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6b7487]">Venue</p>
                  <p className="text-xs sm:text-sm font-medium text-[#111827]">
                    {CONFERENCE_INFO.venueFull}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-2 border border-slate-900/10 h-64 overflow-hidden">
              <iframe
                src={CONFERENCE_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "0.75rem" }}
                allowFullScreen
                loading="lazy"
                title="VBIT Map"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10 space-y-4"
            >
              <h2 className="text-lg font-semibold text-[#111827]">Send an Inquiry</h2>
              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" strokeWidth={1.5} />
                  <span>Your inquiry has been recorded for the ICQMB 2027 desk.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#4b5565] mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Dr. / Mr. / Ms. Name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-900/15 text-sm focus:outline-none focus:border-[#0b63b8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4b5565] mb-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@institution.edu"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-900/15 text-sm focus:outline-none focus:border-[#0b63b8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4b5565] mb-1">Subject</label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Paper submission / Track inquiry / Registration"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-900/15 text-sm focus:outline-none focus:border-[#0b63b8]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4b5565] mb-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your query here"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-900/15 text-sm focus:outline-none focus:border-[#0b63b8]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#0b63b8] hover:bg-[#084c91] text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
                <span>Send Message</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
