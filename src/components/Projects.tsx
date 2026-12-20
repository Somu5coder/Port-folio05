import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Laptop, X } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { SocialGlyph } from './TechIcons';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'web', label: 'Web Studio' },
  { id: 'mobile', label: 'Mobile App' },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section id="work" className="bg-[#071a21] py-20 lg:py-24 text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <Laptop className="w-8 h-8 text-white" strokeWidth={2.2} />
            <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-white">
              Projects <span className="text-[#fbbf24]">Made</span>
            </h2>
          </div>

          <p className="mt-3 text-[15px] text-[#c7dcdf]">
            Live repositories from{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#fbbf24] font-semibold hover:underline"
            >
              github.com/Somu5coder
            </a>
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-6 inline-flex flex-wrap justify-center items-center gap-1 p-1.5 rounded-xl bg-white/6 border border-white/10"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2 text-[13.5px] font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24] ${
                    active ? 'text-[#071a21]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#fbbf24] rounded-lg"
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
          className={`mt-12 grid gap-6 ${
            visibleProjects.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : visibleProjects.length === 4
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                layout
                type="button"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className="group text-left flex flex-col relative rounded-xl overflow-hidden bg-[#0c2932] border border-white/10 hover:border-[#fbbf24]/50 shadow-[0_14px_34px_rgba(0,0,0,0.35)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24] transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#092129]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071a21]/85 via-[#071a21]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#071a21] text-[13.5px] font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span>View Repository</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="flex-1 w-full bg-[#fbbf24] px-5 py-4 text-[#071a21] transition-colors group-hover:bg-[#fcd34d] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] font-extrabold tracking-tight leading-snug truncate">
                        {project.title}
                      </h3>
                      <span className="text-[12px] font-semibold text-[#071a21]/75 font-mono tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] font-semibold text-[#071a21]/80">
                      {project.categoryLabel}
                    </p>
                    <p className="mt-2 text-[13.5px] font-medium text-[#071a21]/90 leading-snug line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-12 flex justify-center"
        >
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0f766e] hover:bg-[#fbbf24] text-white hover:text-[#071a21] text-[14.5px] font-semibold transition-colors whitespace-nowrap shadow-[0_10px_24px_rgba(15,118,110,0.28)]"
          >
            <SocialGlyph id="github" className="w-4 h-4" />
            <span>View All Repositories on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Fullscreen Project Detail Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#071a21]/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white text-[#071a21] rounded-2xl overflow-hidden shadow-2xl my-auto"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#071a21]/85 hover:bg-[#071a21] text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/8.5] bg-[#0c2932] overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#456068]">
                  <span>{selected.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selected.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-[26px] sm:text-[30px] font-extrabold text-[#071a21] tracking-tight"
                >
                  {selected.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#284049]">
                  {selected.fullDescription}
                </p>

                <div className="mt-5">
                  <h4 className="text-[13px] font-semibold text-[#071a21] mb-2">
                    Key Highlights
                  </h4>
                  <ul className="space-y-1.5 text-[14.5px] text-[#284049]">
                    {selected.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f766e] shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-teal-900/12 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13.5px] font-medium text-[#456068]">
                    {selected.stack.join(' · ')}
                  </p>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f766e] hover:bg-[#0b5e58] text-white text-[14px] font-semibold transition-colors"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>Open on GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
