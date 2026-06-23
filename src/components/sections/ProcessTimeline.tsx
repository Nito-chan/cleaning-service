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
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--border)] -translate-x-1/2" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`relative flex items-center gap-6 md:gap-12 mb-8 last:mb-0 ${
                idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              <div className={`flex-1 ${idx % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                <div className={`inline-block p-6 md:p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm ${
                  idx % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'
                }`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-bold text-[var(--primary)]">{step.id}</span>
                    <ServiceIcon name={step.icon} className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text)] mb-1">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{step.description}</p>
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--primary)] text-white text-sm font-bold shadow-md shrink-0 z-10">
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
