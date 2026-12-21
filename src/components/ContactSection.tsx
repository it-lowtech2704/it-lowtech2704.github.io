import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Mail, MapPin, Phone, Send, Shield } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface ContactSectionProps {
  lang: Lang;
  preselectedCategory: string;
}

export function ContactSection({ lang, preselectedCategory }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(preselectedCategory || 'Business Web Applications');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [description, setDescription] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCategory) {
      setCategory(preselectedCategory);
    }
  }, [preselectedCategory]);

  const buildSummaryBody = () => {
    return [
      `Name: ${name || '(not provided)'}`,
      `Email: ${email || '(not provided)'}`,
      `Project Category: ${category}`,
      `Estimated Budget: ${budget || 'Optional / Not specified'}`,
      `Desired Timeline: ${timeline || 'Optional / Not specified'}`,
      '',
      'Project Description:',
      description || '(not provided)',
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) return;

    setStatus('submitting');
    try {
      const res = await fetch('https://formsubmit.co/ajax/chaukiet2704@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Portfolio Inquiry] ${category} — ${name.trim()}`,
          _template: 'table',
          name: name.trim(),
          email: email.trim(),
          project_category: category,
          estimated_budget: budget.trim() || 'Not specified',
          desired_timeline: timeline.trim() || 'Not specified',
          project_description: description.trim(),
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:chaukiet2704@gmail.com?subject=${encodeURIComponent(
    `[Project Inquiry] ${category}${name ? ` — ${name}` : ''}`
  )}&body=${encodeURIComponent(buildSummaryBody())}`;

  return (
    <section id="contact" className="border-b border-white/10 bg-[#0A0B0A] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C7FF3E]">
            {pickText(uiText.contact.eyebrow, lang)}
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {pickText(uiText.contact.title, lang)}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {pickText(uiText.contact.subtitle, lang)}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#0E0F0E] p-6 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                  {pickText(uiText.contact.form.name, lang)}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={pickText(uiText.contact.form.namePh, lang)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-[#C7FF3E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                  {pickText(uiText.contact.form.email, lang)}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={pickText(uiText.contact.form.emailPh, lang)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-[#C7FF3E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                {pickText(uiText.contact.form.category, lang)}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white transition focus:border-[#C7FF3E] focus:outline-none"
              >
                {uiText.contact.form.categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {pickText(cat.label, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                  {pickText(uiText.contact.form.budget, lang)}
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder={pickText(uiText.contact.form.budgetPh, lang)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-[#C7FF3E] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                  {pickText(uiText.contact.form.timeline, lang)}
                </label>
                <input
                  type="text"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder={pickText(uiText.contact.form.timelinePh, lang)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-[#C7FF3E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-semibold text-zinc-200">
                {pickText(uiText.contact.form.description, lang)}
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={pickText(uiText.contact.form.descriptionPh, lang)}
                className="w-full rounded-xl border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition focus:border-[#C7FF3E] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#C7FF3E] px-6 py-2.5 text-sm font-bold text-black shadow-[0_0_25px_rgba(199,255,62,0.22)] transition hover:bg-[#d8ff72] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === 'submitting'
                    ? pickText(uiText.contact.form.sending, lang)
                    : pickText(uiText.contact.form.submit, lang)}
                </span>
              </motion.button>

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-200 transition hover:border-[#C7FF3E]/60 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#C7FF3E]" />
                <span>{pickText(uiText.contact.form.mailtoBtn, lang)}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black px-3.5 py-2.5 font-mono text-xs font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#C7FF3E]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copied
                    ? pickText(uiText.contact.form.copiedBtn, lang)
                    : pickText(uiText.contact.form.copyBtn, lang)}
                </span>
              </button>
            </div>

            {status === 'success' && (
              <div className="rounded-xl border border-[#C7FF3E]/35 bg-[#C7FF3E]/10 p-3.5 text-xs leading-relaxed text-[#e6ffaa]">
                {pickText(uiText.contact.form.successMsg, lang)}
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
                {pickText(uiText.contact.form.errorMsg, lang)}
              </div>
            )}

            <div className="flex items-start gap-2 pt-1 text-[11px] text-zinc-500">
              <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{pickText(uiText.contact.form.privacyNote, lang)}</span>
            </div>
          </form>

          {/* Direct Contact Card */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0D0E0D] p-6 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {lang === 'en' ? 'Direct Channels' : 'Kênh liên hệ trực tiếp'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {lang === 'en'
                  ? 'Prefer direct messaging or reviewing my code before reaching out? Feel free to use any verified channel below.'
                  : 'Bạn có thể liên hệ trực tiếp qua email, điện thoại hoặc kiểm tra các repository công khai trên GitHub.'}
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href="mailto:chaukiet2704@gmail.com"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/70 p-3.5 transition hover:border-[#C7FF3E]/50"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C7FF3E]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">Email</div>
                    <div className="font-mono text-sm text-zinc-100">chaukiet2704@gmail.com</div>
                  </div>
                </a>

                <a
                  href="tel:+84836769459"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/70 p-3.5 transition hover:border-[#C7FF3E]/50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C7FF3E]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      {lang === 'en' ? 'Phone / Zalo' : 'Điện thoại / Zalo'}
                    </div>
                    <div className="font-mono text-sm text-zinc-100">+84 836 769 459</div>
                  </div>
                </a>

                <a
                  href="https://github.com/it-lowtech2704"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/70 p-3.5 transition hover:border-[#C7FF3E]/50"
                >
                  <Github className="h-4 w-4 shrink-0 text-[#C7FF3E]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">GitHub</div>
                    <div className="font-mono text-sm text-zinc-100">github.com/it-lowtech2704</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/70 p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      {lang === 'en' ? 'Location' : 'Khu vực'}
                    </div>
                    <div className="text-sm text-zinc-100">Ho Chi Minh City, Vietnam</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/80 p-4 font-mono text-xs leading-relaxed text-zinc-400">
              {lang === 'en'
                ? 'Open to freelance website/web-app builds and Full-stack / Java Backend Intern or Fresher roles.'
                : 'Sẵn sàng nhận dự án thiết kế website / web app theo yêu cầu và các cơ hội Full-stack / Java Backend Intern hoặc Fresher.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
