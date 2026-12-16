import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Info,
  Mic2,
  Users,
  BookOpen,
  Calendar,
  Scale,
  ChevronDown,
  UserPlus,
  Award,
  Phone,
  Menu,
  X,
  Instagram,
  Linkedin,
} from "lucide-react";
import { ACCREDITATIONS, CONFERENCE_INFO } from "../data/conferenceData";

const ETHICS_LINKS = [
  { name: "Author Guidelines", to: "/author-guidelines" },
  { name: "Editor Guidelines", to: "/editor-guidelines" },
  { name: "Reviewer Guidelines", to: "/reviewer-guidelines" },
  { name: "Review Process", to: "/review-process" },
];

function NavItem({ to, icon: Icon, children, onClick }) {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center whitespace-nowrap h-9 text-xs font-medium px-3 rounded-lg transition-colors duration-150 ${
        active
          ? "bg-white text-[#0b63b8]"
          : "text-white/90 hover:text-white hover:bg-white/10"
      }`}
    >
      {Icon && <Icon className="h-4 w-4 mr-2 flex-shrink-0 opacity-85" strokeWidth={1.5} />}
      {children}
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ethicsOpen, setEthicsOpen] = useState(false);
  const [mobileEthicsOpen, setMobileEthicsOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleDatesClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (pathname !== "/") {
      navigate("/#important-dates");
      setTimeout(() => {
        document.getElementById("important-dates")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document.getElementById("important-dates")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="w-full z-50 bg-white">
      <div className="bg-[#084c91] text-white text-xs py-2 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <a
            href={`tel:${CONFERENCE_INFO.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 font-medium whitespace-nowrap text-white/90 hover:text-white transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 text-white/75" strokeWidth={1.5} />
            <span className="hidden sm:inline">{CONFERENCE_INFO.phone}</span>
          </a>

          <Link
            to="/registration"
            className="flex-1 overflow-hidden mx-2 sm:mx-6"
            title="Go to Registration"
          >
            <div className="animate-marquee font-medium text-white/90 hover:text-white transition-colors">
              <span className="mr-12">
                1st International Conference on ICQMB 2027 · December 28–29, 2027 at Nalanda Auditorium, VBIT, Ghatkesar, Medchal · Full paper submission: October 9, 2027
              </span>
              <span className="mr-12">
                1st International Conference on ICQMB 2027 · December 28–29, 2027 at Nalanda Auditorium, VBIT, Ghatkesar, Medchal · Full paper submission: October 9, 2027
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={CONFERENCE_INFO.socials[0].href}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={CONFERENCE_INFO.socials[1].href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={CONFERENCE_INFO.socials[2].href}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-white/80 hover:text-white transition-colors text-xs font-medium"
            >
              𝕏
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-slate-900/10 py-3 px-4 sm:px-6">
        <div className="max-w-[1440px] mx-auto flex flex-row items-center justify-between gap-3 sm:gap-5 flex-nowrap">
          <Link to="/" className="flex items-center gap-3 sm:gap-4 min-w-0 justify-start">
            <img
              src="/images/icqmb-logo.svg"
              alt="ICQMB 2027 Logo"
              className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 rounded-full object-contain border border-slate-900/10 bg-white flex-shrink-0"
            />
            <img
              src="/images/vbit-banner.jpg"
              alt="Vignana Bharathi Institute of Technology"
              className="h-14 sm:h-20 lg:h-24 w-auto max-w-full object-contain"
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 flex-nowrap justify-end flex-shrink-0">
            {ACCREDITATIONS.map((badge) => (
              <div
                key={badge.name}
                className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 rounded-xl bg-white border border-slate-900/10 p-1 flex items-center justify-center flex-shrink-0"
                title={badge.alt}
              >
                <img
                  src={badge.src}
                  alt={badge.alt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-[#0b63b8] border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between">
          <div className="hidden xl:flex items-center gap-1 w-full justify-center">
            <NavItem to="/" icon={Home}>
              Home
            </NavItem>
            <NavItem to="/about" icon={Info}>
              About
            </NavItem>
            <NavItem to="/keynote-speakers" icon={Mic2}>
              Keynote Speakers
            </NavItem>
            <NavItem to="/committee" icon={Users}>
              Committee
            </NavItem>
            <NavItem to="/technical-tracks" icon={BookOpen}>
              Tracks
            </NavItem>
            <a
              href="/#important-dates"
              onClick={handleDatesClick}
              className="flex items-center whitespace-nowrap h-9 text-xs font-medium text-white/90 hover:text-white px-3 rounded-lg hover:bg-white/10 transition-colors duration-150"
            >
              <Calendar className="h-4 w-4 mr-2 flex-shrink-0 opacity-85" strokeWidth={1.5} />
              Important Dates
            </a>

            <div
              className="relative"
              onMouseEnter={() => setEthicsOpen(true)}
              onMouseLeave={() => setEthicsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setEthicsOpen((v) => !v)}
                aria-expanded={ethicsOpen}
                className="flex items-center whitespace-nowrap h-9 text-xs font-medium text-white/90 hover:text-white px-3 rounded-lg hover:bg-white/10 transition-colors duration-150 cursor-pointer"
              >
                <Scale className="h-4 w-4 mr-2 flex-shrink-0 opacity-85" strokeWidth={1.5} />
                Ethics &amp; Malpractices
                <ChevronDown
                  className={`h-4 w-4 ml-1 transition-transform duration-150 ${
                    ethicsOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {ethicsOpen && (
                <div className="absolute left-0 top-full pt-1 w-52 z-50">
                  <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-slate-900/10 py-1.5 overflow-hidden">
                    {ETHICS_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setEthicsOpen(false)}
                        className="block px-4 py-2 text-xs font-medium text-[#4b5565] hover:bg-[#f5f7fa] hover:text-[#0b63b8] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavItem to="/registration" icon={UserPlus}>
              Registration
            </NavItem>
            <NavItem to="/acknowledgment" icon={Award}>
              Acknowledgement
            </NavItem>
            <NavItem to="/contact" icon={Phone}>
              Contact
            </NavItem>
          </div>

          <div className="xl:hidden flex items-center justify-between w-full">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-white font-semibold text-sm">{CONFERENCE_INFO.shortName}</span>
              <span className="text-white/75 text-xs tabular-nums">{CONFERENCE_INFO.dates}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden bg-[#084c91] border-t border-white/10 px-4 py-3 space-y-1">
            {[
              { to: "/", label: "Home", icon: Home },
              { to: "/about", label: "About", icon: Info },
              { to: "/keynote-speakers", label: "Keynote Speakers", icon: Mic2 },
              { to: "/committee", label: "Committee", icon: Users },
              { to: "/technical-tracks", label: "Tracks", icon: BookOpen },
            ].map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
              >
                <Icon className="h-4 w-4 mr-3" strokeWidth={1.5} />
                {label}
              </Link>
            ))}

            <a
              href="/#important-dates"
              onClick={handleDatesClick}
              className="flex items-center text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
            >
              <Calendar className="h-4 w-4 mr-3" strokeWidth={1.5} />
              Important Dates
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileEthicsOpen((v) => !v)}
                className="w-full flex items-center justify-between text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
              >
                <span className="flex items-center">
                  <Scale className="h-4 w-4 mr-3" strokeWidth={1.5} />
                  Ethics &amp; Malpractices
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileEthicsOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {mobileEthicsOpen && (
                <div className="pl-9 space-y-1 py-1">
                  {ETHICS_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-3 text-xs font-medium text-white/80 hover:text-white rounded-lg hover:bg-white/10"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/registration"
              onClick={() => setMobileOpen(false)}
              className="flex items-center text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
            >
              <UserPlus className="h-4 w-4 mr-3" strokeWidth={1.5} />
              Registration
            </Link>
            <Link
              to="/acknowledgment"
              onClick={() => setMobileOpen(false)}
              className="flex items-center text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
            >
              <Award className="h-4 w-4 mr-3" strokeWidth={1.5} />
              Acknowledgement
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center text-white/90 hover:text-white p-2 text-sm font-medium rounded-lg hover:bg-white/10"
            >
              <Phone className="h-4 w-4 mr-3" strokeWidth={1.5} />
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
