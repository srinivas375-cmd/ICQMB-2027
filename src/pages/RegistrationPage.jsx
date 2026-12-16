import { CreditCard } from "lucide-react";
import { REGISTRATION_FEES } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function RegistrationPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Conference <span className="text-[#0b63b8]">Registration</span>
          </h1>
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
          </div>
        </Reveal>
      </div>
    </div>
  );
}
