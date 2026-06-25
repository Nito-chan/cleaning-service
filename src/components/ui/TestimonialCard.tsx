import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-7 min-w-[320px] md:min-w-[380px] shrink-0"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < testimonial.rating ? 'text-amber-400' : 'text-[var(--border)]'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          Verified
        </span>
      </div>
      <div className="relative mb-5">
        <svg className="absolute -top-1 -left-1 w-6 h-6 text-[var(--primary)]/15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
        </svg>
        <p className="text-[var(--text-secondary)] leading-relaxed pl-6">
          {testimonial.text}
        </p>
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-light)]">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/10 ring-1 ring-[var(--border)] shrink-0">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[var(--text)] truncate">{testimonial.name}</div>
          <div className="text-xs text-[var(--text-muted)]">{testimonial.city}</div>
        </div>
        <span className="ml-auto text-xs font-medium text-[var(--primary)] bg-[var(--primary)]/5 px-2.5 py-1 rounded-full shrink-0">
          {testimonial.service}
        </span>
      </div>
    </motion.div>
  );
}
