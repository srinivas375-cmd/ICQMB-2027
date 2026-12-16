import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Cpu,
  Database,
  ShieldCheck,
  Radio,
  Atom,
  BrainCircuit,
  FileDown,
} from "lucide-react";
import {
  CONFERENCE_INFO,
  HERO_SLIDES,
  HOST_INSTITUTE_SLIDES,
  IMPORTANT_DATES,
  PUBLICATION_PARTNERS,
  TECHNICAL_TRACKS,
} from "../data/conferenceData";
import { Reveal } from "../components/Reveal";

const TRACK_ICONS = [Atom, Database, BrainCircuit, ShieldCheck, Radio, Cpu];

export function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [campusSlide, setCampusSlide] = useState(0);
  const [activeTab, setActiveTab] = useState("tracks");

  useEffect(() => {
    const id = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCampusSlide((prev) => (prev + 1) % HOST_INSTITUTE_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-[#f5f7fa]">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-[#6b7487]">
                {CONFERENCE_INFO.edition} · {CONFERENCE_INFO.participationMode}
              </p>

              <div className="flex items-center gap-4">
                <img
                  src="/images/icqmb-logo.svg"
                  alt="ICQMB 2027 Crest"
                  className="h-24 w-24 rounded-full bg-white border border-slate-900/10 object-contain flex-shrink-0"
                />
                <div>
                  <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#111827]">
                    <span className="text-[#0b63b8]">{CONFERENCE_INFO.prefix}</span>
                    <span className="text-[#f27921]">{CONFERENCE_INFO.accent}</span>{" "}
                    <span>{CONFERENCE_INFO.year}</span>
                  </h1>
                  <p className="text-sm text-[#6b7487] mt-1">{CONFERENCE_INFO.tagline}</p>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-medium text-[#111827] leading-snug">
                {CONFERENCE_INFO.fullTitle}
              </h2>

              <div className="bg-[#f5f7fa] rounded-xl border border-slate-900/10 p-4 space-y-2">
                <div className="flex items-center gap-2 text-base font-semibold text-[#111827] tabular-nums">
                  <Calendar className="h-4 w-4 text-[#f27921] flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.dates}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#4b5565]">
                  <MapPin className="h-4 w-4 text-[#6b7487] flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.venueShort}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/registration"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#0b63b8] hover:bg-[#084c91] text-white font-medium text-sm transition-colors duration-150"
                >
                  <span>Register Now</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/technical-tracks"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#eceff4] hover:bg-slate-200/80 text-[#111827] font-medium text-sm border border-slate-900/10 transition-colors duration-150"
                >
                  <span>Explore 4 Tracks</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-slate-900/10 shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-slate-900 aspect-[16/10]">
                {HERO_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.caption}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      idx === heroSlide ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="text-sm font-medium text-[#111827]">
                    {HERO_SLIDES[heroSlide].caption}
                  </p>
                  <p className="text-xs text-[#6b7487]">{HERO_SLIDES[heroSlide].subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setHeroSlide(idx)}
                      className={`h-2 rounded-full transition-colors cursor-pointer ${
                        idx === heroSlide ? "w-6 bg-[#0b63b8]" : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Conference Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs font-medium text-[#6b7487] mb-1">Conference scope</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                About ICQMB 2027
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-900/10 shadow-[0_1px_2px_rgba(0,0,0,0.04)] space-y-4 text-[#4b5565] text-sm sm:text-base leading-relaxed">
              <p>
                The{" "}
                <strong className="font-medium text-[#111827]">
                  1st International Conference on Quantum-Enabled Machine Learning and Big Data
                  Analytics for Data Science (ICQMB 2027)
                </strong>{" "}
                is an international research forum dedicated to bridging quantum computing paradigms,
                scalable machine learning algorithms, and next-generation big data analytics.
              </p>
              <p>
                ICQMB 2027 brings together researchers, academicians, industry scientists, data
                engineers, and doctoral scholars across the globe to present original work, exchange
                methodologies, and explore hybrid quantum-classical intelligence for real-world
                scientific and enterprise challenges.
              </p>
              <p>
                Hosted at{" "}
                <strong className="font-medium text-[#111827]">
                  Nalanda Auditorium, Vignana Bharathi Institute of Technology (VBIT), Ghatkesar,
                  Medchal
                </strong>{" "}
                from{" "}
                <strong className="font-medium text-[#111827]">December 28–29, 2027</strong>, the
                two-day conference features keynote lectures, peer-reviewed technical sessions,
                workshops, and industry-academia panels.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proceedings, Indexing & Technical Partners (above Important Dates) */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs font-medium text-[#6b7487] mb-1">
                Proceedings &amp; indexing
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                Indexing &amp; Technical Partners
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PUBLICATION_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-[#f5f7fa] p-6 rounded-2xl border border-slate-900/10 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="h-24 bg-white rounded-xl border border-slate-900/10 px-4 py-3 flex items-center justify-center mb-4">
                      <img
                        src={partner.src}
                        alt={partner.name}
                        className="max-h-16 w-auto max-w-full object-contain"
                      />
                    </div>
                    <p className="text-xs font-medium text-[#0b63b8] mb-1">{partner.role}</p>
                    <h3 className="text-base font-semibold text-[#111827] mb-2">
                      {partner.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4b5565] leading-relaxed">
                      {partner.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Important Dates */}
      <section id="important-dates" className="py-12 sm:py-16 bg-white border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[#6b7487] mb-1">Schedule &amp; deadlines</p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                  Important Dates
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#6b7487]">
                Milestones for ICQMB 2027 authors &amp; participants
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {IMPORTANT_DATES.map((item) => (
                <div
                  key={item.step}
                  className={`rounded-2xl p-6 border transition-colors duration-150 ${
                    item.highlight
                      ? "bg-[#0b63b8] text-white border-[#0b63b8] sm:col-span-2"
                      : "bg-[#f5f7fa] border-slate-900/10 hover:border-[#0b63b8]/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                        item.highlight
                          ? "bg-[#f27921] text-white"
                          : "bg-white text-[#4b5565] border border-slate-900/10"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span
                      className={`text-xs tabular-nums ${
                        item.highlight ? "text-white/75" : "text-[#6b7487]"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3
                    className={`text-base font-semibold mb-1 ${
                      item.highlight ? "text-white" : "text-[#111827]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-2 tabular-nums ${
                      item.highlight ? "text-white" : "text-[#0b63b8]"
                    }`}
                  >
                    {item.date}
                  </p>
                  <p
                    className={`text-xs leading-relaxed ${
                      item.highlight ? "text-white/80" : "text-[#6b7487]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Host Institute */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs font-medium text-[#6b7487] mb-1">
                Vignana Bharathi Institute of Technology (Autonomous)
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                The Host Institute
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-slate-900/10 aspect-[16/10] bg-slate-900">
                  {HOST_INSTITUTE_SLIDES.map((s, idx) => (
                    <img
                      key={s.src}
                      src={s.src}
                      alt={s.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                        idx === campusSlide ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4 px-1">
                  <div>
                    <h3 className="text-sm font-semibold text-[#111827]">
                      {HOST_INSTITUTE_SLIDES[campusSlide].title}
                    </h3>
                    <p className="text-xs text-[#6b7487]">
                      {HOST_INSTITUTE_SLIDES[campusSlide].subtitle}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    {HOST_INSTITUTE_SLIDES.map((s, idx) => (
                      <button
                        key={s.src}
                        type="button"
                        aria-label={`Go to campus slide ${idx + 1}`}
                        onClick={() => setCampusSlide(idx)}
                        className={`h-2 rounded-full transition-colors cursor-pointer ${
                          idx === campusSlide
                            ? "w-5 bg-[#0b63b8]"
                            : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-900/10">
                  <h3 className="text-xs font-medium text-[#6b7487] mb-1">Conference venue</h3>
                  <p className="text-sm font-medium text-[#111827]">{CONFERENCE_INFO.venueShort}</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-slate-900/10">
                  <h3 className="text-xs font-medium text-[#6b7487] mb-1">Dates</h3>
                  <p className="text-sm font-medium text-[#111827] tabular-nums">
                    {CONFERENCE_INFO.dates}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-slate-900/10">
                  <h3 className="text-xs font-medium text-[#6b7487] mb-1">Scope</h3>
                  <p className="text-sm font-medium text-[#111827]">
                    Quantum-Enabled Machine Learning, Big Data Analytics &amp; Data Science
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#0b63b8] hover:bg-[#084c91] text-white font-medium text-xs sm:text-sm transition-colors"
                  >
                    <FileDown className="h-4 w-4" strokeWidth={1.5} />
                    <span>About VBIT &amp; ICQMB</span>
                  </Link>
                  <Link
                    to="/committee"
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white border border-slate-900/10 text-[#111827] hover:bg-[#eceff4] font-medium text-xs sm:text-sm transition-colors"
                  >
                    <span>View Committees</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Technical Tracks & Important Dates Switcher */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-[#f5f7fa] p-1 rounded-xl border border-slate-900/10">
              {["tracks", "dates"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#0b63b8] text-white"
                      : "text-[#4b5565] hover:text-[#111827]"
                  }`}
                >
                  {tab === "tracks" ? "Technical Tracks" : "Important Dates"}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "tracks" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {TECHNICAL_TRACKS.map((track, idx) => {
                const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                return (
                  <div
                    key={track.id}
                    className="bg-[#f5f7fa] p-6 rounded-2xl border border-slate-900/10 hover:border-[#0b63b8]/40 transition-colors duration-150 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        <Icon className="h-4 w-4 text-[#6b7487]" strokeWidth={1.5} />
                        <span className="text-xs font-medium text-[#6b7487]">{track.code}</span>
                      </div>
                      <h3 className="text-base font-semibold text-[#111827] mb-2 leading-snug">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4b5565] leading-relaxed mb-4">
                        {track.summary}
                      </p>
                    </div>
                    <Link
                      to="/technical-tracks"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0b63b8] hover:underline"
                    >
                      <span>View Topics</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-900/10 overflow-hidden max-w-4xl mx-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#f5f7fa] text-[#4b5565] border-b border-slate-900/10">
                  <tr>
                    <th className="py-3 px-5 font-medium">Milestone</th>
                    <th className="py-3 px-5 font-medium">Schedule</th>
                    <th className="py-3 px-5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/10">
                  {IMPORTANT_DATES.map((d) => (
                    <tr key={d.step} className="hover:bg-[#f5f7fa]">
                      <td className="py-3 px-5 font-medium text-[#111827]">{d.title}</td>
                      <td className="py-3 px-5 font-medium text-[#0b63b8] tabular-nums">{d.date}</td>
                      <td className="py-3 px-5">
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                            d.highlight
                              ? "bg-[#f27921] text-white"
                              : "bg-[#eceff4] text-[#4b5565]"
                          }`}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
