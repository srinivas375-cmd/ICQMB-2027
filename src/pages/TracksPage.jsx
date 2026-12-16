import { Atom, Database, BrainCircuit, ShieldCheck, Briefcase, Cpu, CheckCircle2 } from "lucide-react";
import { TECHNICAL_TRACKS } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

const ICONS = [Atom, Database, BrainCircuit, ShieldCheck, Briefcase, Cpu];

export function TracksPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            Call for papers · Technical tracks
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Technical <span className="text-[#0b63b8]">Tracks</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-3xl mx-auto">
            ICQMB 2027 invites original research papers across six focused tracks in Quantum-Enabled
            Machine Learning and Big Data Analytics for Data Science.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECHNICAL_TRACKS.map((track, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={track.id} delay={idx * 40}>
                <div className="bg-white rounded-2xl p-6 border border-slate-900/10 h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-[#f5f7fa] border border-slate-900/10 text-[#4b5565]">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-[#6b7487]">{track.code}</span>
                      <h2 className="text-base sm:text-lg font-semibold text-[#111827] leading-snug">
                        {track.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4b5565] mb-4 leading-relaxed">
                    {track.summary}
                  </p>
                  <ul className="space-y-2">
                    {track.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111827]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#0b63b8] flex-shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
