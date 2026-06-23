'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface FinalCTAProps {
  phone: string;
}

export function FinalCTA({ phone }: FinalCTAProps) {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text)] mb-4">
            Ready for a <span className="text-[var(--primary)]">Spotless</span> Home?
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
            Your perfect clean is just one click away. Get your free quote today and experience the Premium Clean difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="#booking" variant="primary" size="lg">
              Get Free Quote
            </Button>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[var(--primary)] text-[var(--primary)] font-semibold text-lg hover:bg-[var(--primary)] hover:text-white transition-all"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
