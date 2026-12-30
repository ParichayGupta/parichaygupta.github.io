'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  FiMail,
  FiCopy,
  FiCheck,
  FiSend,
  FiAlertCircle,
  FiRefreshCw,
} from 'react-icons/fi';
import { FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa6';
import { PROFILE } from '@/data/profile';
import {
  getContactApiBase,
  validateContactForm,
  postContactMessage,
  type ContactFieldErrors,
  type ContactPayload,
} from '@/lib/contact';

type SubmitStatus = 'idle' | 'submitting' | 'folding' | 'sent' | 'error';
import { MagneticButton } from '@/components/MagneticButton';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import { NextStopCard } from '@/components/NextStopCard';

function SpaceStationBeaconSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 180 120" className="h-24 w-36 shrink-0 overflow-visible" fill="none" aria-hidden="true">
      {/* Solar Wings */}
      <rect x="12" y="48" width="44" height="24" rx="3" stroke="#38bdf8" strokeWidth="1.5" fill="#38bdf8" fillOpacity="0.14" />
      <rect x="124" y="48" width="44" height="24" rx="3" stroke="#38bdf8" strokeWidth="1.5" fill="#38bdf8" fillOpacity="0.14" />
      <line x1="56" y1="60" x2="124" y2="60" stroke="#94a3b8" strokeWidth="2.5" />
      {/* Station Hub */}
      <rect x="74" y="42" width="32" height="36" rx="8" fill="#5b4bff" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="1.6" />
      {/* Radio Signal Dish + Pulses */}
      <circle
        cx="90"
        cy="24"
        r="12"
        stroke="#ff6b4a"
        strokeWidth="1.4"
        className={reduced ? '' : 'animate-star-pulse-a'}
      />
      <circle cx="90" cy="24" r="4" fill="#fbbf24" />
      <line x1="90" y1="42" x2="90" y2="28" stroke="#fbbf24" strokeWidth="1.6" />
    </svg>
  );
}

function PaperPlaneSequence({ onReset }: { onReset: () => void }) {
  const reduced = useReducedMotion();

  return (
    <div className="space-text-scrim relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden p-6 text-center">
      <motion.div
        initial={reduced ? { opacity: 1 } : { x: 0, y: 30, scale: 0.9, opacity: 1 }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                scale: [0.9, 1.05, 0.72],
                rotate: [0, -14, -22],
                x: [0, 30, 320],
                y: [30, -20, -220],
                opacity: [1, 1, 0],
              }
        }
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute"
      >
        <svg width="82" height="82" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="planeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff6b4a" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#5b4bff" />
            </linearGradient>
          </defs>
          <path d="M6 30L58 8L40 56L28 36L6 30Z" fill="url(#planeGrad)" />
          <path d="M58 8L28 36L35 48L58 8Z" fill="#fbbf24" fillOpacity="0.6" />
        </svg>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0 : 0.7, duration: 0.4 }}
        className="max-w-sm"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-mint to-sky text-white shadow-sm">
          <FiCheck className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-3xl text-ink dark:text-chalk">
          Message dispatched!
        </h2>
        <p className="mt-2 max-w-[42ch] font-mono text-xs text-black/65 dark:text-white/65">
          Your note folded up and is on its way to {PROFILE.links.email}. Thanks for reaching out!
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium text-accent underline underline-offset-4 hover:text-coral dark:text-sky dark:hover:text-sunny"
        >
          <FiRefreshCw className="h-3.5 w-3.5" />
          Send another message
        </button>
      </motion.div>
    </div>
  );
}

/**
 * Space-station Contact page with boxless form / email fallback:
 * - No cards, no Facebook TODO, no POST http://localhost line
 * - Direct mailto fallback when VITE_API_URL is unset
 */
export function ContactClient() {
  const reduced = Boolean(useReducedMotion());
  const hasContactApi = getContactApiBase().length > 0;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      // ignore clipboard permissions
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContactForm(form);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await postContactMessage(form);
      setStatus('folding');
      setTimeout(() => {
        setStatus('sent');
        setForm({ name: '', email: '', message: '', website: '' });
      }, reduced ? 80 : 380);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Could not reach the backend mail service. Please use direct email instead.'
      );
    }
  };

  const socialChannels = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/parichay-gupta',
      href: PROFILE.links.linkedin,
      icon: FaLinkedinIn,
      accent: 'text-sky-600 dark:text-sky',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@parichaygupta',
      href: PROFILE.links.github,
      icon: FaGithub,
      accent: 'text-accent dark:text-accent-bright',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@parichay.gupta',
      href: PROFILE.links.instagram,
      icon: FaInstagram,
      accent: 'text-berry dark:text-pink-300',
    },
  ];

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <header className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-text-scrim max-w-[58ch] py-2">
            <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
              Contact
            </h1>
            <p className="mt-4 text-base leading-relaxed text-black/75 dark:text-white/75">
              Reach out directly by email or on social channels below.
            </p>
          </div>
          <SpaceStationBeaconSvg reduced={reduced} />
        </header>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Open Space Station Channels (boxless rows) */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-text-scrim flex flex-wrap items-center justify-between gap-3 border-b border-black/12 pb-4 dark:border-white/12">
              <div className="flex min-w-0 items-center gap-3">
                <FiMail className="h-5 w-5 shrink-0 text-emerald-700 dark:text-mint" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink dark:text-chalk">Email</div>
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="block font-mono text-xs break-all text-emerald-700 hover:underline dark:text-mint"
                  >
                    {PROFILE.links.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-black/70 hover:text-ink dark:text-white/70 dark:hover:text-chalk"
              >
                {copiedEmail ? (
                  <FiCheck className="h-3.5 w-3.5 text-mint" />
                ) : (
                  <FiCopy className="h-3.5 w-3.5" />
                )}
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="divide-y divide-black/10 dark:divide-white/10">
              {socialChannels.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 py-3.5 transition-transform hover:translate-x-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${ch.accent}`} aria-hidden="true" />
                    <span className="text-sm font-semibold text-ink dark:text-chalk">
                      {ch.label}
                    </span>
                    <span className="ml-auto font-mono text-xs text-black/60 group-hover:text-ink dark:text-white/60 dark:group-hover:text-chalk">
                      {ch.handle}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Boxless Form or Email Fallback */}
          <div className="space-text-scrim min-w-0 py-2 lg:col-span-7">
            {!hasContactApi ? (
              <div>
                <h2 className="font-serif text-3xl text-ink dark:text-chalk">Send a Message</h2>
                <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                  Write to me directly by email and I&apos;ll respond as soon as I can.
                </p>
                <div className="mt-6">
                  <MagneticButton
                    as="a"
                    href={`mailto:${PROFILE.links.email}?subject=Hello%20Parichay`}
                    className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-5 py-3 text-center text-xs font-semibold text-white shadow-md hover:opacity-95 sm:px-6 sm:text-sm"
                  >
                    <FiMail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="break-words">Email {PROFILE.links.email}</span>
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {status === 'sent' ? (
                  <PaperPlaneSequence key="sent" onReset={() => setStatus('idle')} />
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    animate={
                      status === 'folding' && !reduced
                        ? {
                            scale: 0.45,
                            rotateX: 55,
                            rotateZ: -12,
                            y: -40,
                            opacity: 0,
                          }
                        : { scale: 1, rotateX: 0, rotateZ: 0, y: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformPerspective: 1000 }}
                  >
                    <h2 className="font-serif text-3xl text-ink dark:text-chalk">Send a Message</h2>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </div>

                    <div className="mt-6 space-y-6">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs font-medium text-black/70 dark:text-white/70"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="mt-1 w-full border-0 border-b border-black/20 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/25 dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
                        />
                        {fieldErrors.name && (
                          <p className="mt-1 font-mono text-xs text-coral">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs font-medium text-black/70 dark:text-white/70"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1 w-full border-0 border-b border-black/20 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/25 dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 font-mono text-xs text-coral">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block font-mono text-xs font-medium text-black/70 dark:text-white/70"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell me about your team, role, or engineering challenge..."
                          className="mt-1 w-full resize-y border-0 border-b border-black/20 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/25 dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
                        />
                        {fieldErrors.message && (
                          <p className="mt-1 font-mono text-xs text-coral">
                            {fieldErrors.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2.5 text-xs text-coral"
                      >
                        <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="mt-7">
                      <MagneticButton
                        type="submit"
                        disabled={status === 'submitting' || status === 'folding'}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto"
                      >
                        {status === 'submitting' ? (
                          <CosmicBarLoader
                            size="sm"
                            label="Sending message..."
                            className="[&_span]:text-white"
                          />
                        ) : (
                          <>
                            <FiSend className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      <NextStopCard currentRoute="/contact" />
    </div>
  );
}
