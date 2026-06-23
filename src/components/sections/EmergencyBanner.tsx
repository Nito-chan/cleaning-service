'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface EmergencyBannerProps {
  phone: string;
}

export function EmergencyBanner({ phone }: EmergencyBannerProps) {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] p-8 md:p-12 text-center"
        >
          <div className="absolute inset-0 bg-grid-white/5" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Need Cleaning Today?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">
              Same-day availability in most areas. We&apos;re ready when you are.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="#booking" variant="secondary" size="lg" className="bg-white text-[var(--primary)] hover:bg-white/90">
                Book Emergency Clean
              </Button>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition-all"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call {phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
