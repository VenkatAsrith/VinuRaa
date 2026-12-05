import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, MessageCircle, Linkedin } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/navigation';
import { TEAM_MEMBERS } from '../data/team';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-[#111111] text-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
          {/* Brand column with uploaded VINURA logo */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#B52F32]">
              <img
                src={SITE_INFO.assets.logo}
                alt="VINURA — Every story starts with someone who listens"
                className="h-16 w-auto object-contain sm:h-20"
                loading="lazy"
              />
            </Link>

            <p className="font-mono-label mt-4 text-[11px] text-[#B52F32]">
              {SITE_INFO.tagline}
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B5B0]">
              Practical technology education, AI-assisted development workshops, and guided student
              mentorship built to help learners turn curiosity into real, deployable projects.
            </p>
          </div>

          {/* Navigation & Focus Areas */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <p className="font-mono-label mb-4 text-[11px] text-[#B52F32]">Navigation</p>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-block py-0.5 text-[#B8B5B0] transition-colors hover:text-[#F4F1EC]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-label mb-4 text-[11px] text-[#B52F32]">Focus Areas</p>
              <ul className="space-y-3 text-sm text-[#B8B5B0]">
                <li>
                  <Link to="/workshops" className="inline-block py-0.5 transition-colors hover:text-[#F4F1EC]">
                    AI-Powered Web Workshops
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="inline-block py-0.5 transition-colors hover:text-[#F4F1EC]">
                    Workshop Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/#documents" className="inline-block py-0.5 transition-colors hover:text-[#F4F1EC]">
                    Workshop Reports
                  </Link>
                </li>
                <li>
                  <Link to="/workshops#enquire" className="inline-block py-0.5 transition-colors hover:text-[#F4F1EC]">
                    Institutional Collaborations
                  </Link>
                </li>
                <li>
                  <Link to="/tutoring" className="inline-block py-0.5 transition-colors hover:text-[#F4F1EC]">
                    Tutoring &amp; Mentorship
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact & LinkedIn */}
          <div className="lg:col-span-3">
            <p className="font-mono-label mb-4 text-[11px] text-[#B52F32]">Connect</p>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#F4F1EC] transition-colors hover:text-[#B52F32]"
                >
                  <Phone className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F4F1EC] transition-colors hover:text-[#B52F32]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                  <span>WhatsApp VINURA</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 break-all text-[#B8B5B0] transition-colors hover:text-[#F4F1EC]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B52F32]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-white/12 pt-5">
              <p className="font-mono-label mb-3 text-[10px] text-[#B8B5B0]">Team LinkedIn</p>
              <div className="flex flex-col gap-2.5 text-xs">
                {TEAM_MEMBERS.map((member) => (
                  <a
                    key={member.id}
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#B8B5B0] transition-colors hover:text-[#F4F1EC]"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-[#B52F32]" aria-hidden="true" />
                    <span>{member.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#B52F32]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-7 text-xs text-[#B8B5B0] sm:flex-row sm:items-center">
          <p>© {currentYear} VINURA. Practical Technology Education &amp; Workshops.</p>
          <p className="font-mono-label text-[10px]">
            Workshops • AI Bootcamps • Tutoring • Project-Based Learning
          </p>
        </div>
      </div>
    </footer>
  );
}
