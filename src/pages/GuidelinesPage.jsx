import { CheckCircle2, FileText, ExternalLink, Download } from "lucide-react";
import { GUIDELINES_CONTENT } from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

const STEP_COLORS = [
  "bg-[#0b63b8]",
  "bg-[#0891b2]",
  "bg-[#f27921]",
  "bg-[#059669]",
];

export function GuidelinesPage({ variant }) {
  const data = GUIDELINES_CONTENT[variant] || GUIDELINES_CONTENT.author;

  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal className="text-center">
          <p className="text-xs font-medium text-[#6b7487] mb-2">{data.badge}</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mb-3">
            {data.title} <span className="text-[#0b63b8]">{data.highlight}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4b5565] max-w-2xl mx-auto mb-6">
            {data.subtitle}
          </p>
          <div className="bg-white rounded-2xl p-6 border border-slate-900/10 border-t-4 border-t-[#0b63b8] text-left text-sm sm:text-base text-[#4b5565] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p>{data.intro}</p>
            {data.templateDownloads ? (
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-shrink-0">
                {data.templateDownloads.map((tpl) => (
                  <a
                    key={tpl.label}
                    href={tpl.href}
                    download={tpl.fileName}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg text-white font-medium text-xs whitespace-nowrap transition-colors ${
                      tpl.variant === "latex"
                        ? "bg-[#f27921] hover:bg-[#d96512]"
                        : "bg-[#0b63b8] hover:bg-[#084c91]"
                    }`}
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    <span>{tpl.label}</span>
                  </a>
                ))}
              </div>
            ) : (
              data.publisherLink && (
                <a
                  href={data.publisherLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#0b63b8] hover:bg-[#084c91] text-white font-medium text-xs whitespace-nowrap transition-colors flex-shrink-0"
                >
                  <span>{data.publisherLink.label}</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                </a>
              )
            )}
          </div>
        </Reveal>

        {data.steps && (
          <Reveal>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
              <h2 className="text-lg font-semibold text-[#111827] mb-4">Submission Process</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.steps.map((s, idx) => (
                  <div
                    key={s.step}
                    className="p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10"
                  >
                    <span
                      className={`inline-flex items-center justify-center h-7 w-7 rounded-md ${
                        STEP_COLORS[idx % STEP_COLORS.length]
                      } text-white text-xs font-medium tabular-nums mb-3`}
                    >
                      {s.step}
                    </span>
                    <h3 className="text-sm font-semibold text-[#111827] mb-1">{s.title}</h3>
                    <p className="text-xs text-[#4b5565] leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        <div className="space-y-4">
          {data.sections.map((sec, idx) => (
            <Reveal key={sec.heading} delay={idx * 40}>
              <div className="bg-white rounded-2xl p-6 border border-slate-900/10">
                <h2 className="text-base sm:text-lg font-semibold text-[#111827] mb-2 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#0b63b8] flex-shrink-0" strokeWidth={1.5} />
                  <span>{sec.heading}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#4b5565] leading-relaxed">{sec.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {data.criteria && (
          <Reveal>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10">
              <h2 className="text-xl font-semibold text-[#111827] mb-4">Evaluation Criteria</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.criteria.map((c) => (
                  <div
                    key={c.title}
                    className="p-4 rounded-xl bg-[#f5f7fa] border border-slate-900/10"
                  >
                    <h3 className="font-semibold text-[#111827] text-sm mb-1 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0b63b8]" strokeWidth={1.5} />
                      <span>{c.title}</span>
                    </h3>
                    <p className="text-xs text-[#4b5565] leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
