import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';
import { SkillIcon } from './TechIcons';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'data', label: 'Data & BI' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'tools', label: 'Tools' },
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');

  const filtered =
    activeFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="bg-gradient-to-b from-[#4509a8] via-[#38078b] to-[#2d0475] py-20 lg:py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <Code2 className="w-8 h-8 text-white" strokeWidth={2.4} />
            <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-white">
              Skills &amp; <span className="text-[#ffcc00]">Abilities</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="mt-7 inline-flex flex-wrap justify-center items-center gap-1 p-1.5 rounded-xl bg-[#210256]/80 border border-white/10"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 text-[13.5px] font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffcc00] ${
                    active ? 'text-[#0b0726]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#ffcc00] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="mt-10 rounded-2xl bg-[#1e034d]/65 p-5 sm:p-7 border border-white/10 shadow-[0_24px_60px_rgba(10,2,30,0.35)]"
        >
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((skill, idx) => (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.88, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.025, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group relative flex flex-col items-center justify-center text-center rounded-xl bg-[#07031c] px-3 py-6 min-h-[132px] border border-white/5 hover:border-[#ffcc00]/45 shadow-[0_8px_20px_rgba(0,0,0,0.28)] transition-colors"
                >
                  <div className="transition-transform duration-200 group-hover:scale-110">
                    <SkillIcon id={skill.id} />
                  </div>
                  <span className="mt-3 text-[14.5px] font-semibold text-white tracking-wide leading-tight">
                    {skill.name}
                  </span>
                  <span className="mt-1 text-[11.5px] text-white/60 leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {skill.focus}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
