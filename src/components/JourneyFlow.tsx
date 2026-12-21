import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

interface FlowStep {
  id: string;
  index: string;
  kind: 'Experience' | 'Education';
  period: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  accentText: string;
  nodeBorder: string;
  nodeBg: string;
  nodeDot: string;
  armBg: string;
  cardHover: string;
  cardTint: string;
}

const FLOW_STEPS: FlowStep[] = [
  {
    id: 'jogamaya',
    index: '01',
    kind: 'Education',
    period: 'Completed · CISCE (ICSE & ISC)',
    title: 'Higher Secondary & Secondary Education',
    organization: 'Jogamaya Memorial Institute',
    location: 'Singur, West Bengal',
    summary:
      'Completed schooling with strong foundations in mathematics, computing, and structured analytical thinking.',
    highlights: [
      'Completed both ICSE and ISC examinations under the CISCE board.',
      'Built early discipline in programming logic, mathematics, and science fundamentals.',
    ],
    accentText: 'text-[#15803d]',
    nodeBorder: 'border-[#15803d]',
    nodeBg: 'bg-[#15803d]',
    nodeDot: 'bg-[#15803d]',
    armBg: 'bg-[#15803d]/45',
    cardHover: 'hover:border-[#15803d]/50',
    cardTint: 'bg-[#f4f9f5]/70 border-[#cde3d1]',
  },
  {
    id: 'marwadi',
    index: '02',
    kind: 'Education',
    period: '2024 – 2027 · Pursuing',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Marwadi University',
    location: 'India',
    summary:
      'Focused on computer science fundamentals, databases, web technologies, and shipping practical software projects.',
    highlights: [
      'Studying Python, SQL, Databases, Data Analytics, Web Technologies, and System Design.',
      'Building real-world projects including CodeFace, Frame6, RecipeRadar, and Supplio.',
      'Practicing algorithmic problem solving and clean, maintainable software architecture.',
    ],
    accentText: 'text-[#1d4ed8]',
    nodeBorder: 'border-[#1d4ed8]',
    nodeBg: 'bg-[#1d4ed8]',
    nodeDot: 'bg-[#1d4ed8]',
    armBg: 'bg-[#1d4ed8]/45',
    cardHover: 'hover:border-[#1d4ed8]/50',
    cardTint: 'bg-[#f3f6fc]/80 border-[#cdd8ea]',
  },
  {
    id: 'skillme',
    index: '03',
    kind: 'Experience',
    period: '1 Month Internship',
    title: 'Flutter Developer Intern',
    organization: 'SkillMe',
    location: 'Remote',
    summary:
      'Designed and built RecipeRadar from scratch during a 1-month Flutter Developer internship.',
    highlights: [
      'Developed RecipeRadar, a cross-platform Flutter & Dart recipe discovery and meal-planning app.',
      'Integrated live TheMealDB API fetching with automatic offline fallback, calorie calculator, and weekly planner.',
      'Crafted an animated 3D Book of Recipes intro, dark mode theme, activity history, and 6-digit OTP sign-in.',
    ],
    accentText: 'text-[#0f766e]',
    nodeBorder: 'border-[#0d9488]',
    nodeBg: 'bg-[#0d9488]',
    nodeDot: 'bg-[#0d9488]',
    armBg: 'bg-[#0d9488]/45',
    cardHover: 'hover:border-[#0d9488]/50',
    cardTint: 'bg-[#f1f9f8]/80 border-[#c2e0dc]',
  },
];

export function JourneyFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>('jogamaya');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="py-24 sm:py-32 border-b border-black/10 bg-[#fafafa]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <header className="mb-16 sm:mb-20 max-w-3xl">
          <p className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-4">
            <span className="text-[#0f766e] font-semibold tabular-nums">01B</span>
            <span>Education & Experience</span>
          </p>
          <h2
            id="journey-title"
            className="font-display font-light text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#0f172a]"
          >
            The path, step by{' '}
            <em className="font-display-italic hero-gradient-text pr-1">flowing</em> step.
          </h2>
        </header>

        <div ref={containerRef} className="relative">
          {/* Background guide spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[18px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-slate-200"
          />

          {/* Scroll-linked animated emerald-cobalt-teal flow line */}
          <motion.div
            style={{ scaleY: lineScale }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[18px] md:left-1/2 md:-translate-x-1/2 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#15803d] via-[#1d4ed8] to-[#0d9488]"
          />

          <ol className="space-y-12 md:space-y-16">
            {FLOW_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const isOpen = openId === step.id;

              return (
                <li
                  key={step.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-start"
                >
                  {/* Animated center/left node on spine */}
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      type: 'spring',
                      stiffness: 280,
                      damping: 20,
                      delay: 0.05,
                    }}
                    aria-hidden="true"
                    className={`absolute top-6 left-[18px] md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-5 h-5 rounded-full border-2 ${step.nodeBorder} transition-colors duration-200 ${
                      isOpen ? step.nodeBg : 'bg-white'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isOpen ? 'bg-white' : step.nodeDot
                      }`}
                    />
                  </motion.span>

                  {/* Animated horizontal connector arm on desktop */}
                  <motion.span
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className={`hidden md:block absolute top-[33px] w-12 h-[1.5px] ${step.armBg} ${
                      isLeft
                        ? 'right-1/2 origin-right mr-2.5'
                        : 'left-1/2 origin-left ml-2.5'
                    }`}
                  />

                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isLeft ? -28 : 28,
                      y: 12,
                    }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.28 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-8'
                        : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <article
                      className={`rounded-2xl border p-6 sm:p-7 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.16)] ${step.cardTint} ${step.cardHover} transition-colors`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggle(step.id)}
                        className="w-full text-left cursor-pointer group"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-mono text-[11px] text-[#475569] flex flex-wrap items-center gap-2">
                            <span className={`${step.accentText} font-semibold tabular-nums`}>
                              {step.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={step.accentText}>{step.kind}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{step.period}</span>
                          </p>
                          <span className={`shrink-0 mt-0.5 ${step.accentText} transition-transform group-hover:scale-110`}>
                            {isOpen ? (
                              <Minus className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display font-normal text-2xl sm:text-[1.65rem] leading-snug text-[#0f172a]">
                          {step.title}
                        </h3>
                        <p className={`mt-1 font-mono text-xs ${step.accentText} font-medium`}>
                          {step.organization} · {step.location}
                        </p>
                        <p className="mt-3 text-sm leading-[1.65] text-[#475569]">
                          {step.summary}
                        </p>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 pt-4 border-t border-black/10 space-y-2 text-sm leading-[1.6] text-[#3a3a3a] list-disc pl-5">
                              {step.highlights.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
