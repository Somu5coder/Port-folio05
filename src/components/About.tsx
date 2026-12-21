import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PRINCIPLES, PROFILE } from '../data/portfolioData';

export function About() {
  const principlesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: principlesRef,
    offset: ['start 80%', 'end 55%'],
  });

  const flowLineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-24 sm:py-32 border-b border-black/10 bg-white overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <header className="mb-14 sm:mb-18 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-4"
          >
            <span className="text-[#1d4ed8] font-semibold tabular-nums">01</span>
            <span>About</span>
          </motion.p>

          <h2
            id="about-title"
            className="font-display font-light text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#0f172a]"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              Learning by{' '}
            </motion.span>
            <motion.em
              initial={{ opacity: 0, x: -14, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-display-italic hero-gradient-text inline-block pr-1"
            >
              building.
            </motion.em>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="mt-6 h-[2.5px] w-28 origin-left rounded-full bg-gradient-to-r from-[#1d4ed8] via-[#0d9488] to-[#f59e0b]"
          />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 lg:gap-16 pb-16 border-b border-black/12">
          <div className="space-y-6 max-w-[60ch]">
            <motion.p
              initial={{ opacity: 0, x: -20, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-light text-2xl sm:text-[1.75rem] leading-[1.35] text-black"
            >
              {PROFILE.aboutLead}
            </motion.p>

            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -16, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.58,
                  delay: 0.14 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[15px] sm:text-base leading-[1.72] text-[#3a3a3a]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div ref={principlesRef} className="relative pl-7">
            {/* Guide rail + scroll-linked flowing gradient line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[5px] w-[1.5px] bg-slate-200"
            />
            <motion.div
              style={{ scaleY: flowLineScale }}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[5px] w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#1d4ed8] via-[#0d9488] to-[#d97706]"
            />

            <ol className="divide-y divide-slate-200/80 border-y border-slate-200/80">
              {PRINCIPLES.map((item, idx) => {
                const nodeColors = ['bg-[#1d4ed8]', 'bg-[#0d9488]', 'bg-[#d97706]'];
                const numeralColors = ['text-[#1d4ed8]', 'text-[#0f766e]', 'text-[#b45309]'];
                const dotColor = nodeColors[idx % nodeColors.length];
                const numColor = numeralColors[idx % numeralColors.length];

                return (
                  <motion.li
                    key={item.numeral}
                    initial={{ opacity: 0, x: 24, y: 8 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    whileHover={{ x: 6 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative py-6 grid grid-cols-[2.25rem_1fr] gap-4 items-baseline"
                  >
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                        delay: idx * 0.12 + 0.08,
                      }}
                      aria-hidden="true"
                      className={`absolute -left-[26px] top-[31px] w-2.5 h-2.5 rounded-full ${dotColor} ring-4 ring-white`}
                    />

                    <span className={`font-mono text-xs font-semibold ${numColor}`}>
                      {item.numeral}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display font-normal text-xl text-[#0f172a]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-[1.65] text-[#475569]">
                        {item.body}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        <dl className="pt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {PROFILE.facts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-4 border-t border-slate-200 space-y-1.5"
            >
              <dt className="font-mono text-[11px] text-[#64748b]">
                {fact.label}
              </dt>
              <dd
                className={
                  fact.large
                    ? 'font-display font-light text-3xl sm:text-4xl tracking-tight text-[#1d4ed8] tabular-nums'
                    : 'text-sm sm:text-[15px] text-[#0f172a] leading-snug'
                }
              >
                {fact.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
