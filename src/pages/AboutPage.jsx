import { Link } from "react-router-dom";
import { Calendar, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { CONFERENCE_INFO, ACCREDITATIONS } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">
            About the conference &amp; host institute
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            About <span className="text-[#0b63b8]">IC</span>
            <span className="text-[#f27921]">QMB</span> 2027
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-3xl mx-auto">
            {CONFERENCE_INFO.fullTitle} — hosted at Vignana Bharathi Institute of Technology, Ghatkesar, Medchal.
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
            <div className="lg:col-span-5">
              <img
                src="/images/night.jpg"
                alt="Vignana Bharathi Institute of Technology"
                className="w-full h-64 sm:h-72 object-cover rounded-xl border border-slate-900/10"
              />
            </div>
            <div className="lg:col-span-7 space-y-4 text-[#4b5565] text-sm sm:text-base leading-relaxed">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111827]">
                Vignana Bharathi Institute of Technology (Autonomous)
              </h2>
              <p>
                Established in 2004,{" "}
                <strong className="font-medium text-[#111827]">
                  Vignana Bharathi Institute of Technology (Vignana Bharathi Institute of Technology)
                </strong>{" "}
                is a premier autonomous engineering institution located at Aushapur, Ghatkesar,
                Hyderabad, Telangana. Accredited by{" "}
                <strong className="font-medium text-[#111827]">NBA</strong> and{" "}
                <strong className="font-medium text-[#111827]">NAAC with A+ Grade</strong>, approved
                by <strong className="font-medium text-[#111827]">AICTE</strong>, and affiliated to{" "}
                <strong className="font-medium text-[#111827]">JNTUH</strong>, Vignana Bharathi Institute of Technology is committed to{" "}
                “Innovating for a Smarter Tomorrow”.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111827] bg-[#f5f7fa] border border-slate-900/10 px-3.5 py-2.5 rounded-lg tabular-nums">
                  <Calendar className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.dates}</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111827] bg-[#f5f7fa] border border-slate-900/10 px-3.5 py-2.5 rounded-lg">
                  <MapPin className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                  <span>Vignana Bharathi Institute of Technology</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-4 border border-slate-900/10 overflow-hidden">
              <img
                src="/images/main.png"
                alt="Vignana Bharathi Institute of Technology Campus Panorama"
                className="w-full h-60 object-cover rounded-xl"
              />
            </div>
            <div className="bg-white rounded-2xl p-4 border border-slate-900/10 overflow-hidden">
              <img
                src="/images/01.JPG"
                alt="Vignana Bharathi Institute of Technology Main Campus Building"
                className="w-full h-60 object-cover rounded-xl"
              />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
            <h2 className="text-xl font-semibold text-[#111827] mb-4">Conference Objectives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#4b5565]">
              {[
                "Advance foundational and applied research in Quantum-Enabled Machine Learning and Big Data Analytics for Data Science.",
                "Showcase scalable Big Data Analytics architectures, cloud lakehouses, and real-time distributed data science systems.",
                "Foster cross-disciplinary collaboration among global universities, national R&D labs, and technology enterprises.",
                "Encourage young researchers and students through expert keynotes, peer-reviewed tracks, and technical mentorship.",
              ].map((obj) => (
                <div
                  key={obj}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0b63b8] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{obj}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {ACCREDITATIONS.map((b) => (
                  <div
                    key={b.name}
                    title={b.alt}
                    className="h-14 w-14 rounded-xl border border-slate-900/10 p-1.5 bg-white flex items-center justify-center"
                  >
                    <img
                      src={b.src}
                      alt={b.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
              <Link
                to="/technical-tracks"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#0b63b8] hover:bg-[#084c91] text-white font-medium text-xs sm:text-sm transition-colors"
              >
                <span>Explore Conference Tracks</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
