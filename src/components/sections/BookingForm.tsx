'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

interface BookingFormProps {
  phone: string;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  cleaningType: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const propertyTypes = ['Apartment', 'House', 'Condo', 'Townhouse', 'Office', 'Other'];
const cleaningTypes = ['Basic Clean', 'Standard Clean', 'Deep Clean', 'Move-In/Move-Out', 'Office Cleaning', 'Carpet Cleaning', 'Window Cleaning', 'Other'];

const inputClass = 'w-full px-4 py-2.5 rounded-xl border bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] transition-all duration-200';
const inputErrorClass = 'border-red-400 focus:ring-red-400 focus:border-red-400';
const inputNormalClass = 'border-[var(--border)]';

export function BookingForm({ phone }: BookingFormProps) {
  const [form, setForm] = useState<FormData>({ name: '', phone: '', email: '', propertyType: '', bedrooms: '', bathrooms: '', cleaningType: '', preferredDate: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [instantQuote, setInstantQuote] = useState<string | null>(null);

  const calculateQuote = (data: FormData): string => {
    let base = 89;
    const bd = parseInt(data.bedrooms) || 1;
    const bt = parseInt(data.bathrooms) || 1;
    base += (bd - 1) * 30 + (bt - 1) * 25;
    if (data.cleaningType === 'Standard Clean') base += 60;
    if (data.cleaningType === 'Deep Clean') base += 160;
    if (data.cleaningType === 'Move-In/Move-Out') base += 90;
    if (data.propertyType === 'House') base += 40;
    return `$${base}`;
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address';
    if (!form.propertyType) newErrors.propertyType = 'Please select a property type';
    if (!form.cleaningType) newErrors.cleaningType = 'Please select a cleaning type';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (form.propertyType && form.cleaningType && (field === 'bedrooms' || field === 'bathrooms' || field === 'propertyType' || field === 'cleaningType')) {
      const updated = { ...form, [field]: value };
      setInstantQuote(calculateQuote(updated));
    } else if (form.propertyType && form.cleaningType) {
      setInstantQuote(calculateQuote(form));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const getInputClass = (field: string) => `${inputClass} ${errors[field] ? inputErrorClass : inputNormalClass}`;

  return (
    <section id="booking" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Book Now"
          title="Request Your Free Quote"
          subtitle="Fill out the form below and we'll get back to you within 2 hours with your personalized quote."
        />

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] shadow-sm"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text)] mb-2">Quote Request Received!</h3>
              <p className="text-[var(--text-secondary)] mb-2">We&apos;ll review your details and send your free quote within 2 hours.</p>
              <p className="text-sm text-[var(--text-muted)]">
                Need immediate assistance? Call us at <a href={`tel:${phone}`} className="text-[var(--primary)] font-medium hover:underline">{phone}</a>
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-8 shadow-sm"
            >
              {instantQuote && (
                <div className="mb-6 p-4 rounded-xl bg-[var(--primary)]/5 border border-[var(--primary)]/15 text-center">
                  <span className="text-sm text-[var(--text-secondary)]">Estimated Quote: </span>
                  <span className="text-2xl font-bold text-[var(--primary)]">{instantQuote}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Name <span className="text-[var(--primary)]">*</span></label>
                    <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Your full name" className={getInputClass('name')} />
                    {errors.name && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Phone <span className="text-[var(--primary)]">*</span></label>
                    <input type="tel" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} placeholder="+1 (555) 000-0000" className={getInputClass('phone')} />
                    {errors.phone && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Email</label>
                    <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="your@email.com" className={getInputClass('email')} />
                    {errors.email && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Property Type <span className="text-[var(--primary)]">*</span></label>
                    <select value={form.propertyType} onChange={(e) => handleChange('propertyType', e.target.value)} className={getInputClass('propertyType')}>
                      <option value="">Select...</option>
                      {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.propertyType && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>{errors.propertyType}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Bedrooms</label>
                    <input type="number" min="0" value={form.bedrooms} onChange={(e) => handleChange('bedrooms', e.target.value)} placeholder="0" className={inputClass + ' ' + inputNormalClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Bathrooms</label>
                    <input type="number" min="0" value={form.bathrooms} onChange={(e) => handleChange('bathrooms', e.target.value)} placeholder="0" className={inputClass + ' ' + inputNormalClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Cleaning Type <span className="text-[var(--primary)]">*</span></label>
                    <select value={form.cleaningType} onChange={(e) => handleChange('cleaningType', e.target.value)} className={getInputClass('cleaningType')}>
                      <option value="">Select...</option>
                      {cleaningTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.cleaningType && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>{errors.cleaningType}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Preferred Date</label>
                  <input type="date" value={form.preferredDate} onChange={(e) => handleChange('preferredDate', e.target.value)} className={inputClass + ' ' + inputNormalClass} />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Additional Notes</label>
                  <textarea value={form.message} onChange={(e) => handleChange('message', e.target.value)} rows={3} placeholder="Any special requests or details..." className={inputClass + ' ' + inputNormalClass + ' resize-none'} />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Get Instant Quote
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
