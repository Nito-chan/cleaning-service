'use client';

import { TeamCard } from '@/components/ui/TeamCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { TeamMember } from '@/types';

interface TeamProps {
  members: TeamMember[];
}

export function Team({ members }: TeamProps) {
  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Our Team"
          title="Meet the Professionals"
          subtitle="Every member of our team is trained, background-checked, and passionate about delivering exceptional results."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, idx) => (
            <TeamCard key={member.name} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
