'use client';

import { useState } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface QuoteFormProps {
  locale: string;
  dict: any;
}

export function QuoteForm({ locale, dict }: QuoteFormProps) {
  const isRTL = locale === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    serviceNeeded: '',
    location: '',
    budgetRange: '',
    preferredTime: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const projectTypes = dict.quote.projectTypes;
  const budgetRanges = dict.quote.budgetRanges;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, boolean> = {};
    if (!formData.name.trim()) newErrors.name = true;
    if (!formData.phone.trim()) newErrors.phone = true;
    if (!formData.email.trim()) newErrors.email = true;
    if (!formData.projectType) newErrors.projectType = true;
    if (!formData.serviceNeeded.trim()) newErrors.serviceNeeded = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit quote request');

      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        projectType: '',
        serviceNeeded: '',
        location: '',
        budgetRange: '',
        preferredTime: '',
        message: '',
      });
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="gradient-border card-inner-glow p-10 text-center rounded-2xl">
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mb-4 animate-scale-in">
            <CheckCircle size={32} />
          </div>
          <p className="text-lg font-semibold text-foreground mb-2 animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            {dict.quote.success}
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 btn-secondary btn-press text-sm"
          >
            {isRTL ? 'إرسال طلب آخر' : 'Submit Another Request'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Row: Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.name} <span className="text-destructive">*</span>
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder={dict.quote.name}
            className={`input-premium ${errors.name ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.phone} <span className="text-destructive">*</span>
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            dir="ltr"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+966 5XX XXX XXXX"
            className={`input-premium ${errors.phone ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
          />
        </div>
      </div>

      {/* Row: Email + Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.email} <span className="text-destructive">*</span>
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            dir="ltr"
            value={formData.email}
            onChange={handleChange}
            placeholder="email@example.com"
            className={`input-premium ${errors.email ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
          />
        </div>

        <div>
          <label htmlFor="quote-projectType" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.projectType} <span className="text-destructive">*</span>
          </label>
          <select
            id="quote-projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className={`input-premium ${errors.projectType ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
          >
            <option value="">
              {isRTL ? '-- اختر نوع المشروع --' : '-- Select Project Type --'}
            </option>
            {Object.entries(projectTypes).map(([key, label]) => (
              <option key={key} value={key}>
                {label as string}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Service Needed */}
      <div>
        <label htmlFor="quote-serviceNeeded" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.quote.serviceNeeded} <span className="text-destructive">*</span>
        </label>
        <input
          id="quote-serviceNeeded"
          name="serviceNeeded"
          type="text"
          value={formData.serviceNeeded}
          onChange={handleChange}
          placeholder={dict.quote.serviceNeeded}
          className={`input-premium ${errors.serviceNeeded ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
        />
      </div>

      {/* Row: Location + Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-location" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.location}
          </label>
          <input
            id="quote-location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder={dict.quote.location}
            className="input-premium"
          />
        </div>

        <div>
          <label htmlFor="quote-budgetRange" className="block text-sm font-medium text-foreground mb-1.5">
            {dict.quote.budgetRange}
          </label>
          <select
            id="quote-budgetRange"
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            className="input-premium"
          >
            <option value="">
              {isRTL ? '-- اختر الميزانية --' : '-- Select Budget --'}
            </option>
            {budgetRanges.map((range: string, i: number) => (
              <option key={i} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Preferred Time */}
      <div>
        <label htmlFor="quote-preferredTime" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.quote.preferredTime}
        </label>
        <input
          id="quote-preferredTime"
          name="preferredTime"
          type="text"
          value={formData.preferredTime}
          onChange={handleChange}
          placeholder={dict.quote.preferredTime}
          className="input-premium"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="quote-message" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.quote.message}
        </label>
        <textarea
          id="quote-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={dict.quote.message}
          className="input-premium resize-none"
        />
      </div>

      {/* Error Message */}
      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 text-destructive text-sm">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{dict.common.error}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary btn-press btn-glow-hover shine-effect w-full text-base py-4 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            {dict.quote.submitting}
          </>
        ) : (
          <>
            <Send size={18} />
            {dict.quote.submit}
          </>
        )}
      </button>
    </form>
  );
}
