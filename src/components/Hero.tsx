import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Layers, Mail, Cpu, Database, Cloud } from 'lucide-react';
import type { Lang, ProjectCategoryKey } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroProps {
  lang: Lang;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
  onQuickCategory: (category: ProjectCategoryKey) => void;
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
    items: ['React 19', 'TypeScript', 'Next.js 16', 'Tailwind v4', 'Three.js', 'Flutter'],
    note: {
      en: 'Responsive brand sites, analytics dashboards & mobile clients.',
      vi: 'Website thương hiệu, dashboard quản trị & ứng dụng di động.',
    },
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    icon: Database,
    items: ['Java 17/21', 'Spring Boot', 'Spring Security', 'JPA / Hibernate', 'MySQL / SQL Server', 'WebSocket / STOMP'],
    note: {
      en: 'Role-scoped authorization, pessimistic locks, payments & real-time APIs.',
      vi: 'Phân quyền đa tầng, khóa đồng thời, thanh toán & API thời gian thực.',
    },
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: Cloud,
    items: ['AWS Serverless', 'Docker & Caddy', 'GitHub Actions', 'Railway', 'Vercel', 'Cloudflare DNS/SSL'],
    note: {
      en: 'Containerized pipelines, edge proxies & production cloud deploys.',
      vi: 'Đóng gói Docker, CI/CD tự động & hạ tầng Vercel / Railway / Cloudflare.',
    },
  },
];

const marqueeItems = [
  'FULL-STACK ENGINEERING',
  'BUSINESS WEB APPLICATIONS',
  'WEBSITE DEVELOPMENT',
  'CUSTOM SOFTWARE SOLUTIONS',
  'REACT · TYPESCRIPT · NEXT.JS',
  'JAVA SPRING BOOT · SQL',
  'AWS SERVERLESS · DOCKER',
  'VERCEL · RAILWAY · CLOUDFLARE',
];

export function Hero({ lang, onPrimaryCta, onSecondaryCta, onQuickCategory }: HeroProps) {
  const [activeLayer, setActiveLayer] = useState<StackLayerId>('frontend');
  const currentLayer = stackLayers.find((l) => l.id === activeLayer) ?? stackLayers[0];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-grid-pattern">
      {/* Subtle atmospheric glow */}
      <div className="animate-float-slow pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#C7FF3E]/8 blur-[120px]" />
      <div className="animate-float-slow pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16">
        {/* Top Editorial Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-widest text-zinc-400"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C7FF3E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C7FF3E]" />
            </span>
            <span className="text-[#C7FF3E]">
              {lang === 'en' ? 'AVAILABLE FOR PROJECTS & ROLES // 2026' : 'SẴN SÀNG NHẬN DỰ ÁN & HỢP TÁC // 2026'}
            </span>
          </div>
          <div className="text-zinc-500">
            CGK.FOLIO // {pickText(uiText.hero.badge, lang)}
          </div>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Interactive floating discipline pills (Four Stripes inspired) */}
            <div className="mb-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onQuickCategory('business-apps')}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/90 px-3 py-1 font-mono text-[11px] text-zinc-200 transition hover:border-[#C7FF3E] hover:text-[#C7FF3E]"
              >
                <span>→ {lang === 'en' ? 'Business Web Apps' : 'Web Quản Lý'}</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickCategory('website-dev')}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/90 px-3 py-1 font-mono text-[11px] text-zinc-200 transition hover:border-[#C7FF3E] hover:text-[#C7FF3E]"
              >
                <span>→ {lang === 'en' ? 'Websites' : 'Website'}</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickCategory('custom-fullstack')}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/90 px-3 py-1 font-mono text-[11px] text-zinc-200 transition hover:border-[#C7FF3E] hover:text-[#C7FF3E]"
              >
                <span>→ {lang === 'en' ? 'Custom Full-stack' : 'Full-stack Tùy Biến'}</span>
              </button>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl sm:leading-[1.03]">
              {lang === 'en' ? (
                <>
                  I BUILD{' '}
                  <span className="text-[#C7FF3E]">WEBSITES</span>{' '}
                  &amp;{' '}
                  <span className="underline decoration-[#C7FF3E]/50 decoration-4 underline-offset-8">
                    WEB APPS
                  </span>{' '}
                  THAT SOLVE REAL BUSINESS PROBLEMS.
                </>
              ) : (
                <>
                  XÂY DỰNG{' '}
                  <span className="text-[#C7FF3E]">WEBSITE</span>{' '}
                  &amp;{' '}
                  <span className="underline decoration-[#C7FF3E]/50 decoration-4 underline-offset-8">
                    WEB APP
                  </span>{' '}
                  GIẢI QUYẾT BÀI TOÁN THỰC TẾ.
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {pickText(uiText.hero.subheadline, lang)}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onPrimaryCta}
                className="group inline-flex items-center gap-2 rounded-full bg-[#C7FF3E] px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_32px_rgba(199,255,62,0.28)] transition hover:bg-[#d7ff70]"
              >
                <span>{pickText(uiText.hero.primaryCta, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onSecondaryCta}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/80 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#C7FF3E]/70 hover:text-[#C7FF3E]"
              >
                <Layers className="h-4 w-4 text-[#C7FF3E]" />
                <span>{pickText(uiText.hero.secondaryCta, lang)}</span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/it-lowtech2704"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/60 px-4 py-3.5 font-mono text-xs font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>

            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#C7FF3E]" />
              <span>{pickText(uiText.hero.contactLine, lang)}</span>
            </div>
          </motion.div>

          {/* Right Stage: 3D WebGL Core + Interactive Capability Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0C0D0C]/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
              <div className="relative h-[265px] w-full sm:h-[295px]">
                <Hero3DCanvas />
                <div className="pointer-events-none absolute left-2 top-2 flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C7FF3E]" />
                  <span>WebGL 3D // Drag or Move Cursor</span>
                </div>
              </div>

              {/* Interactive System Inspector */}
              <div className="mt-2 rounded-2xl border border-white/10 bg-black/80 p-3.5">
                <div className="flex gap-1.5 rounded-xl border border-white/10 bg-[#0A0B0A] p-1">
                  {stackLayers.map((layer) => {
                    const isActive = layer.id === activeLayer;
                    const Icon = layer.icon;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayer(layer.id)}
                        className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-[11px] font-semibold transition ${
                          isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-stack-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#C7FF3E]"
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
                  <p className="text-xs text-zinc-300">
                    {pickText(currentLayer.note, lang)}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {currentLayer.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-zinc-900/90 px-2 py-0.5 font-mono text-[10px] text-zinc-200"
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
      </div>

      {/* Kinetic Marquee Strip (joseadrianbuctuanon.dev / Four Stripes inspired) */}
      <div className="overflow-hidden border-t border-white/10 bg-[#0B0C0B] py-3">
        <div className="animate-marquee items-center">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center">
              <span className="px-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                {item}
              </span>
              <span className="text-[#C7FF3E]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
