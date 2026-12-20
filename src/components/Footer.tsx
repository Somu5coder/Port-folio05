import { ChevronRight, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SocialGlyph } from './TechIcons';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#071a21] text-white pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div>
            <h3 className="text-[22px] font-bold tracking-tight text-white">
              {PROFILE.firstName}&apos;s Portfolio
            </h3>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#c7dcdf] max-w-[34ch]">
              Thank you for visiting my personal portfolio website. Connect with me over socials.
            </p>
            <p className="mt-4 text-[14.5px] text-[#d4e7ea]">
              Keep Rising. Connect with me anytime over email or socials!
            </p>
          </div>

          <div>
            <h3 className="text-[22px] font-bold tracking-tight text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="group inline-flex items-center gap-2 text-[14.5px] text-[#d4e7ea] hover:text-[#fbbf24] transition-colors"
                  >
                    <span className="w-4 h-4 rounded-full bg-white text-[#071a21] group-hover:bg-[#fbbf24] inline-flex items-center justify-center transition-colors">
                      <ChevronRight className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[22px] font-bold tracking-tight text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-[14.5px] text-[#d4e7ea]">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="hover:text-[#fbbf24] transition-colors tabular-nums">
                  {PROFILE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[#fbbf24] transition-colors break-all">
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={PROFILE.socials[0].href}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white text-[#071a21] hover:bg-[#fbbf24] inline-flex items-center justify-center transition-colors"
              >
                <SocialGlyph id="linkedin" className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials[1].href}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-white text-[#071a21] hover:bg-[#fbbf24] inline-flex items-center justify-center transition-colors"
              >
                <SocialGlyph id="github" className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="w-10 h-10 rounded-full bg-white text-[#071a21] hover:bg-[#fbbf24] inline-flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <p className="pt-5 text-center text-[13.5px] font-medium text-[#d4e7ea] flex items-center justify-center gap-1.5 flex-wrap">
          <span>Designed With</span>
          <Heart className="w-3.5 h-3.5 text-[#fb7185] fill-[#fb7185]" aria-hidden="true" />
          <span>By</span>
          <span className="text-[#fbbf24] font-semibold">{PROFILE.fullName}</span>
        </p>
      </div>
    </footer>
  );
}
