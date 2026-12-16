import { Mic2, Globe } from "lucide-react";
import { KEYNOTE_SPEAKERS } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

function SpeakerGrid({ title, speakers, type }) {
  return (
    <Reveal className="space-y-5">
      <div className="flex items-center gap-2.5">
        {type === "nat" ? (
          <Mic2 className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
        ) : (
          <Globe className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
        )}
        <h2 className="text-xl sm:text-2xl font-semibold text-[#111827]">{title}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {speakers.map((sp) => (
          <div
            key={sp.name}
            className="bg-white rounded-2xl p-6 border border-slate-900/10 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                {sp.image ? (
                  <img
                    src={sp.image}
                    alt={sp.name}
                    className="h-14 w-14 rounded-xl object-cover object-top border border-slate-900/10 flex-shrink-0"
                  />
                ) : (
                  <div className="h-14 w-14 rounded-xl bg-[#f5f7fa] border border-slate-900/10 flex items-center justify-center text-sm font-semibold text-[#0b63b8] flex-shrink-0">
                    {sp.initials}
                  </div>
                )}
                <div>
                  <span className="text-xs font-medium text-[#6b7487]">{sp.tag}</span>
                  <h3 className="text-base font-semibold text-[#111827] leading-snug">
                    {sp.name}
                  </h3>
                </div>
              </div>
              <p className="text-xs font-medium text-[#0b63b8] leading-relaxed mb-3">
                {sp.affiliation}
              </p>
              <p className="text-xs sm:text-sm text-[#4b5565] leading-relaxed">{sp.bio}</p>
            </div>

            {sp.expertise && sp.expertise.length > 0 && (
              <div className="pt-3 border-t border-slate-900/10 flex flex-wrap gap-1.5">
                {sp.expertise.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded-md bg-[#f5f7fa] border border-slate-900/10 text-[11px] font-medium text-[#4b5565]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export function KeynoteSpeakersPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            ICQMB 2027 · Plenary &amp; invited talks
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Keynote <span className="text-[#0b63b8]">Speakers</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto">
            Renowned international and national academicians sharing breakthroughs in Quantum-Enabled
            Machine Learning, Big Data Analytics, and Data Science.
          </p>
        </Reveal>

        <SpeakerGrid
          title="International Keynote Speakers"
          speakers={KEYNOTE_SPEAKERS.international}
          type="intl"
        />
        <SpeakerGrid
          title="National Keynote & Invited Speakers"
          speakers={KEYNOTE_SPEAKERS.national}
          type="nat"
        />
      </div>
    </div>
  );
}
