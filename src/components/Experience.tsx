import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="bg-[#f4f7f8] py-20 lg:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-14"
        >
          <Briefcase className="w-8 h-8 text-[#071a21]" strokeWidth={2.3} />
          <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[#071a21]">
            My <span className="text-[#0f766e]">Experience</span>
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative">
          {EXPERIENCES.length > 1 && (
            <>
              <div
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-teal-900/15 rounded-full"
                aria-hidden="true"
              />
              <div
                className="md:hidden absolute left-[21px] top-0 bottom-0 w-[4px] bg-teal-900/15 rounded-full"
                aria-hidden="true"
              />
              <motion.div
                style={{ scaleY: spineScale }}
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-[#0b3d42] origin-top rounded-full"
                aria-hidden="true"
              />
              <motion.div
                style={{ scaleY: spineScale }}
                className="md:hidden absolute left-[21px] top-0 bottom-0 w-[4px] bg-[#0b3d42] origin-top rounded-full"
                aria-hidden="true"
              />
            </>
          )}

          <div className="space-y-8 md:space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isSingle = EXPERIENCES.length === 1;
              const isLeft = exp.side === 'left';
              const isOpen = expandedId === exp.id;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isSingle
                      ? 'md:justify-center'
                      : isLeft
                        ? 'md:justify-start'
                        : 'md:justify-end'
                  }`}
                >
                  {!isSingle && (
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 22,
                        delay: Math.min(idx * 0.05, 0.2),
                      }}
                      className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border-[3px] border-[#fbbf24] shadow-md flex items-center justify-center text-[#071a21]"
                      aria-hidden="true"
                    >
                      <Briefcase className="w-4 h-4" strokeWidth={2.5} />
                    </motion.div>
                  )}

                  {/* Experience card */}
                  <motion.div
                    initial={{ opacity: 0, x: isSingle ? 0 : isLeft ? -32 : 32, y: isSingle ? 20 : 0 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.06, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      isSingle
                        ? 'w-full max-w-2xl mx-auto'
                        : `w-full pl-16 md:pl-0 md:w-[calc(50%-42px)] ${
                            isLeft ? 'md:mr-auto' : 'md:ml-auto'
                          }`
                    }
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(exp.id)}
                      aria-expanded={isOpen}
                      className="group relative w-full text-left bg-[#0d5c63] hover:bg-[#0a4a50] text-white rounded-xl px-6 py-5 shadow-[0_12px_28px_rgba(13,92,99,0.22)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0f766e]"
                    >
                      {!isSingle && (
                        <span
                          aria-hidden="true"
                          className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#0d5c63] group-hover:bg-[#0a4a50] rotate-45 transition-colors ${
                            isLeft ? '-right-1.5' : '-left-1.5'
                          }`}
                        />
                      )}

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[20px] sm:text-[22px] font-extrabold text-white tracking-tight leading-snug">
                            {exp.organization}
                          </h3>
                          <p className="mt-0.5 text-[15.5px] font-bold text-[#fbbf24]">
                            {exp.role}
                          </p>
                          <p className="mt-1 text-[13.5px] font-medium text-[#d4e7ea] tabular-nums">
                            {exp.period}
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            {exp.location}
                          </p>
                        </div>

                        <ChevronDown
                          className={`w-5 h-5 text-white/80 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3.5 mt-3.5 border-t border-white/15 text-[14px] text-white/90 leading-relaxed">
                              <p className="font-medium">{exp.summary}</p>
                              <ul className="mt-2.5 space-y-1.5">
                                {exp.highlights.map((bullet) => (
                                  <li key={bullet} className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#fbbf24] shrink-0" aria-hidden="true" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
