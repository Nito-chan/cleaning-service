'use client';

import Image from 'next/image';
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
              <div className="aspect-[16/9] overflow-hidden bg-[var(--bg-secondary)]">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={384}
                  height={216}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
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
