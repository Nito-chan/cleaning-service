'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { BlogPost } from '@/types';

interface BlogPreviewProps {
  posts: BlogPost[];
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Blog"
          title="Cleaning Tips & Guides"
          subtitle="Expert advice to keep your home or office looking its best between professional cleanings."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="aspect-[16/9] bg-gradient-to-br from-[var(--primary)]/10 to-[var(--secondary)]/10 flex items-center justify-center">
                <svg className="w-12 h-12 text-[var(--primary)]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <div className="p-5">
                <time className="text-xs text-[var(--text-muted)]">{post.date}</time>
                <h3 className="text-base font-bold text-[var(--text)] mt-1 mb-2 group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <a href="#" className="text-sm font-semibold text-[var(--primary)] hover:underline">
                  Read More &rarr;
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
