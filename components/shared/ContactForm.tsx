'use client';

import { useState } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactFormProps {
  locale: string;
  dict: any;
  services: Array<{ id: string; title: { ar: string; en: string } }>;
}

export function ContactForm({ locale, dict, services }: ContactFormProps) {
  const isRTL = locale === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    serviceType: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, boolean>>({});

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
    if (!formData.message.trim()) newErrors.message = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale,
        }),
      });

      if (!res.ok) throw new Error('Failed to send message');

      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        serviceType: '',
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
            {dict.contact.success}
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 btn-secondary btn-press text-sm"
          >
            {isRTL ? 'إرسال رسالة أخرى' : 'Send Another Message'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.name} <span className="text-destructive">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder={dict.contact.name}
          className={`input-premium ${errors.name ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.phone} <span className="text-destructive">*</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          dir="ltr"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+966 5XX XXX XXXX"
          className={`input-premium ${errors.phone ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.email} <span className="text-destructive">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          dir="ltr"
          value={formData.email}
          onChange={handleChange}
          placeholder="email@example.com"
          className={`input-premium ${errors.email ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.subject}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder={dict.contact.subject}
          className="input-premium"
        />
      </div>

      {/* Service Type */}
      <div>
        <label htmlFor="contact-serviceType" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.serviceType}
        </label>
        <select
          id="contact-serviceType"
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          className="input-premium"
        >
          <option value="">
            {isRTL ? '-- اختر الخدمة --' : '-- Select Service --'}
          </option>
          {services.map((svc) => (
            <option key={svc.id} value={isRTL ? svc.title.ar : svc.title.en}>
              {isRTL ? svc.title.ar : svc.title.en}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
          {dict.contact.message} <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={dict.contact.message}
          className={`input-premium resize-none ${errors.message ? 'border-destructive ring-2 ring-destructive/30' : ''}`}
        />
      </div>

      {/* Error Message */}
      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 text-destructive text-sm animate-shake">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{dict.contact.error}</span>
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
            {dict.contact.sending}
          </>
        ) : (
          <>
            <Send size={18} />
            {dict.contact.send}
          </>
        )}
      </button>
    </form>
  );
}
