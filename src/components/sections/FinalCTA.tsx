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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text)] leading-[1.1] tracking-tight mb-4 text-balance">
            Ready for a <span className="text-[var(--primary)]">Spotless</span> Home?
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-lg mx-auto">
            Your perfect clean is just one click away. Get your free quote today and experience the Sparkle and Shine difference.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="#booking" variant="primary" size="lg">
              Get Free Quote
            </Button>
            <Button href={`tel:${phone}`} variant="outline" size="lg">
              Call Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
