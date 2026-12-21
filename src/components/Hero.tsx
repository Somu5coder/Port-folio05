import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE, TICKER_ITEMS } from '../data/portfolioData';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 60, y: 40 });
  const [imgFailed, setImgFailed] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPortrait = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] pt-28 pb-12 flex flex-col justify-between overflow-x-clip bg-white"
    >
      {/* Airy cobalt & teal ambient light fields, grid, spotlight & orbital rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="animate-drift-a absolute -top-[18vmax] -right-[14vmax] w-[58vmax] h-[58vmax] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(closest-side, rgba(29, 78, 216, 0.095), transparent)',
          }}
        />
        <div
          className="animate-drift-b absolute -bottom-[26vmax] -left-[18vmax] w-[54vmax] h-[54vmax] rounded-full opacity-70"
          style={{
            background:
              'radial-gradient(closest-side, rgba(13, 148, 136, 0.09), transparent)',
          }}
        />
        <div className="editorial-grid-bg absolute inset-0" />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(29, 78, 216, 0.07), transparent 62%)`,
          }}
        />

        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="hidden sm:block absolute top-1/2 -right-[10vw] -translate-y-1/2 w-[min(90vh,820px)] opacity-90"
        >
          <defs>
            <linearGradient id="somu-orb-cobalt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1d4ed8" stopOpacity="0.45" />
              <stop offset="0.55" stopColor="#0d9488" stopOpacity="0.28" />
              <stop offset="1" stopColor="#d97706" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g className="animate-orbit-slow">
            <ellipse cx="400" cy="400" rx="370" ry="370" stroke="url(#somu-orb-cobalt)" strokeWidth="1.2" />
            <circle cx="770" cy="400" r="4.5" fill="#1d4ed8" />
          </g>
          <g className="animate-orbit-reverse">
            <ellipse cx="400" cy="400" rx="285" ry="200" stroke="rgba(13,148,136,0.28)" strokeWidth="1" />
            <circle cx="115" cy="400" r="3.5" fill="#0d9488" />
          </g>
          <g className="animate-orbit-mid">
            <ellipse cx="400" cy="400" rx="190" ry="290" stroke="rgba(217,119,6,0.22)" strokeWidth="1" />
            <circle cx="400" cy="110" r="3" fill="#d97706" />
          </g>
        </svg>

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Main split grid */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 sm:px-8 my-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-12 lg:gap-16 py-6">
        <div className="flex flex-col items-start gap-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs sm:text-[13px] tracking-wide text-[#0f766e] font-medium"
          >
            {PROFILE.roleLine}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-light text-[clamp(3.2rem,6.8vw,6.8rem)] leading-[0.94] tracking-[-0.045em] text-[#0f172a]"
          >
            {PROFILE.firstName}
            <br />
            <span className="font-display-italic hero-gradient-text pr-2">
              {PROFILE.lastName}
            </span>
            <span className="text-[#d97706]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[34rem] text-base sm:text-lg leading-[1.62] text-[#334155]"
          >
            I build{' '}
            <em className="font-display-italic text-[#1d4ed8] text-[1.06em] italic">
              full-stack web platforms
            </em>
            , cross-platform Flutter apps, and clean database systems while pursuing my
            BCA at Marwadi University.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0f766e] text-white text-sm font-medium hover:shadow-[0_14px_28px_-12px_rgba(29,78,216,0.55)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
            >
              View projects
            </button>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="px-6 py-3 rounded-lg border border-[#cbd5e1] bg-white text-[#0f172a] text-sm font-medium hover:border-[#1d4ed8] hover:text-[#1d4ed8] hover:bg-[#f2f5fa] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
            >
              About me
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-mono text-[#334155]"
          >
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1d4ed8] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5 text-[#1d4ed8]" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#0f766e] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0f766e]" />
                {PROFILE.email}
              </a>
            </li>
          </motion.ul>
        </div>

        {/* Arch-framed monochrome computer & coder photo */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[400px] lg:max-w-[420px]"
          style={{ perspective: 1200 }}
          onMouseMove={handlePortraitMove}
          onMouseLeave={resetPortrait}
        >
          <span
            aria-hidden="true"
            className="hidden sm:block absolute top-[40%] -left-3.5 w-5 h-5 border-t-2 border-l-2 border-[#1d4ed8]/65 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-3.5 -right-3.5 w-5 h-5 border-b-2 border-r-2 border-[#0d9488]/65 pointer-events-none"
          />

          <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="portrait-conic-frame relative p-2.5 rounded-t-[210px] rounded-b-[24px] shadow-[0_36px_80px_-34px_rgba(29,78,216,0.28)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-[16px] bg-[#efefef]">
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Somu Maity coding on a laptop and monitor setup"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center grayscale contrast-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#f2f2f2] text-black font-display text-6xl font-light">
                  SM
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 78%, rgba(255, 255, 255, 0.22) 100%)',
                }}
              />
            </div>
          </motion.div>

          <div className="mt-3.5 px-1 flex items-center justify-between font-mono text-[11px] text-[#555555]">
            <span>{PROFILE.portraitCaptionLeft}</span>
            <span className="tabular-nums">{PROFILE.portraitCaptionRight}</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue & marquee ticker */}
      <div className="relative z-10 mt-8">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('about');
          }}
          aria-label="Scroll to About"
          className="hidden lg:flex mx-auto mb-6 w-fit flex-col items-center gap-2 text-[#555555] hover:text-black transition-colors"
        >
          <span className="relative w-px h-10 bg-[#cbd5e1] overflow-hidden">
            <span className="animate-scroll-cue absolute inset-0 bg-gradient-to-b from-transparent via-[#1d4ed8] to-[#0d9488]" />
          </span>
        </a>

        <div className="marquee-wrapper ticker-mask border-y border-slate-200 bg-[#f8fafc] overflow-hidden">
          <div className="marquee-track flex items-center gap-10 py-4 pr-10">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-10 whitespace-nowrap text-xs font-mono tracking-wide text-[#0f172a]"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className={
                    idx % 3 === 0
                      ? 'text-[#1d4ed8] font-bold'
                      : idx % 3 === 1
                        ? 'text-[#0d9488] font-bold'
                        : 'text-[#d97706] font-bold'
                  }
                >
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
