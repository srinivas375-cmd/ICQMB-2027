import { Users } from "lucide-react";
import { COMMITTEE_GROUPS } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function CommitteePage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            Vignana Bharathi Institute of Technology (Autonomous)
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            Organizing <span className="text-[#0b63b8]">Committees</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto">
            Leadership, Steering, Organizing, and Global Advisory Boards guiding ICQMB 2027.
          </p>
        </Reveal>

        <div className="space-y-10">
          {COMMITTEE_GROUPS.map((group) => (
            <Reveal key={group.id}>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                  <h2 className="text-xl font-semibold text-[#111827]">{group.title}</h2>
                </div>
                <span className="text-xs text-[#6b7487]">{group.badge}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.members.map((member) => (
                  <div
                    key={`${group.id}-${member.name}`}
                    className="bg-white p-5 rounded-2xl border border-slate-900/10 flex items-center gap-4"
                  >
                    {member.image && (
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`${
                          group.id === "intl-advisory" || group.id === "nat-advisory"
                            ? "h-20 w-20"
                            : "h-16 w-16"
                        } rounded-xl object-cover object-top border border-slate-900/10 flex-shrink-0`}
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-[#111827] text-sm sm:text-base mb-0.5">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4b5565] leading-snug">
                        {member.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
