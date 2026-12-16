import { Mail, Phone } from "lucide-react";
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-900/10 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <img
                  src="/images/y-raju.jpg"
                  alt="Dr. Y. Raju"
                  className="h-24 w-24 rounded-2xl object-cover object-top border border-slate-900/10 flex-shrink-0"
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#111827]">
                    Dr. Y. Raju
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4b5565] mt-0.5 leading-snug">
                    HoD – C.S.E. (DS), Vignana Bharathi Institute of Technology
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-900/10">
                <a
                  href={`mailto:${CONFERENCE_INFO.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors text-sm font-medium text-[#0b63b8]"
                >
                  <Mail className="h-4 w-4 text-[#0b63b8] flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.email}</span>
                </a>

                <a
                  href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#f5f7fa] hover:bg-[#eceff4] transition-colors text-sm font-medium text-[#0b63b8] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0b63b8] flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-2 border border-slate-900/10 h-72 sm:h-80 overflow-hidden">
              <iframe
                src={CONFERENCE_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "0.75rem" }}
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
