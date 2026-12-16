import { Calendar, CreditCard, AlertCircle } from "lucide-react";
import { CONFERENCE_INFO, IMPORTANT_DATES, REGISTRATION_FEES } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function RegistrationPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            ICQMB 2027 · Delegate &amp; author registration
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Conference <span className="text-[#0b63b8]">Registration</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto tabular-nums">
            {CONFERENCE_INFO.dates} · {CONFERENCE_INFO.venueShort}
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
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
            <h2 className="text-lg font-semibold text-[#111827] mb-4 flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
              <span>Registration Fees</span>
            </h2>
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

            <div className="mt-5 p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#4b5565]">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-4 w-4 text-[#6b7487] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <p>
                  Payment portal links, QR details, and final fee schedule will be published once
                  paper submissions open. Registration fees are non-refundable once remitted.
                </p>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-900/10 flex-shrink-0">
                <img
                  src="/images/qr-code.png"
                  alt="Conference Payment QR Code"
                  className="h-28 w-28 object-contain"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
