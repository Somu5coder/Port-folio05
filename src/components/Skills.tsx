import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CORE_FOCUS, SKILL_GROUPS } from '../data/portfolioData';

interface CardTheme {
  bg: string;
  border: string;
  hoverBorder: string;
  accent: string;
  activeText: string;
  divider: string;
  glow: string;
}

const CARD_THEMES: Record<string, CardTheme> = {
  '01': {
    bg: 'bg-[#f2f5fa]',
    border: 'border-[#cdd8ea]',
    hoverBorder: 'hover:border-[#1d4ed8]/45',
    accent: 'text-[#1d4ed8]',
    activeText: 'hover:text-[#1d4ed8] focus-visible:text-[#1d4ed8]',
    divider: 'border-[#cdd8ea]',
    glow: 'from-[#1d4ed8]/10',
  },
  '02': {
    bg: 'bg-[#f0f8f7]',
    border: 'border-[#c2e0dc]',
    hoverBorder: 'hover:border-[#0f766e]/45',
    accent: 'text-[#0f766e]',
    activeText: 'hover:text-[#0f766e] focus-visible:text-[#0f766e]',
    divider: 'border-[#c2e0dc]',
    glow: 'from-[#0f766e]/10',
  },
  '03': {
    bg: 'bg-[#fbf6ee]',
    border: 'border-[#e8d5b7]',
    hoverBorder: 'hover:border-[#b45309]/45',
    accent: 'text-[#b45309]',
    activeText: 'hover:text-[#b45309] focus-visible:text-[#b45309]',
    divider: 'border-[#e8d5b7]',
    glow: 'from-[#b45309]/10',
  },
  '04': {
    bg: 'bg-[#f3f4fb]',
    border: 'border-[#d0d4ee]',
    hoverBorder: 'hover:border-[#4338ca]/45',
    accent: 'text-[#4338ca]',
    activeText: 'hover:text-[#4338ca] focus-visible:text-[#4338ca]',
    divider: 'border-[#d0d4ee]',
    glow: 'from-[#4338ca]/10',
  },
  '05': {
    bg: 'bg-[#f2f7f2]',
    border: 'border-[#c8dec8]',
    hoverBorder: 'hover:border-[#15803d]/45',
    accent: 'text-[#15803d]',
    activeText: 'hover:text-[#15803d] focus-visible:text-[#15803d]',
    divider: 'border-[#c8dec8]',
    glow: 'from-[#15803d]/10',
  },
  '06': {
    bg: 'bg-[#f7f5f2]',
    border: 'border-[#ddd7cf]',
    hoverBorder: 'hover:border-[#44403c]/45',
    accent: 'text-[#44403c]',
    activeText: 'hover:text-[#44403c] focus-visible:text-[#44403c]',
    divider: 'border-[#ddd7cf]',
    glow: 'from-[#44403c]/10',
  },
};

export function Skills() {
  const [activeState, setActiveState] = useState<
    Record<string, { name: string; note: string }>
  >({});

  const selectSkill = (groupIndex: string, name: string, note: string) => {
    setActiveState((prev) => ({ ...prev, [groupIndex]: { name, note } }));
  };

  const clearSkill = (groupIndex: string) => {
    setActiveState((prev) => {
      const next = { ...prev };
      delete next[groupIndex];
      return next;
    });
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="py-24 sm:py-32 border-b border-black/10 bg-white overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <header className="mb-14 sm:mb-18 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-4"
          >
            <span className="text-[#4338ca] font-semibold tabular-nums">04</span>
            <span>Toolkit</span>
          </motion.p>

          <motion.h2
            id="skills-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-light text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#0f172a]"
          >
            Tools I reach for,{' '}
            <em className="font-display-italic hero-gradient-text pr-1">and why.</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-sm sm:text-base text-[#4a4a4a]"
          >
            Hover or focus a skill to see where I’ve used it.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const theme = CARD_THEMES[group.index] ?? CARD_THEMES['01'];
            const active = activeState[group.index];
            const currentNote = active?.note ?? group.note;
            const noteKey = active?.name ?? 'default';

            return (
              <motion.section
                key={group.index}
                initial={{ opacity: 0, y: 26, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 22,
                  delay: idx * 0.06,
                }}
                onMouseLeave={() => clearSkill(group.index)}
                className={`group relative overflow-hidden rounded-2xl border ${theme.bg} ${theme.border} ${theme.hoverBorder} p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.14)] ${
                  group.wide
                    ? 'lg:col-span-2'
                    : group.index === '06'
                      ? 'md:col-span-2 lg:col-span-3'
                      : ''
                }`}
              >
                {/* Soft top-right radial tint glow on hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${theme.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="relative space-y-5">
                  <h3 className="font-display font-normal text-xl text-black flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${theme.accent}`}
                    >
                      {group.index}
                    </span>
                    <span>{group.title}</span>
                  </h3>

                  <ul
                    className={`flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t ${theme.divider} pt-5`}
                  >
                    {group.items.map((item, itemIdx) => {
                      const isSelected = active?.name === item.name;
                      return (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.05 + itemIdx * 0.04,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <motion.button
                            type="button"
                            whileHover={{ y: -2, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onMouseEnter={() =>
                              selectSkill(group.index, item.name, item.note)
                            }
                            onFocus={() =>
                              selectSkill(group.index, item.name, item.note)
                            }
                            onClick={() =>
                              selectSkill(group.index, item.name, item.note)
                            }
                            className={`text-left transition-colors duration-150 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black cursor-pointer ${
                              isSelected ? theme.accent : 'text-[#171717]'
                            } ${theme.activeText} ${
                              item.featured
                                ? 'font-display font-light text-3xl sm:text-4xl tracking-tight'
                                : group.wide
                                  ? 'font-display font-light text-2xl sm:text-[1.7rem]'
                                  : 'text-base sm:text-lg font-medium'
                            }`}
                          >
                            {item.name}
                          </motion.button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>

                <div className="relative min-h-[1.5rem] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={noteKey}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      aria-live="polite"
                      className={`text-xs leading-relaxed ${
                        active ? theme.accent : 'text-[#525252]'
                      }`}
                    >
                      {currentNote}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.section>
            );
          })}

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-3 relative overflow-hidden rounded-2xl border border-[#1d4ed8]/30 bg-gradient-to-r from-[#0f172a] via-[#133863] to-[#0f5c5c] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_24px_54px_-28px_rgba(29,78,216,0.45)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#38bdf8]/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-20 w-64 h-64 rounded-full bg-[#2dd4bf]/15 blur-2xl"
            />

            <h3 className="relative font-display font-normal text-xl text-white flex items-baseline gap-3 shrink-0">
              <span className="font-mono text-xs text-[#5eead4] font-semibold tabular-nums">
                07
              </span>
              <span>Areas of interest</span>
            </h3>

            <p className="relative font-display font-light text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.35] text-white">
              {CORE_FOCUS.map((focus, idx) => {
                const slashColors = [
                  'text-[#38bdf8]',
                  'text-[#5eead4]',
                  'text-[#fbbf24]',
                ];
                return (
                  <motion.span
                    key={focus}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.24 + idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    <span>{focus}</span>
                    {idx < CORE_FOCUS.length - 1 && (
                      <span
                        className={`${slashColors[idx % slashColors.length]} mx-2.5 font-normal`}
                        aria-hidden="true"
                      >
                        /
                      </span>
                    )}
                  </motion.span>
                );
              })}
            </p>
          </motion.section>
        </div>
      </div>
    </section>
  );
}
