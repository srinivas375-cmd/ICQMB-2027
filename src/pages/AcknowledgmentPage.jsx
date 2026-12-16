import { CheckCircle2 } from "lucide-react";
import { CONFERENCE_INFO } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function AcknowledgmentPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            Institutional &amp; peer-review support
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            <span className="text-[#0b63b8]">Acknowledgement</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565]">
            Gratitude to our management, academic councils, reviewers, and technical partners.
          </p>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10 space-y-6 text-[#4b5565] text-sm sm:text-base leading-relaxed">
            <p>
              The organizing committee of{" "}
              <strong className="font-medium text-[#111827]">{CONFERENCE_INFO.shortName}</strong>{" "}
              gratefully acknowledges the continuous guidance and infrastructure support provided by
              the management, Principal, Director, and faculty of{" "}
              <strong className="font-medium text-[#111827]">
                Vignana Bharathi Institute of Technology (Autonomous)
              </strong>
              , Hyderabad.
            </p>
            <div className="space-y-3">
              {[
                "Peer-review management workflow supported through standard academic submission and review services.",
                "Technical co-sponsorship, accreditation, and institutional quality guidance from AICTE, NBA, NAAC, UGC, and JNTUH.",
                "Dedicated contributions from international and national advisory board members, track chairs, and reviewers.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#0b63b8] flex-shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span className="text-xs sm:text-sm text-[#111827]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
