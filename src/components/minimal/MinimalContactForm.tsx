'use client';

import { useState, type FormEvent } from 'react';
import { PROFILE } from '@/data/profile';
import {
  postContactMessage,
  validateContactForm,
  type ContactFieldErrors,
} from '@/lib/contact';

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error';

interface MinimalContactFormProps {
  idPrefix: string;
  rows?: number;
}

export function MinimalContactForm({ idPrefix, rows = 3 }: MinimalContactFormProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContactForm(form);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await postContactMessage(form);
      setStatus('sent');
      setForm({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach contact service. Please email directly instead.'
      );
    }
  };

  if (status === 'sent') {
    return (
      <div className="border border-[var(--q-ink)] bg-[var(--q-bg)] p-4 text-sm">
        <p className="font-medium text-[var(--q-ink)]">Message sent.</p>
        <p className="mt-1 text-[var(--q-muted)]">
          Delivered to {PROFILE.links.email}. Thank you for reaching out.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="minimal-link-step mt-3 font-mono text-xs text-[var(--q-blue)]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--q-muted)]"
          >
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="mt-1.5 w-full border border-[var(--q-line)] bg-[var(--q-bg)]/60 px-3 py-2 text-sm text-[var(--q-ink)] placeholder:text-[var(--q-muted)]/60 focus:border-[var(--q-blue)] focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 font-mono text-xs text-[var(--q-terra)]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--q-muted)]"
          >
            Email
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="mt-1.5 w-full border border-[var(--q-line)] bg-[var(--q-bg)]/60 px-3 py-2 text-sm text-[var(--q-ink)] placeholder:text-[var(--q-muted)]/60 focus:border-[var(--q-blue)] focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 font-mono text-xs text-[var(--q-terra)]">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block font-mono text-[11px] uppercase tracking-wider text-[var(--q-muted)]"
        >
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={rows}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Write a brief note..."
          className="mt-1.5 w-full border border-[var(--q-line)] bg-[var(--q-bg)]/60 px-3 py-2 text-sm text-[var(--q-ink)] placeholder:text-[var(--q-muted)]/60 focus:border-[var(--q-blue)] focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 font-mono text-xs text-[var(--q-terra)]">{fieldErrors.message}</p>
        )}
      </div>

      {status === 'error' && (
        <p className="font-mono text-xs text-[var(--q-terra)]" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="minimal-tag-pill px-4 py-2 font-mono text-xs font-medium disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}
