'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import dynamic from 'next/dynamic';
import type { ServiceAreas as ServiceAreasType } from '@/types';

const MapWrapper = dynamic(() => import('./MapWrapper').then(m => m.MapWrapper), { ssr: false });

interface ServiceAreasProps {
  data: ServiceAreasType;
}

const inputClass = 'flex-1 px-4 py-2.5 rounded-xl border bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] transition-all duration-200';

export function ServiceAreas({ data }: ServiceAreasProps) {
  const [zip, setZip] = useState('');
  const [zipMessage, setZipMessage] = useState('');

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (zip.length >= 5) {
      setZipMessage('Great! We serve your area. Get a free quote below.');
    } else {
      setZipMessage('Please enter a valid ZIP code.');
    }
  };

  return (
    <section id="service-areas" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Service Areas"
          title="We Cover Your Neighborhood"
          subtitle="From downtown Manhattan to the outer boroughs, we bring premium cleaning to your doorstep."
        />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="h-[400px] rounded-2xl overflow-hidden border border-[var(--border)] shadow-sm">
            <MapWrapper center={data.center as [number, number]} zoom={data.zoom} />
          </div>

          <div>
            <form onSubmit={handleZipCheck} className="mb-6">
              <label className="text-sm font-medium text-[var(--text)] mb-2 block">
                Check if we serve your area
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => { setZip(e.target.value); setZipMessage(''); }}
                  placeholder={`e.g. ${data.placeholderZip}`}
                  maxLength={10}
                  className={`${inputClass} border-[var(--border)]`}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm"
                >
                  Check
                </button>
              </div>
              {zipMessage && (
                <p className={`mt-2 text-sm ${zipMessage.includes('Great') ? 'text-[var(--secondary)]' : 'text-red-500'}`}>
                  {zipMessage}
                </p>
              )}
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {data.cities.map((city, idx) => (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.03 }}
                  className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/5 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                >
                  {city}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
