'use client';

import { motion } from 'framer-motion';
import { Button } from './Button';
import { ServiceIcon } from './ServiceIcon';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-5 text-[var(--primary)] group-hover:scale-110 transition-transform duration-300">
        <ServiceIcon name={service.icon} />
      </div>
      <h3 className="text-xl font-bold text-[var(--text)] mb-2">{service.name}</h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">{service.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-[var(--primary)]">
          From {service.startingPrice}
        </span>
        <Button variant="ghost" size="sm">
          Learn More →
        </Button>
      </div>
    </motion.div>
  );
}
