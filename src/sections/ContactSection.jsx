import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { EASE_PREMIUM } from '../animations/variants';
import MagneticButton from '../components/MagneticButton';
import SectionHeader from '../components/SectionHeader';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useMediaPreferences';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
    setForm(INITIAL_FORM);
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(data.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Tanish,\n\nName: ${data.fullName}\nEmail: ${data.email}\n\n${data.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Have an idea, opportunity, or interesting project? Let's connect and build something meaningful."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly via email or connect on LinkedIn for collaborations, software
                engineering discussions, or student initiatives.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/55 p-4 transition-colors hover:border-blue-400/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="mt-0.5 break-all text-sm font-medium text-slate-100">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/55 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">{PROFILE.location}</p>
                  </div>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/55 p-4 transition-colors hover:border-blue-400/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-100">
                        Tanish Patidar
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-blue-300">Open &rarr;</span>
                </a>

                {PROFILE.github && (
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/55 p-4 transition-colors hover:border-violet-400/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                        <Github className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          GitHub
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-100">View Profile</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-violet-300">Open &rarr;</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {/* Honest Frontend Demo Notice */}
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-400/25 bg-blue-500/10 p-3.5 text-xs text-blue-100/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
              <p className="leading-relaxed">
                Frontend demonstration form: no backend mail server is connected. Submitting
                validates your message and generates a ready-to-send email link to{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-medium text-blue-300 underline underline-offset-2 hover:text-white"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Full Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    placeholder="Your full name"
                    className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-blue-400'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Email Address <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.email
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-blue-400'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Subject <span className="text-blue-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Project collaboration, inquiry, or opportunity"
                  className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                    errors.subject
                      ? 'border-rose-400/70 focus:border-rose-400'
                      : 'border-slate-700/80 focus:border-blue-400'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share details about your idea, project, or message..."
                  className={`w-full resize-y rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                    errors.message
                      ? 'border-rose-400/70 focus:border-rose-400'
                      : 'border-slate-700/80 focus:border-blue-400'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedData && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <div className="space-y-2">
                      <p className="font-medium">
                        Message validated in demo mode! No backend email service is configured, so
                        this message was not automatically transmitted.
                      </p>
                      <a
                        href={buildMailtoHref(submittedData)}
                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500/30"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send via Your Email App
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(59,130,246,0.55)] transition hover:scale-[1.02] hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </MagneticButton>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-xs font-medium text-slate-400 underline-offset-4 transition hover:text-blue-300 hover:underline"
                >
                  Or email directly instead
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
