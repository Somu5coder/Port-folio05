import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="bg-[#e6eff1] py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3">
            <GraduationCap className="w-8 h-8 text-[#071a21]" strokeWidth={2.3} />
            <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[#071a21]">
              My <span className="text-[#0f766e]">Education</span>
            </h2>
          </div>
          <p className="mt-2.5 text-[15px] font-medium text-[#2c4b54]">
            Education Is Not The Learning Of Facts, But The Training Of The Mind To Think.
          </p>
        </motion.div>

        <div className="space-y-6">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_28px_rgba(7,26,33,0.08)] hover:shadow-[0_14px_34px_rgba(7,26,33,0.13)] border border-teal-900/10 transition-shadow flex flex-col md:flex-row items-stretch"
            >
              <div className="md:w-[270px] lg:w-[300px] shrink-0 overflow-hidden bg-gradient-to-br from-[#071a21] to-[#0f5257] flex items-center justify-center min-h-[170px]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`${item.institution} campus`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-white p-6 text-center">
                    <BookOpen className="w-10 h-10 text-[#fbbf24] mb-2.5" strokeWidth={1.9} />
                    <span className="font-display text-[17px] font-bold tracking-tight">
                      Informatics Track
                    </span>
                    <span className="mt-1 text-[12.5px] text-white/75">
                      Mathematics &amp; Computing
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-center">
                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0b3d42] tracking-tight">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#284049]">
                  {item.institution}
                  <span className="mx-2 text-teal-900/25" aria-hidden="true">|</span>
                  <span className="font-semibold text-[#071a21]">{item.shortCode}</span>
                </p>
                <p className="mt-2.5 text-[14.5px] text-[#456068] leading-relaxed max-w-[60ch]">
                  {item.highlights}
                </p>
                <p className="mt-3.5 text-[15.5px] font-bold text-[#0f766e] tabular-nums">
                  {item.period}
                  <span className="mx-2 text-[#0f766e]/40" aria-hidden="true">|</span>
                  {item.status}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
