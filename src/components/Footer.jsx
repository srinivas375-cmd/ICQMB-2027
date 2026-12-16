import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ExternalLink, Instagram, Linkedin } from "lucide-react";
import { CONFERENCE_INFO } from "../data/conferenceData";

export function Footer() {
  return (
    <footer className="bg-[#084c91] text-white pt-12 pb-8 border-t border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/icqmb-logo.svg"
                alt="ICQMB 2027"
                className="h-12 w-12 rounded-full bg-white object-contain border border-white/15 flex-shrink-0"
              />
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  <span>IC</span>
                  <span className="text-[#f27921]">QMB</span> 2027
                </h2>
                <p className="text-xs text-white/75 tabular-nums">{CONFERENCE_INFO.dates}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
              {CONFERENCE_INFO.fullTitle}
            </p>
            <div className="flex items-center gap-2">
              <a
                href={CONFERENCE_INFO.socials[0].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={CONFERENCE_INFO.socials[1].href}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={CONFERENCE_INFO.socials[2].href}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-xs font-medium"
              >
                𝕏
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white mb-4">Contact us</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${CONFERENCE_INFO.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-white/70 flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-white/70 flex-shrink-0" strokeWidth={1.5} />
                  <span>{CONFERENCE_INFO.phone}</span>
                </a>
              </li>
              <li className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:underline"
                >
                  <span>Open contact directory</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white mb-4">Venue</h3>
            <a
              href={CONFERENCE_INFO.mapLink}
              target="_blank"
              rel="noreferrer"
              className="group block text-xs sm:text-sm text-white/80 leading-relaxed hover:text-white transition-colors"
            >
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-white/70 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{CONFERENCE_INFO.venueFull}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-white mt-2 group-hover:underline">
                <span>Open in Maps</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Indexing &amp; Technical Partners
            </h3>
            <p className="text-xs text-white/75 mb-4 leading-relaxed">
              Proceedings considered for Atlantis Press (Springer Nature) &amp; Web of Science indexing.
            </p>
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <div className="bg-white rounded-xl p-2 h-14 flex items-center justify-center">
                <img
                  src="/images/partner-wos-hq.jpg"
                  alt="Clarivate Web of Science"
                  className="max-h-10 w-full object-contain"
                />
              </div>
              <div className="bg-white rounded-xl p-2 h-14 flex items-center justify-center">
                <img
                  src="/images/partner-atlantis.png"
                  alt="Atlantis Press - Part of Springer Nature"
                  className="max-h-10 w-full object-contain"
                />
              </div>
              <div className="bg-white rounded-xl p-2 h-14 flex items-center justify-center">
                <img
                  src="/images/partner-springer.svg"
                  alt="Springer"
                  className="max-h-9 w-full object-contain"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-white/80 font-medium">
              <Link to="/technical-tracks" className="hover:text-white transition-colors">
                Tracks
              </Link>
              <span>·</span>
              <Link to="/author-guidelines" className="hover:text-white transition-colors">
                Author Guidelines
              </Link>
              <span>·</span>
              <Link to="/registration" className="hover:text-white transition-colors">
                Registration
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/75">
          <p>Copyright © 2027 Vignana Bharathi Institute of Technology. All rights reserved.</p>
          <p>Managed by {CONFERENCE_INFO.department}</p>
        </div>
      </div>
    </footer>
  );
}
