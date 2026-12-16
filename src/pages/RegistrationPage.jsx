import { Calendar, CreditCard, AlertCircle, CheckCircle2, QrCode, Mail, Phone } from "lucide-react";
import { CONFERENCE_INFO, IMPORTANT_DATES, REGISTRATION_FEES } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

const REGISTRATION_NOTES = [
  {
    title: "Mandatory Author Registration",
    body: "At least one author of each accepted paper must complete registration by November 19, 2027 and upload the final camera-ready manuscript by November 29, 2027.",
  },
  {
    title: "Proceedings & Presentation",
    body: "Registered and presented papers are considered for open-access publication in Atlantis Press (Part of Springer Nature) proceedings. Unpresented papers will be excluded from the proceedings.",
  },
  {
    title: "Participation Mode",
    body: `${CONFERENCE_INFO.participationMode} — delegates and presenters may attend in person at ${CONFERENCE_INFO.venueShort} or join virtually.`,
  },
  {
    title: "Non-Refundable Policy",
    body: "Registration fees, once paid, are strictly non-refundable and non-transferable under any circumstances.",
  },
];

export function RegistrationPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            {CONFERENCE_INFO.shortName} · Delegate &amp; author registration
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Conference <span className="text-[#0b63b8]">Registration</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto">
            {CONFERENCE_INFO.fullTitle}
          </p>
          <p className="text-xs sm:text-sm text-[#0b63b8] font-medium mt-2 tabular-nums">
            {CONFERENCE_INFO.dates} · {CONFERENCE_INFO.venueShort} · {CONFERENCE_INFO.participationMode}
          </p>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
            <h2 className="text-lg font-semibold text-[#111827] mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
              <span>Important Dates</span>
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-900/10">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#f5f7fa] text-[#4b5565] border-b border-slate-900/10">
                  <tr>
                    <th className="py-3 px-4 font-medium">Event</th>
                    <th className="py-3 px-4 font-medium">Schedule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/10">
                  {IMPORTANT_DATES.map((d) => (
                    <tr key={d.step} className="hover:bg-[#f5f7fa]">
                      <td className="py-3 px-4 font-medium text-[#111827]">{d.title}</td>
                      <td className="py-3 px-4 font-medium text-[#0b63b8] tabular-nums">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#111827] flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                <span>Registration Fees &amp; Categories</span>
              </h2>
              <span className="text-xs font-medium text-[#0b63b8]">
                Accepted paper deadline: November 19, 2027
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-900/10">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#f5f7fa] text-[#4b5565] border-b border-slate-900/10">
                  <tr>
                    <th className="py-3 px-4 font-medium">Participant Category</th>
                    <th className="py-3 px-4 font-medium">Indian Delegates (INR)</th>
                    <th className="py-3 px-4 font-medium">Foreign Delegates (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/10">
                  {REGISTRATION_FEES.map((row) => (
                    <tr key={row.category} className="hover:bg-[#f5f7fa]">
                      <td className="py-3 px-4 font-medium text-[#111827]">{row.category}</td>
                      <td className="py-3 px-4 text-[#4b5565] tabular-nums">{row.indian}</td>
                      <td className="py-3 px-4 text-[#4b5565] tabular-nums">{row.foreign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REGISTRATION_NOTES.map((note) => (
                <div
                  key={note.title}
                  className="p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0b63b8] flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#111827] mb-1">
                      {note.title}
                    </h3>
                    <p className="text-xs text-[#4b5565] leading-relaxed">{note.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-[#f5f7fa] border border-slate-900/10 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs sm:text-sm text-[#4b5565]">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-[#0b63b8] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <p className="leading-relaxed">
                    Paper submissions for <strong className="text-[#111827]">{CONFERENCE_INFO.shortName}</strong> are{" "}
                    <strong className="text-[#111827]">Open Now</strong> until October 9, 2027. Final registration
                    fee amounts and payment instructions will be updated here upon notification of acceptance
                    (November 9, 2027).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pl-6 text-xs text-[#4b5565]">
                  <a
                    href={`mailto:${CONFERENCE_INFO.email}`}
                    className="inline-flex items-center gap-1.5 text-[#0b63b8] font-medium hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{CONFERENCE_INFO.email}</span>
                  </a>
                  <a
                    href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-[#0b63b8] font-medium hover:underline tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{CONFERENCE_INFO.phone}</span>
                  </a>
                </div>
              </div>

              <a
                href={CONFERENCE_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-3 rounded-xl border border-slate-900/10 flex-shrink-0 flex flex-col items-center gap-1.5 hover:border-[#0b63b8]/40 transition-colors"
                title={`Scan or click to visit ${CONFERENCE_INFO.shortName} website`}
              >
                <img
                  src="/images/qr-code.png"
                  alt={`QR Code linking to ${CONFERENCE_INFO.shortName} official website`}
                  className="h-28 w-28 object-contain"
                />
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0b63b8]">
                  <QrCode className="h-3 w-3" strokeWidth={1.75} />
                  <span>Scan for {CONFERENCE_INFO.shortName} Site</span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
