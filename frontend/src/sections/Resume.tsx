import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { FormField } from '../components/ui/FormField';
import { ArrowRight } from 'lucide-react';
import { contactService } from '../services/contactService';
import type { ContactRequest, ValidationErrors } from '../types/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useState } from 'react';

export const Resume = () => {
  const preferReducedMotion = useReducedMotionPreference();
  const [form, setForm] = useState<ContactRequest>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<null | { type: 'success' | 'error'; message: string }>(null);
  const [loading, setLoading] = useState(false);

  const validate = (): ValidationErrors => {
    const next: ValidationErrors = {};
    if (!form.name || form.name.trim().length < 2) {
      next.name = 'Name must contain at least 2 characters.';
    }
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.subject || form.subject.trim().length < 3) {
      next.subject = 'Subject must contain at least 3 characters.';
    }
    if (!form.message || form.message.trim().length < 10) {
      next.message = 'Message must contain at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus(null);
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await contactService.submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      if (response.success) {
        setStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent successfully.' });
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setStatus({ type: 'error', message: response.message || 'Your message could not be sent right now. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Your message could not be sent right now. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="resume" label="09. Resume" title="Resume">
      <motion.div
        initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
        whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
      >
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-8 glass-card">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-20 rounded-lg bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-violet-400" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Tushar Hedau</h3>
                  <p className="text-sm text-violet-400 font-semibold">Java Backend Developer</p>
                  <p className="text-xs text-[var(--color-text-tertiary)] mt-1">PDF · 196 KB</p>
                </div>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
                A comprehensive resume detailing my experience building scalable backend systems, REST APIs, microservices, and AI-powered applications using Java and Spring Boot.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="primary" download>
                  Download Resume
                </Button>
                <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="secondary" target="_blank" rel="noopener noreferrer">
                  View PDF
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 md:p-8 glass-card hover:border-violet-500/10 transition-all duration-500">
            <FormField
              label="Name"
              id="resume-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              error={errors.name}
              required
              autoComplete="name"
            />
            <FormField
              label="Email"
              id="resume-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              error={errors.email}
              required
              autoComplete="email"
              inputMode="email"
            />
            <FormField
              label="Subject"
              id="resume-subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Backend Developer Opportunity"
              error={errors.subject}
              required
              autoComplete="off"
            />
            <FormField
              label="Message"
              id="resume-message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about an opportunity..."
              error={errors.message}
              required
              rows={5}
            />

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-5 rounded-xl border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-red-500/30 bg-red-500/10 text-red-300'
                }`}
              >
                {status.message}
              </div>
            )}

            <Button type="submit" variant="primary" loading={loading} className="w-full md:w-auto">
              <span className="flex items-center gap-2">
                Send Message <ArrowRight size={14} />
              </span>
            </Button>
          </form>
        </div>
      </motion.div>
    </Section>
  );
};