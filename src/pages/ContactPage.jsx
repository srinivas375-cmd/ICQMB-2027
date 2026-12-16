import { Mail, Phone, MapPin, User } from "lucide-react";
import { CONFERENCE_INFO } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Contact <span className="text-[#0b63b8]">Us</span>
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-900/10 space-y-4 h-full">
              <h2 className="text-lg font-semibold text-[#111827]">Conference Helpdesk</h2>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f5f7fa] border border-slate-900/10">
                <User className="h-4 w-4 text-[#6b7487] flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6b7487]">Point of Contact</p>
                  <p className="text-sm font-semibold text-[#111827]">Dr. Y. Raju</p>
                  <p className="text-xs text-[#4b5565]">
                    HoD – C.S.E. (DS), Vignana Bharathi Institute of Technology
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${CONFERENCE_INFO.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#6b7487] flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#6b7487]">Email</p>
                  <p className="text-sm font-medium text-[#0b63b8]">{CONFERENCE_INFO.email}</p>
                </div>
              </a>

              <a
                href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#6b7487] flex-shrink-0" strokeWidth={1.5} />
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
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-2 border border-slate-900/10 h-full min-h-[320px] overflow-hidden">
              <iframe
                src={CONFERENCE_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "0.75rem", minHeight: "320px" }}
                allowFullScreen
                loading="lazy"
                title="Vignana Bharathi Institute of Technology Map"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
