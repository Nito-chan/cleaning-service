'use client';

import { motion } from 'framer-motion';
import { Button } from './Button';
import type { PricingPlan } from '@/types';

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

export function PricingCard({ plan, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`relative rounded-2xl border p-8 transition-all duration-200 ${
        plan.featured
          ? 'border-[var(--primary)]/30 bg-[var(--primary)]/5 shadow-lg scale-105 md:scale-110 ring-1 ring-[var(--primary)]/20'
          : 'border-[var(--border)] bg-[var(--bg-card)] hover:shadow-md hover:-translate-y-0.5'
      }`}
    >
      {plan.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--primary)] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
          Most Popular
        </div>
      )}
      <h3 className="text-xl font-bold text-[var(--text)] mb-1.5">{plan.name}</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-5">{plan.description}</p>
      <div className="mb-6">
        <span className="text-4xl font-bold text-[var(--text)]">{plan.price}</span>
        <span className="text-[var(--text-muted)] ml-1">{plan.period}</span>
        <div className="text-xs text-[var(--text-muted)] mt-1.5">{plan.duration} estimated</div>
      </div>
      <ul className="space-y-3 mb-8">
        {plan.features.map((feat, fi) => (
          <li key={fi} className={`flex items-start gap-3 text-sm ${feat.included ? 'text-[var(--text)]' : 'text-[var(--text-muted)] line-through'}`}>
            <span className={`shrink-0 mt-0.5 ${feat.included ? 'text-[var(--secondary)]' : 'text-[var(--text-muted)]'}`}>
              {feat.included ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              )}
            </span>
            {feat.text}
          </li>
        ))}
      </ul>
      <Button variant={plan.featured ? 'primary' : 'outline'} className="w-full" size="lg">
        {plan.cta}
      </Button>
    </motion.div>
  );
}
