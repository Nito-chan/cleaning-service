'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import type { ProcessStep } from '@/types';

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="How It Works"
          title="From Quote to Clean Space"
          subtitle="We've made the process simple and stress-free. Here's what to expect."
        />
        <div className="relative max-w-4xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`relative flex items-start gap-6 mb-10 last:mb-0 ${
                idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              <div className={`flex-1 ${idx % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                <div className="p-6 md:p-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-bold">
                      {step.id}
                    </span>
                    <ServiceIcon name={step.icon} className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text)] mb-1">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{step.description}</p>
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-[var(--primary)] text-white text-xs font-bold shadow-md shrink-0 z-10 mt-1">
                {step.id}
              </div>

              <div className="flex-1 hidden lg:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
