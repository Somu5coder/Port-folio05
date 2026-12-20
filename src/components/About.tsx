import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function About() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-14"
        >
          <User className="w-7 h-7 text-[#0b1230]" strokeWidth={2.4} />
          <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[#0b1230]">
            About <span className="text-[#6b21a8]">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              whileHover={{ y: -6, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] rounded-2xl overflow-hidden bg-slate-100 shadow-[0_18px_42px_rgba(11,18,48,0.16)] ring-1 ring-slate-200/80"
            >
              <img
                src={PROFILE.portraitUrl}
                alt="Black and white editorial photograph of a developer workspace with laptop, mechanical keyboard, notebook, and coffee"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h3 className="text-[28px] sm:text-[32px] font-extrabold text-[#0b1230] tracking-tight">
              I&apos;m {PROFILE.firstName}
            </h3>
            <p className="mt-1.5 text-[15px] font-semibold text-[#1e1b4b]">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 text-[15.5px] leading-[1.72] text-[#27304f] max-w-[68ch]">
              {PROFILE.bio}
            </p>

            <div className="mt-7 space-y-2.5 text-[15px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#2706c4]">Email :</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#0b1230] hover:text-[#2706c4] transition-colors font-medium"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[12px] font-medium text-[#4b5575] hover:text-[#2706c4] hover:bg-[#edf1fa] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#2706c4]">Place :</span>
                <span className="text-[#0b1230] font-medium">{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width summary strip below split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="text-left">
              <div className="font-display text-[28px] sm:text-[32px] font-extrabold text-[#0b1230] tabular-nums tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-[13.5px] text-[#4b5575] leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
