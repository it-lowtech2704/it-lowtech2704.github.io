import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Mail, Layers, Cpu, Database, Cloud } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroProps {
  lang: Lang;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
}

type StackLayerId = 'frontend' | 'backend' | 'cloud';

const stackLayers: {
  id: StackLayerId;
  label: string;
  icon: typeof Cpu;
  items: string[];
  note: { en: string; vi: string };
}[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    icon: Cpu,
    items: ['React 19', 'TypeScript', 'Next.js 16', 'Tailwind CSS v4', 'Three.js', 'Flutter'],
    note: {
      en: 'Responsive websites, interactive dashboards & mobile clients.',
      vi: 'Website tối ưu trải nghiệm, dashboard tương tác & ứng dụng di động.',
    },
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    icon: Database,
    items: ['Java 17/21', 'Spring Boot', 'Spring Security (JWT)', 'JPA / Hibernate', 'MySQL / SQL Server', 'WebSocket / STOMP'],
    note: {
      en: 'Multi-role authorization, concurrency locks, payments & real-time APIs.',
      vi: 'Phân quyền đa tầng, khóa đồng thời, cổng thanh toán & API real-time.',
    },
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: Cloud,
    items: ['AWS Serverless', 'Docker & Caddy', 'GitHub Actions', 'Railway', 'Vercel', 'Cloudflare DNS/SSL'],
    note: {
      en: 'Containerized deployments, CI/CD pipelines & zero-downtime edge routing.',
      vi: 'Đóng gói Docker, CI/CD tự động & cấu hình hạ tầng Vercel / Railway / Cloudflare.',
    },
  },
];

export function Hero({ lang, onPrimaryCta, onSecondaryCta }: HeroProps) {
  const [activeLayer, setActiveLayer] = useState<StackLayerId>('frontend');
  const currentLayer = stackLayers.find((l) => l.id === activeLayer) ?? stackLayers[0];

  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      {/* Ambient glowing orbs */}
      <div className="animate-float-slow pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-sky-500/15 blur-[110px]" />
      <div className="animate-float-slow pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/35 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{pickText(uiText.hero.badge, lang)}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              {lang === 'en' ? (
                <>
                  I build{' '}
                  <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                    websites and web applications
                  </span>{' '}
                  that solve real business problems.
                </>
              ) : (
                <>
                  Tôi xây dựng{' '}
                  <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                    website và ứng dụng web
                  </span>{' '}
                  giải quyết các bài toán vận hành thực tế.
                </>
              )}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {pickText(uiText.hero.subheadline, lang)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onPrimaryCta}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.35)] transition hover:from-sky-300 hover:to-cyan-300"
              >
                <span>{pickText(uiText.hero.primaryCta, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onSecondaryCta}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-sky-500/60 hover:text-sky-300"
              >
                <Layers className="h-4 w-4 text-sky-400" />
                <span>{pickText(uiText.hero.secondaryCta, lang)}</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/it-lowtech2704"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </motion.a>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
              <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>{pickText(uiText.hero.contactLine, lang)}</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D WebGL Scene + Floating Architecture Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-[#0D1526]/90 to-[#080C14]/95 p-4 shadow-[0_20px_70px_rgba(8,12,20,0.9)] backdrop-blur-xl">
              {/* Interactive Three.js 3D WebGL Canvas */}
              <div className="relative h-[260px] w-full sm:h-[300px]">
                <Hero3DCanvas />
                <div className="pointer-events-none absolute left-2 top-2 rounded-lg border border-slate-700/70 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] text-sky-300 backdrop-blur">
                  Three.js Interactive 3D · Move Cursor
                </div>
              </div>

              {/* Interactive Stack Switcher */}
              <div className="mt-2 rounded-2xl border border-slate-800 bg-[#0A0F1B]/95 p-3.5">
                <div className="flex gap-1.5 rounded-xl bg-slate-950/80 p-1">
                  {stackLayers.map((layer) => {
                    const isActive = layer.id === activeLayer;
                    const Icon = layer.icon;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayer(layer.id)}
                        className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                          isActive ? 'text-slate-950' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-stack-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10 hidden sm:inline">{layer.label}</span>
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  key={currentLayer.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3"
                >
                  <p className="text-xs text-slate-300">
                    {pickText(currentLayer.note, lang)}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {currentLayer.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 capability pillars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-10 grid gap-4 sm:grid-cols-3"
        >
          {uiText.hero.highlights.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800/90 bg-[#0D1320]/85 p-4 backdrop-blur transition hover:border-sky-500/35"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {pickText(item.label, lang)}
              </div>
              <div className="mt-1.5 font-mono text-sm font-semibold text-sky-300">
                {pickText(item.value, lang)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
