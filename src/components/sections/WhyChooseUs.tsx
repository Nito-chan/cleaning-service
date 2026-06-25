'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import type { FeatureCard } from '@/types';

interface WhyChooseUsProps {
  features: FeatureCard[];
}

export function WhyChooseUs({ features }: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Why Choose Us"
          title="Built on Trust & Excellence"
          subtitle="We don't just clean — we deliver peace of mind. Here's what sets us apart."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] mb-4 group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-200">
                <ServiceIcon name={feature.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[var(--text)] mb-2">{feature.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
