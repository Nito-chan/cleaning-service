'use client';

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
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group text-center"
    >
      <div className="relative w-48 h-48 mx-auto mb-5 rounded-2xl overflow-hidden bg-[var(--bg-secondary)]">
        <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[var(--primary)]">
          {member.name.charAt(0)}
        </div>
      </div>
      <h3 className="text-lg font-bold text-[var(--text)]">{member.name}</h3>
      <p className="text-sm text-[var(--primary)] font-medium mb-1">{member.position}</p>
      <p className="text-xs text-[var(--text-muted)]">{member.yearsExperience} years experience</p>
      <p className="text-sm text-[var(--text-secondary)] mt-3 max-w-xs mx-auto">{member.bio}</p>
    </motion.div>
  );
}
