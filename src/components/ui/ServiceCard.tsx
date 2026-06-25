'use client';

import { motion } from 'framer-motion';
import { ServiceIcon } from './ServiceIcon';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="w-11 h-11 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-4 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-all duration-200">
        <ServiceIcon name={service.icon} className="w-5 h-5" />
      </div>
      <h3 className="text-lg font-bold text-[var(--text)] mb-2">{service.name}</h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5 line-clamp-2">{service.description}</p>
      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-light)]">
        <span className="text-base font-bold text-[var(--primary)]">
          From {service.startingPrice}
        </span>
        <span className="text-sm font-medium text-[var(--text-muted)] group-hover:text-[var(--primary)] transition-colors">
          Learn More →
        </span>
      </div>
    </motion.div>
  );
}
