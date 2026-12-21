import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

const PROJECT_ACCENTS: Record<
  string,
  { text: string; hoverText: string; hoverBorder: string; rule: string }
> = {
  codeface: {
    text: 'text-[#1d4ed8]',
    hoverText: 'hover:text-[#1d4ed8]',
    hoverBorder: 'hover:border-[#1d4ed8]',
    rule: 'border-[#cdd8ea]',
  },
  frame6: {
    text: 'text-[#b45309]',
    hoverText: 'hover:text-[#b45309]',
    hoverBorder: 'hover:border-[#b45309]',
    rule: 'border-[#e8d5b7]',
  },
  reciperadar: {
    text: 'text-[#0f766e]',
    hoverText: 'hover:text-[#0f766e]',
    hoverBorder: 'hover:border-[#0f766e]',
    rule: 'border-[#c2e0dc]',
  },
  supplio: {
    text: 'text-[#4338ca]',
    hoverText: 'hover:text-[#4338ca]',
    hoverBorder: 'hover:border-[#4338ca]',
    rule: 'border-[#d0d4ee]',
  },
};

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="py-24 sm:py-32 border-b border-black/10 bg-white"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <header className="mb-16 sm:mb-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-4">
              <span className="text-[#1d4ed8] font-semibold tabular-nums">03</span>
              <span>Selected work</span>
            </p>
            <h2
              id="projects-title"
              className="font-display font-light text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#0f172a]"
            >
              Projects I’m building{' '}
              <em className="font-display-italic hero-gradient-text pr-1">and shipping.</em>
            </h2>
          </div>

          <a
            href={PROFILE.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#334155] hover:text-[#1d4ed8] border-b border-slate-300 hover:border-[#1d4ed8] pb-1 transition-colors whitespace-nowrap shrink-0"
          >
            All repositories on GitHub <ArrowUpRight className="w-3.5 h-3.5 text-[#1d4ed8]" />
          </a>
        </header>

        <div className="space-y-24 sm:space-y-32">
          {PROJECTS.map((project, idx) => {
            const isFlipped = idx % 2 === 1;
            const isExpanded = expandedId === project.id;
            const accent = PROJECT_ACCENTS[project.id] ?? PROJECT_ACCENTS.codeface;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              >
                <div className={isFlipped ? 'lg:order-2' : 'lg:order-1'}>
                  <ProjectVisual id={project.id} />
                </div>

                <div
                  className={`flex flex-col items-start gap-5 ${
                    isFlipped ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-mono text-xs text-[#64748b] flex items-center gap-2.5">
                    <span className={`${accent.text} font-semibold tabular-nums`}>
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.kicker}</span>
                  </p>

                  <h3 className="font-display font-light text-4xl sm:text-5xl tracking-[-0.03em] text-[#0f172a]">
                    {project.title}
                  </h3>

                  <p className="text-[15px] sm:text-base leading-[1.68] text-[#334155] max-w-[52ch]">
                    {project.summary}
                  </p>

                  <dl className={`w-full grid grid-cols-3 gap-4 py-5 border-y ${accent.rule}`}>
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <dt className={`font-display font-normal text-sm sm:text-base ${accent.text}`}>
                          {metric.label}
                        </dt>
                        <dd className="text-xs text-[#64748b] leading-snug">
                          {metric.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="font-mono text-xs text-[#475569] leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleProject(project.id)}
                      className={`inline-flex items-center gap-2 text-xs font-mono ${accent.text} font-medium hover:opacity-75 transition-opacity cursor-pointer`}
                    >
                      {isExpanded ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                      <span>Case study</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-xs font-mono text-[#334155] ${accent.hoverText} border-b border-transparent ${accent.hoverBorder} pb-0.5 transition-colors`}
                    >
                      View on GitHub <ArrowUpRight className={`w-3.5 h-3.5 ${accent.text}`} />
                    </a>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full overflow-hidden"
                      >
                        <div className={`pt-5 mt-1 border-t ${accent.rule} space-y-3`}>
                          <p className={`font-mono text-[11px] ${accent.text} font-semibold`}>
                            Project overview
                          </p>
                          <p className="text-sm leading-[1.68] text-[#334155]">
                            {project.overview}
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                            {project.highlights.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
