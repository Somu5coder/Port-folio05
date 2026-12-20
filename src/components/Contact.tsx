import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Headset,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmittedName(form.name.trim());
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="bg-[#e6eff1] py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <Headset className="w-8 h-8 text-[#071a21]" strokeWidth={2.3} />
          <h2 className="text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold tracking-tight text-[#071a21]">
            Get In <span className="text-[#0f766e]">Touch</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl p-6 sm:p-10 shadow-[0_14px_40px_rgba(7,26,33,0.08)] border border-teal-900/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex justify-center">
              <motion.img
                src={PROFILE.contactIllustrationUrl}
                alt="Illustration representing direct communication and mentorship"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[380px] h-auto object-contain select-none"
              />
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                {submittedName ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl bg-[#e6f5f3] border border-teal-200 p-7 text-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#0f766e] mx-auto mb-3" />
                    <h3 className="text-[20px] font-bold text-[#071a21]">
                      Message Ready, {submittedName}!
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#284049] leading-relaxed">
                      Thanks for reaching out. You can also connect directly at{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-semibold text-[#0f766e] hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="mt-5 px-5 py-2.5 rounded-lg bg-[#0f766e] hover:bg-[#0b5e58] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="relative">
                      <User className="w-4 h-4 text-[#456068] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Name"
                        aria-label="Your name"
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#f4f7f8] border border-teal-900/20 text-[15px] text-[#071a21] placeholder:text-[#577179] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:border-[#0f766e] transition-shadow"
                      />
                    </div>

                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#456068] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Email"
                        aria-label="Your email address"
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#f4f7f8] border border-teal-900/20 text-[15px] text-[#071a21] placeholder:text-[#577179] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:border-[#0f766e] transition-shadow"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#456068] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Phone"
                        aria-label="Your phone number"
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#f4f7f8] border border-teal-900/20 text-[15px] text-[#071a21] placeholder:text-[#577179] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:border-[#0f766e] transition-shadow"
                      />
                    </div>

                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-[#456068] absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Message"
                        aria-label="Your message"
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#f4f7f8] border border-teal-900/20 text-[15px] text-[#071a21] placeholder:text-[#577179] resize-y min-h-[120px] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:border-[#0f766e] transition-shadow"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[13.5px] font-medium text-red-700">
                        {error}
                      </p>
                    )}

                    <div className="flex justify-end pt-1">
                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#0f766e] hover:bg-[#0b5e58] text-white text-[15px] font-semibold shadow-[0_10px_24px_rgba(15,118,110,0.28)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0f766e]"
                      >
                        <span>Submit</span>
                        <Send className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
