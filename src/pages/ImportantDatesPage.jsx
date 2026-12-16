import { IMPORTANT_DATES } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function ImportantDatesPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Important <span className="text-[#0b63b8]">Dates</span>
          </h1>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPORTANT_DATES.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl p-6 border transition-colors duration-150 bg-white border-slate-900/10 hover:border-[#0b63b8]/40"
              >
                <div className="flex items-center justify-end mb-3">
                  <span className="text-xs tabular-nums text-[#6b7487]">
                    {item.step}
                  </span>
                </div>
                <h2 className="text-base font-semibold mb-1 text-[#111827]">
                  {item.title}
                </h2>
                <p className="text-sm font-medium mb-2 tabular-nums text-[#0b63b8]">
                  {item.date}
                </p>
                <p className="text-xs leading-relaxed text-[#6b7487]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
