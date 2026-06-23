'use client';

import { PricingCard } from '@/components/ui/PricingCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import type { PricingPlan } from '@/types';

interface PricingProps {
  plans: PricingPlan[];
}

export function Pricing({ plans }: PricingProps) {
  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="No hidden fees, no surprises. Choose the plan that fits your needs and budget."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-start max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <PricingCard key={plan.name} plan={plan} index={idx} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-[var(--text-secondary)] mb-4">
            Need a custom cleaning plan? We&apos;ll create a tailored quote for your space.
          </p>
          <Button href="#booking" variant="outline" size="lg">
            Get Custom Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
