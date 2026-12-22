import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Check,
  Copy,
  Dribbble,
  Github,
  Linkedin,
  Phone,
  Send,
  Twitter,
} from 'lucide-react';
import { useState } from 'react';
import { submitContactMessage } from '../../lib/contentService';
import type {
  Contact,
  SectionMeta,
  SocialLink,
  Theme,
} from '../../lib/types';
import { MagneticButton } from '../ui/MagneticButton';
import { ContactPixelScene } from './ContactPixelScene';

interface ContactSectionProps {
  meta: SectionMeta;
  contact: Contact;
  socials: SocialLink[];
  theme: Theme;
}

function SocialIcon({ icon }: { icon: SocialLink['icon'] }) {
  switch (icon) {
    case 'github':
      return <Github size={18} />;
    case 'linkedin':
      return <Linkedin size={18} />;
    case 'twitter':
      return <Twitter size={18} />;
    case 'dribbble':
      return <Dribbble size={18} />;
  }
}

export function ContactSection({
  meta,
  contact,
  socials,
  theme,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!meta.visible) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('please add your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('tell me a little more — at least 8 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactMessage({ name, email, message, website });
      if (res.ok) {
        setSuccessMsg(res.message);
        setName('');
        setEmail('');
        setMessage('');
        setWebsite('');
      } else {
        setError(res.message);
      }
    } catch {
      setError('something went wrong. try copying my email instead.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border)] py-24 sm:py-32"
    >
      <ContactPixelScene theme={theme} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left column: Headline, copy email, booking, socials */}
          <div className="lg:col-span-6">
            {meta.eyebrow ? (
              <p className="font-pixel text-sm text-[var(--orange)] lowercase">
                {meta.eyebrow}
              </p>
            ) : null}

            <h2
              className="mt-2 font-display font-bold tracking-tight text-[var(--text)] lowercase"
              style={{
                fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)',
                lineHeight: 1.04,
                textWrap: 'balance',
              }}
            >
              {meta.heading}
            </h2>

            {meta.subheading ? (
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text)]/85 max-w-md">
                {meta.subheading}
              </p>
            ) : null}

            {/* Primary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href={contact.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--on-teal)] lowercase hover:opacity-90 whitespace-nowrap"
                >
                  <Calendar size={16} />
                  {contact.bookingLabel}
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-5 py-2.5 text-sm font-semibold text-[var(--text)] lowercase hover:border-[var(--orange)] hover:text-[var(--orange)] cursor-pointer whitespace-nowrap backdrop-blur-sm"
              >
                {copied ? <Check size={16} className="text-[var(--teal)]" /> : <Copy size={16} />}
                {copied ? 'copied!' : 'copy email'}
              </button>
            </div>

            <p className="mt-4 text-sm text-[var(--text-muted)]">
              <span className="font-medium text-[var(--text)]">{contact.email}</span>
              {' · '}
              {contact.availabilityNote}
            </p>

            {/* Optional public phone (strictly hidden unless phone.public === true) */}
            {contact.phone.public ? (
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--text)]">
                <Phone size={14} className="text-[var(--teal)]" />
                <a
                  href={`tel:${contact.phone.value.replace(/\s+/g, '')}`}
                  className="hover:text-[var(--teal)] tabular-nums"
                >
                  {contact.phone.value}
                </a>
              </p>
            ) : null}

            {/* Social links row */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-3.5 py-2 text-sm font-medium text-[var(--text)] lowercase hover:border-[var(--teal)] hover:text-[var(--teal)] backdrop-blur-sm"
                >
                  <SocialIcon icon={social.icon} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-6">
            <div
              className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 p-6 sm:p-8 backdrop-blur-md"
              style={{ boxShadow: 'var(--card-shadow)' }}
            >
              <AnimatePresence mode="wait">
                {successMsg ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="no-theme-transition py-10 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--teal-soft)] text-[var(--teal)]">
                      <Check size={24} />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text)] lowercase">
                      message sent!
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-sm mx-auto">
                      {successMsg}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--text)] lowercase hover:border-[var(--teal)] hover:text-[var(--teal)] cursor-pointer"
                    >
                      send another note
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="no-theme-transition space-y-4"
                  >
                    {/* Hidden honeypot field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-muted)] lowercase"
                        >
                          name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--teal)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-muted)] lowercase"
                        >
                          email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="you@domain.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--teal)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-muted)] lowercase"
                      >
                        message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="tell me about what you are building..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--teal)] focus:outline-none"
                      />
                    </div>

                    {error ? (
                      <p
                        role="alert"
                        className="rounded-lg bg-[var(--danger-soft)] px-3 py-2 text-xs font-medium text-[var(--danger)]"
                      >
                        {error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--on-teal)] lowercase hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      <Send size={15} />
                      {submitting ? 'sending...' : 'send message'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
