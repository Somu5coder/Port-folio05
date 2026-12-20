import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="bg-[#edf1fa] py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3">
            <GraduationCap className="w-8 h-8 text-[#0b1230]" strokeWidth={2.3} />
            <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[#0b1230]">
              My <span className="text-[#6b21a8]">Education</span>
            </h2>
          </div>
          <p className="mt-2.5 text-[15px] font-medium text-[#2c3658]">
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
              className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_28px_rgba(11,18,48,0.08)] hover:shadow-[0_14px_34px_rgba(11,18,48,0.12)] border border-slate-200/70 transition-shadow flex flex-col md:flex-row items-stretch"
            >
              <div className="md:w-[270px] lg:w-[300px] shrink-0 overflow-hidden bg-gradient-to-br from-[#0b1230] to-[#38078b] flex items-center justify-center min-h-[170px]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`${item.institution} campus`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-white p-6 text-center">
                    <BookOpen className="w-10 h-10 text-[#ffcc00] mb-2.5" strokeWidth={1.9} />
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
                <h3 className="text-[22px] sm:text-[24px] font-extrabold text-[#0c2364] tracking-tight">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-[15px] font-medium text-[#27304f]">
                  {item.institution}
                  <span className="mx-2 text-slate-300" aria-hidden="true">|</span>
                  <span className="font-semibold text-[#0b1230]">{item.shortCode}</span>
                </p>
                <p className="mt-2.5 text-[14.5px] text-[#4b5575] leading-relaxed max-w-[60ch]">
                  {item.highlights}
                </p>
                <p className="mt-3.5 text-[15.5px] font-bold text-[#15803d] tabular-nums">
                  {item.period}
                  <span className="mx-2 text-[#15803d]/50" aria-hidden="true">|</span>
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
