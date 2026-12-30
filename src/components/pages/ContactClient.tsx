'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { IconType } from 'react-icons';
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
} from 'react-icons/fa6';
import {
  FiMail,
  FiCopy,
  FiCheck,
  FiSend,
  FiAlertCircle,
  FiRefreshCw,
} from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { MagneticButton } from '@/components/MagneticButton';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import { NextStopCard } from '@/components/NextStopCard';
import { SunEmblem } from '@/components/GalaxyEmblems';
import {
  getContactApiBase,
  postContactMessage,
  validateContactForm,
  type ContactFieldErrors,
  type ContactPayload,
} from '@/lib/contact';

type ContactFormState = Required<ContactPayload>;

type SubmitStatus = 'idle' | 'submitting' | 'folding' | 'sent' | 'error';

interface SocialCard {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: IconType;
  badge: string;
  border: string;
}

function PaperPlaneSequence({ onReset }: { onReset: () => void }) {
  const reduced = useReducedMotion();

  return (
    <div className="sticker-shadow relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-mint/40 bg-gradient-to-br from-mint/12 via-white to-sky/12 p-8 text-center dark:via-obsidian-elevated">
      <motion.div
        aria-hidden="true"
        initial={reduced ? { opacity: 0 } : { scale: 1.5, rotate: -10, x: 0, y: 40, opacity: 1 }}
        animate={
          reduced
            ? { opacity: 0 }
            : {
                scale: [1.4, 0.9, 0.75],
                rotate: [-8, 12, 24],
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
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-mono text-xs font-medium text-ink hover:border-coral dark:border-white/15 dark:bg-obsidian dark:text-chalk"
        >
          <FiRefreshCw className="h-3.5 w-3.5" />
          Send another message
        </button>
      </motion.div>
    </div>
  );
}

export function ContactClient() {
  const reduced = useReducedMotion();
  const hasContactApi = getContactApiBase().length > 0;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<ContactFormState>({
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

  const socialCards: SocialCard[] = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/parichay-gupta',
      href: PROFILE.links.linkedin,
      icon: FaLinkedinIn,
      badge: 'from-sky-400 to-blue-600',
      border: 'border-sky/35 hover:border-sky',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@parichaygupta',
      href: PROFILE.links.github,
      icon: FaGithub,
      badge: 'from-accent to-purple-600',
      border: 'border-accent/35 hover:border-accent',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@parichay.gupta',
      href: PROFILE.links.instagram,
      icon: FaInstagram,
      badge: 'from-coral via-berry to-sunny',
      border: 'border-berry/35 hover:border-berry',
    },
  ];

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <header>
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
            Contact
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-black/70 dark:text-white/75">
            Reach out on LinkedIn, GitHub, Instagram, or send a direct message below.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="sticker-shadow rounded-3xl border border-mint/40 bg-white p-5 dark:bg-obsidian-elevated">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-mint to-sky text-white shadow-xs">
                    <FiMail className="h-5 w-5" />
                    <SunEmblem className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5" />
                  </span>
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-paper px-3 py-1.5 font-mono text-xs text-black/75 hover:border-mint dark:border-white/12 dark:bg-obsidian dark:text-white/75"
                >
                  {copiedEmail ? (
                    <FiCheck className="h-3.5 w-3.5 text-mint" />
                  ) : (
                    <FiCopy className="h-3.5 w-3.5" />
                  )}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {socialCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`sticker-shadow group flex items-center gap-3 rounded-3xl border bg-white p-4 transition-all hover:-translate-y-0.5 dark:bg-obsidian-elevated ${card.border}`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${card.badge} text-white shadow-xs`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-ink dark:text-chalk">{card.label}</div>
                      <div className="truncate font-mono text-xs text-black/60 dark:text-white/60">
                        {card.handle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            {!hasContactApi ? (
              <div className="sticker-shadow overflow-hidden rounded-3xl border border-black/12 bg-white dark:border-white/15 dark:bg-obsidian-elevated">
                <div className="h-2 w-full bg-gradient-to-r from-coral via-sunny via-mint to-accent" />
                <div className="p-6 sm:p-8">
                  <h2 className="font-serif text-3xl text-ink dark:text-chalk">Send a Message</h2>
                  <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-black/70 sm:text-base dark:text-white/75">
                    Write to me directly by email and I&apos;ll respond as soon as I can.
                  </p>
                  <div className="mt-6">
                    <MagneticButton
                      as="a"
                      href={`mailto:${PROFILE.links.email}?subject=Hello%20Parichay`}
                      className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-4 py-3 text-center text-xs font-semibold text-white shadow-md hover:opacity-95 sm:px-6 sm:text-sm"
                    >
                      <FiMail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-words">Email {PROFILE.links.email}</span>
                    </MagneticButton>
                  </div>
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
                    className="sticker-shadow overflow-hidden rounded-3xl border border-black/12 bg-white dark:border-white/15 dark:bg-obsidian-elevated"
                  >
                    <div className="h-2 w-full bg-gradient-to-r from-coral via-sunny via-mint to-accent" />
                    <div className="p-6 sm:p-8">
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

                      <div className="mt-5 space-y-4">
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
                            className="mt-1.5 w-full rounded-2xl border border-black/12 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/12 dark:bg-obsidian dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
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
                            className="mt-1.5 w-full rounded-2xl border border-black/12 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/12 dark:bg-obsidian dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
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
                            rows={5}
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Tell me about your team, role, or engineering challenge..."
                            className="mt-1.5 w-full rounded-2xl border border-black/12 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-black/35 focus:border-coral focus:outline-none dark:border-white/12 dark:bg-obsidian dark:text-chalk dark:placeholder:text-white/35 dark:focus:border-sky"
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
                          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-coral/35 bg-coral/10 p-3.5 text-xs text-coral"
                        >
                          <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      <div className="mt-6">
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
