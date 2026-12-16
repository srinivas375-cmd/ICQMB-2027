import { Calendar } from "lucide-react";
import { IMPORTANT_DATES } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function ImportantDatesPage() {
  return (
    <div className="bg-[#f5f7fa] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal className="text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Important <span className="text-[#0b63b8]">Dates</span>
          </h1>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl border border-slate-900/10 divide-y divide-slate-900/10 overflow-hidden">
            {IMPORTANT_DATES.map((item) => (
              <div
                key={item.step}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#f5f7fa]/70 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-medium text-[#6b7487] tabular-nums">
                      {item.step}
                    </span>
                    <h2 className="text-base sm:text-lg font-semibold text-[#111827]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4b5565] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f5f7fa] border border-slate-900/10 flex-shrink-0 self-start sm:self-center">
                  <Calendar className="h-4 w-4 text-[#0b63b8]" strokeWidth={1.5} />
                  <span className="text-sm font-semibold text-[#0b63b8] tabular-nums whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
