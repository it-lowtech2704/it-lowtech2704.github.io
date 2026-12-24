import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Mail, MapPin, Phone } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface ContactSectionProps {
  lang: Lang;
  preselectedCategory?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ContactSection({ lang, preselectedCategory }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>(uiText.contact.form.categories[0].value);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCategory) {
      setCategory(preselectedCategory);
    }
  }, [preselectedCategory]);

  const buildBriefText = () =>
    [
      `Name: ${name || '(not specified)'}`,
      `Email: ${email || '(not specified)'}`,
      `Project Category: ${category}`,
      `Estimated Budget: ${budget || 'Not specified'}`,
      `Desired Timeline: ${timeline || 'Flexible'}`,
      '',
      'Project Description:',
      description || '(none)',
    ].join('\n');

  const mailtoHref = `mailto:chaukiet2704@gmail.com?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${category} — ${name || 'New Client'}`,
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) return;
    setStatus('sending');

    try {
      const res = await fetch('https://formsubmit.co/ajax/chaukiet2704@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          category,
          budget: budget || 'Not specified',
          timeline: timeline || 'Flexible',
          message: description,
          _subject: `Portfolio Inquiry: ${category} (${name})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);
      const isDelivered =
        res.ok && (data?.success === true || data?.success === 'true');

      if (isDelivered) {
        setStatus('success');
        setName('');
        setEmail('');
        setBudget('');
        setTimeline('');
        setDescription('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="bg-[#090A0B] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
              {pickText(uiText.contact.title, lang)}
            </h2>

            <p className="text-base leading-relaxed text-[#9C9EA4]">
              {pickText(uiText.contact.subtitle, lang)}
            </p>

            <div className="pt-4 border-t border-[#F4F2ED]/10 space-y-4">
              <a
                href="mailto:chaukiet2704@gmail.com"
                className="flex items-center gap-3 text-sm text-[#F4F2ED] hover:text-[#D49653] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#9C9EA4]" />
                <span>chaukiet2704@gmail.com</span>
              </a>

              <a
                href="tel:+84836769459"
                className="flex items-center gap-3 text-sm text-[#F4F2ED] hover:text-[#D49653] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#9C9EA4]" />
                <span>+84 836 769 459</span>
              </a>

              <a
                href="https://github.com/it-lowtech2704"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F4F2ED] hover:text-[#D49653] transition-colors"
              >
                <Github className="h-4 w-4 text-[#9C9EA4]" />
                <span>github.com/it-lowtech2704</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#9C9EA4]">
                <MapPin className="h-4 w-4" />
                <span>Ho Chi Minh City, Vietnam</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[#F4F2ED]/12 bg-[#111316] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                    {pickText(uiText.contact.form.name, lang)}
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={pickText(uiText.contact.form.namePh, lang)}
                    className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#9C9EA4]/60 focus:border-[#D49653] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                    {pickText(uiText.contact.form.email, lang)}
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={pickText(uiText.contact.form.emailPh, lang)}
                    className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#9C9EA4]/60 focus:border-[#D49653] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-category" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                  {pickText(uiText.contact.form.category, lang)}
                </label>
                <select
                  id="inq-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D49653] focus:outline-none"
                >
                  {uiText.contact.form.categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {pickText(cat.label, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inq-budget" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                    {pickText(uiText.contact.form.budget, lang)}
                  </label>
                  <input
                    id="inq-budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={pickText(uiText.contact.form.budgetPh, lang)}
                    className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#9C9EA4]/60 focus:border-[#D49653] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-timeline" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                    {pickText(uiText.contact.form.timeline, lang)}
                  </label>
                  <input
                    id="inq-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder={pickText(uiText.contact.form.timelinePh, lang)}
                    className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#9C9EA4]/60 focus:border-[#D49653] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-desc" className="block text-xs font-semibold text-[#F4F2ED] mb-2">
                  {pickText(uiText.contact.form.description, lang)}
                </label>
                <textarea
                  id="inq-desc"
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={pickText(uiText.contact.form.descriptionPh, lang)}
                  className="w-full rounded-md border border-[#F4F2ED]/15 bg-[#090A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#9C9EA4]/60 focus:border-[#D49653] focus:outline-none"
                />
              </div>

              {/* Status feedback */}
              {status === 'success' && (
                <div className="rounded-md border border-emerald-500/35 bg-emerald-950/25 p-3.5 flex items-start gap-2.5 text-sm text-emerald-100">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pickText(uiText.contact.form.successMsg, lang)}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="rounded-md border border-red-400/35 bg-red-950/30 p-3.5 text-sm text-red-200">
                  {pickText(uiText.contact.form.errorMsg, lang)}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="m-nudge inline-flex items-center gap-2 rounded-md bg-[#F4F2ED] px-5 py-2.5 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {status === 'sending'
                      ? pickText(uiText.contact.form.sending, lang)
                      : pickText(uiText.contact.form.submit, lang)}
                  </span>
                  <ArrowRight className="m-arrow h-4 w-4" />
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F2ED]/15 px-4 py-2.5 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#F4F2ED]/35"
                >
                  <Mail className="h-3.5 w-3.5 text-[#9C9EA4]" />
                  <span>{pickText(uiText.contact.form.mailtoBtn, lang)}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F2ED]/15 px-4 py-2.5 text-xs font-medium text-[#9C9EA4] transition-colors hover:border-[#F4F2ED]/35 hover:text-[#F4F2ED] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#D49653]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {copied
                      ? pickText(uiText.contact.form.copiedBtn, lang)
                      : pickText(uiText.contact.form.copyBtn, lang)}
                  </span>
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[#9C9EA4]">
                {pickText(uiText.contact.form.privacyNote, lang)}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
