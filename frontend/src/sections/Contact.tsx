import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/common/Section';
import { Button } from '../components/common/Button';
import { FormField } from '../components/ui/FormField';
import { SocialLink } from '../components/ui/SocialLink';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import { contactService } from '../services/contactService';
import type { ContactRequest, ValidationErrors } from '../types/portfolio';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useState } from 'react';

export const Contact = () => {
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
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Your message could not be sent right now. Please try again.';
      setStatus({ type: 'error', message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact" label="08. Contact" title="Let's Work Together" description="Have an opportunity, project, or technical discussion in mind? Send me a message.">
      <motion.div
        initial={preferReducedMotion ? {} : { opacity: 0, y: 24 }}
        whileInView={preferReducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={preferReducedMotion ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <h3 className="text-2xl font-bold text-white mb-2">Let's Talk</h3>
          <p className="text-base text-violet-400 font-semibold mb-4">Java Backend Developer</p>
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
            I'm currently open to backend development opportunities, technical collaborations, and interesting software engineering discussions.
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-center text-sm text-[var(--color-text-secondary)]">
              <Mail size={16} className="text-violet-400 mr-3 flex-shrink-0" />
              tusharhedau@gmail.com
            </div>
            <div className="flex items-center text-sm text-[var(--color-text-secondary)]">
              <MapPin size={16} className="text-violet-400 mr-3 flex-shrink-0" />
              Nagpur, India
            </div>
          </div>

          <div className="w-12 h-px bg-[var(--color-surface-raised)] mb-6" />
          <div className="flex items-center gap-4">
            <SocialLink href="https://github.com/TusharHedau" label="GitHub profile">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385c.6.105.825-.255.825-.57c0-.285-.015-1.23-.015-2.235c-3.015.555-3.795-.735-4.035-1.41c-.135-.345-.72-1.41-1.23-1.695c-.42-.225-1.02-.78-.015-.795c.945-.015 1.62.87 1.845 1.23c1.08 1.815 2.805 1.305 3.495.99c.105-.78.42-1.305.765-1.605c-2.67-.3-5.46-1.335-5.46-5.925c0-1.305.465-2.385 1.23-3.225c-.12-.3-.54-1.53.12-3.18c0 0 1.005-.315 3.3 1.23c.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.765.84 1.23 1.905 1.23 3.225c0 4.605-2.805 5.625-5.475 5.925c.435.375.81 1.095.81 2.22c0 1.605-.015 2.895-.015 3.3c0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </SocialLink>
            <SocialLink href="https://linkedin.com/in/tushar-hedau-606648291" label="LinkedIn profile">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialLink>
            <Button as="a" href="/Tushar_Hedau_Resume.pdf" variant="secondary" download>
              Resume
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[var(--color-surface-raised)] p-6 md:p-8 glass-card hover:border-violet-500/10 transition-all duration-500">
            <FormField
              label="Name"
              id="contact-name"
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
              id="contact-email"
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
              id="contact-subject"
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
              id="contact-message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe your opportunity or message..."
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