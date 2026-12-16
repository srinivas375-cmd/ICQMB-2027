import { Atom, Database, BrainCircuit, ShieldCheck, Briefcase, Cpu, CheckCircle2 } from "lucide-react";
import { TECHNICAL_TRACKS } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

const TRACK_STYLES = [
  {
    icon: Atom,
    topBorder: "border-t-[#0b63b8]",
    iconBg: "bg-[#0b63b8]/10 text-[#0b63b8] border-[#0b63b8]/20",
    pill: "bg-[#0b63b8] text-white",
    summaryBorder: "border-l-[#0b63b8]",
    check: "text-[#0b63b8]",
  },
  {
    icon: Database,
    topBorder: "border-t-[#0891b2]",
    iconBg: "bg-[#0891b2]/10 text-[#0891b2] border-[#0891b2]/20",
    pill: "bg-[#0891b2] text-white",
    summaryBorder: "border-l-[#0891b2]",
    check: "text-[#0891b2]",
  },
  {
    icon: BrainCircuit,
    topBorder: "border-t-[#f27921]",
    iconBg: "bg-[#f27921]/10 text-[#f27921] border-[#f27921]/25",
    pill: "bg-[#f27921] text-white",
    summaryBorder: "border-l-[#f27921]",
    check: "text-[#f27921]",
  },
  {
    icon: ShieldCheck,
    topBorder: "border-t-[#7c3aed]",
    iconBg: "bg-[#7c3aed]/10 text-[#7c3aed] border-[#7c3aed]/20",
    pill: "bg-[#7c3aed] text-white",
    summaryBorder: "border-l-[#7c3aed]",
    check: "text-[#7c3aed]",
  },
  {
    icon: Briefcase,
    topBorder: "border-t-[#d97706]",
    iconBg: "bg-[#d97706]/10 text-[#d97706] border-[#d97706]/25",
    pill: "bg-[#d97706] text-white",
    summaryBorder: "border-l-[#d97706]",
    check: "text-[#d97706]",
  },
  {
    icon: Cpu,
    topBorder: "border-t-[#059669]",
    iconBg: "bg-[#059669]/10 text-[#059669] border-[#059669]/20",
    pill: "bg-[#059669] text-white",
    summaryBorder: "border-l-[#059669]",
    check: "text-[#059669]",
  },
];

function TopicItem({ topic, checkClass }) {
  const colonIdx = topic.indexOf(":");
  if (colonIdx === -1) {
    return (
      <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
        <CheckCircle2 className={`h-4 w-4 ${checkClass} flex-shrink-0 mt-0.5`} strokeWidth={1.75} />
        <span>{topic}</span>
      </li>
    );
  }

  const lead = topic.slice(0, colonIdx);
  const rest = topic.slice(colonIdx + 1);
  return (
    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#374151] leading-relaxed">
      <CheckCircle2 className={`h-4 w-4 ${checkClass} flex-shrink-0 mt-0.5`} strokeWidth={1.75} />
      <span>
        <strong className="font-semibold text-[#111827]">{lead}:</strong>
        {rest}
      </span>
    </li>
  );
}

export function TracksPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Technical <span className="text-[#0b63b8]">Tracks</span>
          </h1>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECHNICAL_TRACKS.map((track, idx) => {
            const style = TRACK_STYLES[idx % TRACK_STYLES.length];
            const Icon = style.icon;
            return (
              <Reveal key={track.id} delay={idx * 40}>
                <div
                  className={`bg-white rounded-2xl p-6 sm:p-7 border border-slate-900/10 border-t-4 ${style.topBorder} shadow-[0_2px_12px_rgba(15,23,42,0.03)] h-full flex flex-col gap-4`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-xl border ${style.iconBg} flex-shrink-0`}>
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="space-y-1.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${style.pill}`}
                      >
                        {track.code}
                      </span>
                      <h2 className="text-base sm:text-lg font-semibold text-[#111827] leading-snug">
                        {track.title}
                      </h2>
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm text-[#4b5565] leading-relaxed pl-3 border-l-2 ${style.summaryBorder} bg-[#f8fafc] py-2 pr-3 rounded-r-lg`}
                  >
                    {track.summary}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {track.topics.map((topic) => (
                      <TopicItem key={topic} topic={topic} checkClass={style.check} />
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
