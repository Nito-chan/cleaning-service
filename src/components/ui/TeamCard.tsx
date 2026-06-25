'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { TeamMember } from '@/types';

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

export function TeamCard({ member, index }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group text-center"
    >
      <div className="relative w-40 h-40 mx-auto mb-5 rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--primary)]/10 to-[var(--primary)]/5 ring-1 ring-[var(--border)]">
        <Image
          src={member.photo}
          alt={member.name}
          width={160}
          height={160}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-base font-bold text-[var(--text)]">{member.name}</h3>
      <p className="text-sm text-[var(--primary)] font-medium mb-1">{member.position}</p>
      <p className="text-xs text-[var(--text-muted)]">{member.yearsExperience} years experience</p>
      <p className="text-sm text-[var(--text-secondary)] mt-3 max-w-xs mx-auto leading-relaxed">{member.bio}</p>
    </motion.div>
  );
}
