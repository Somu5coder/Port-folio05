import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 8) {
      setError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setError(null);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative py-28 sm:py-36 overflow-hidden bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[900px] h-[520px] opacity-60"
        style={{
          background:
            'radial-gradient(closest-side, rgba(29, 78, 216, 0.08), rgba(13, 148, 136, 0.06) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-6">
          <span className="text-[#0f766e] font-semibold tabular-nums">05</span>
          <span>Contact</span>
        </p>

        <motion.h2
          id="contact-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-light text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.96] tracking-[-0.04em] text-[#0f172a] max-w-4xl"
        >
          Let’s build
          <br />
          something{' '}
          <em className="font-display-italic text-[#0f766e]">worth</em>
          <br />
          <em className="font-display-italic hero-gradient-text pr-2">shipping.</em>
        </motion.h2>

        <p className="mt-8 text-base sm:text-lg text-[#475569] max-w-[42ch] leading-[1.62]">
          Open to internships, full-stack collaborations, and meaningful software projects.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0f766e] text-white text-sm font-medium hover:shadow-[0_14px_28px_-12px_rgba(29,78,216,0.55)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#cbd5e1] bg-white text-[#0f172a] text-sm font-medium hover:border-[#1d4ed8] hover:text-[#1d4ed8] hover:bg-[#f2f5fa] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#0f766e]" />
                <span className="text-[#0f766e]">Copied email</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#1d4ed8]" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSent(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-mono text-[#334155] hover:text-[#0f766e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#0f766e]" />
            <span>{showForm ? 'Hide message form' : 'Write a message'}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-10 max-w-xl rounded-2xl border border-black/14 bg-white p-6 sm:p-7 space-y-5 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.16)]"
              >
                {sent ? (
                  <div className="space-y-2 py-4">
                    <p className="font-display text-2xl font-light text-black">
                      Message received locally.
                    </p>
                    <p className="text-sm text-[#4a4a4a]">
                      To reach me directly right away, email{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-black underline underline-offset-4 font-medium"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="space-y-1.5 text-xs font-mono text-[#3a3a3a]">
                        <span>Name</span>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#fafafa] border border-black/16 text-sm font-sans text-black placeholder:text-[#737373] focus:outline-none focus:border-black"
                        />
                      </label>
                      <label className="space-y-1.5 text-xs font-mono text-[#3a3a3a]">
                        <span>Email</span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#fafafa] border border-black/16 text-sm font-sans text-black placeholder:text-[#737373] focus:outline-none focus:border-black"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5 text-xs font-mono text-[#3a3a3a]">
                      <span>Message</span>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project or opportunity..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#fafafa] border border-black/16 text-sm font-sans text-black placeholder:text-[#737373] focus:outline-none focus:border-black resize-none"
                      />
                    </label>

                    {error && (
                      <p role="alert" className="text-xs text-[#b45309] font-medium">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0f766e] text-white text-sm font-medium hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      Send message
                    </button>
                  </>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <ul className="mt-16 divide-y divide-slate-200 border-y border-slate-200 max-w-3xl">
          {PROFILE.socials.map((item, idx) => {
            const arrowColors = [
              'text-[#1d4ed8]',
              'text-[#0f766e]',
              'text-[#b45309]',
              'text-[#4338ca]',
            ];
            const hoverColors = [
              'hover:text-[#1d4ed8]',
              'hover:text-[#0f766e]',
              'hover:text-[#b45309]',
              'hover:text-[#4338ca]',
            ];
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group py-5 flex items-center justify-between gap-4 text-[#0f172a] ${hoverColors[idx % hoverColors.length]} transition-colors`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-display font-light text-2xl sm:text-[1.7rem]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#64748b] truncate">
                      {item.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 ${arrowColors[idx % arrowColors.length]} shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
