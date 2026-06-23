'use client';

import { motion } from 'framer-motion';
import type { TrustedBy as TrustedByType } from '@/types';

interface TrustedByProps {
  data: TrustedByType;
}

export function TrustedBy({ data }: TrustedByProps) {
  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-[var(--text-muted)] font-medium mb-8"
        >
          {data.label}
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {data.clients.map((client, idx) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="text-lg font-bold text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-default"
            >
              {client}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
