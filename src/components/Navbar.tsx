import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'activity', index: '02', label: 'Activity' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'skills', index: '04', label: 'Skills' },
  { id: 'contact', index: '05', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!menuOpen) {
        if (y > 480 && y > lastY + 8) {
          setHidden(true);
        } else if (y < lastY - 6 || y < 240) {
          setHidden(false);
        }
      }
      lastY = y;

      const probe = y + 200;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= probe) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#1d4ed8] via-[#0d9488] to-[#f59e0b]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled || menuOpen
            ? 'bg-white/90 backdrop-blur-xl border-b border-black/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-medium tracking-tight text-[#0f172a] hover:text-[#1d4ed8] transition-colors whitespace-nowrap shrink-0"
          >
            {PROFILE.fullName}
            <span className="text-[#0d9488]">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#1d4ed8] font-medium'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#0d9488]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white rounded-lg bg-[#0f172a] hover:bg-[#1d4ed8] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_16px_-8px_rgba(29,78,216,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
            >
              Get in touch
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/20 text-black bg-white hover:border-black transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-white/98 backdrop-blur-2xl pt-24 px-6 pb-10 flex flex-col justify-between md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-black/10 border-y border-black/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="py-5 flex items-baseline gap-4 text-3xl font-display font-light text-[#0f172a] hover:text-[#1d4ed8] transition-colors"
                >
                  <span className="font-mono text-xs text-[#0d9488] font-medium tabular-nums">
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0f766e] text-white font-medium text-sm hover:opacity-95 transition-opacity"
              >
                Get in touch
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-center font-mono text-xs text-[#4a4a4a] hover:text-black transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
