import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface SkillsAndProcessProps {
  lang: Lang;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function SkillsAndProcess({ lang }: SkillsAndProcessProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Skills & Technologies Specification Matrix */}
      <section id="skills" className="border-b border-[#F4F2ED]/10 bg-[#090A0B] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
              {pickText(uiText.skills.title, lang)}
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#F4F2ED]/10 pt-10">
            {uiText.skills.groups.map((group, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
              >
                <h3 className="text-sm font-semibold text-[#D49653] mb-4">
                  {pickText(group.title, lang)}
                </h3>
                <ul className="space-y-2 text-sm text-[#D4D2CD]">
                  {group.items.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process: Sticky Left Editorial Column + Interactive Step Sequence */}
      <section id="process" className="border-b border-[#F4F2ED]/10 bg-[#090A0B] py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Heading + Active Step Summary */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
                {pickText(uiText.process.title, lang)}
              </h2>

              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {lang === 'en'
                  ? 'Each phase ships concrete deliverables and verified code before moving to the next.'
                  : 'Mỗi giai đoạn đều bàn giao kết quả kiểm chứng được trước khi chuyển sang bước tiếp theo.'}
              </p>

              {/* Step progress bar across 5 stages */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-[#9C9EA4] mb-2">
                  <span>
                    {uiText.process.steps[activeStep].num} / 05
                  </span>
                  <span className="text-[#D49653]">
                    {pickText(uiText.process.steps[activeStep].title, lang)}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-[#F4F2ED]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#D49653] transition-all duration-300"
                    style={{ width: `${((activeStep + 1) / uiText.process.steps.length) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Hairline Step Index */}
            <div className="lg:col-span-7 divide-y divide-[#F4F2ED]/10 border-t border-b border-[#F4F2ED]/10">
              {uiText.process.steps.map((step, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    onViewportEnter={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE }}
                    className="py-7 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8"
                  >
                    <span
                      className={`font-mono text-xs font-semibold shrink-0 transition-colors ${
                        isSelected ? 'text-[#D49653]' : 'text-[#9C9EA4]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#F4F2ED]">
                        {pickText(step.title, lang)}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#9C9EA4]">
                        {pickText(step.desc, lang)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SkillsAndProcess;
