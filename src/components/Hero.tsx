import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownCircle } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolioData';
import { ParticleCanvas } from './ParticleCanvas';
import { SocialGlyph } from './TechIcons';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 160, damping: 20 });
  const springY = useSpring(tiltY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(springY, [-1, 1], [10, -10]);
  const rotateY = useTransform(springX, [-1, 1], [-10, 10]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayed(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, 65);
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && displayed.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const handleAvatarMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    tiltX.set(nx);
    tiltY.set(ny);
  };

  const resetAvatarTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative bg-[#f4f7f8] overflow-hidden"
    >
      <div className="relative min-h-[calc(100svh-64px)] max-h-[820px] flex items-center">
        <ParticleCanvas />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.45rem,5vw,3.95rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#071a21]"
            >
              Hi There,
              <br />
              I&apos;m {PROFILE.firstName}{' '}
              <span className="text-[#0f766e] inline-block">{PROFILE.lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[clamp(1.2rem,2.3vw,1.65rem)] font-semibold text-[#071a21] min-h-[2.2rem]"
            >
              I Am Into{' '}
              <span className="text-[#c2410c] font-bold">
                {displayed}
                <span className="typing-cursor inline-block w-[2px] h-[1.1em] bg-[#c2410c] ml-0.5 align-middle" aria-hidden="true" />
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <motion.button
                type="button"
                onClick={scrollToAbout}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0f766e] hover:bg-[#0b5e58] text-white text-[15px] font-semibold shadow-[0_12px_28px_rgba(15,118,110,0.3)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0f766e]"
              >
                <span>About Me</span>
                <ArrowDownCircle className="w-4 h-4" />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              {PROFILE.socials.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-10 h-10 rounded-full bg-[#071a21] text-[#e6eff1] hover:bg-[#0f766e] hover:text-white inline-flex items-center justify-center transition-colors shadow-[0_4px_12px_rgba(7,26,33,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0f766e]"
                >
                  <SocialGlyph id={social.id} className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseMove={handleAvatarMove}
              onMouseLeave={resetAvatarTilt}
              style={{ perspective: 900 }}
              className="relative"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                className="animate-float relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[370px] lg:h-[370px] rounded-full bg-[#fbbf24] shadow-[0_24px_55px_rgba(7,26,33,0.18)] overflow-hidden ring-4 ring-white/90"
              >
                <img
                  src={PROFILE.avatarUrl}
                  alt="Illustrated avatar of Somu Maity waving"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle kinetic marquee ribbon divider */}
      <div className="marquee-wrapper border-y border-teal-900/10 bg-[#071a21] py-3.5 overflow-hidden select-none" aria-hidden="true">
        <div className="marquee-track flex items-center gap-8 text-[13px] font-medium tracking-wide text-[#d4e7ea]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#fbbf24] font-bold">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
