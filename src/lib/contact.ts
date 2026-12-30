export function getContactApiBase(): string {
  return (process.env.VITE_API_URL || process.env.NEXT_PUBLIC_API_URL || '')
    .trim()
    .replace(/\/$/, '');
}

export const API_BASE = getContactApiBase();

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm({
  name,
  email,
  message,
}: Pick<ContactPayload, 'name' | 'email' | 'message'>): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!message.trim() || message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export async function postContactMessage(payload: ContactPayload): Promise<void> {
  const base = getContactApiBase();
  if (!base) {
    throw new Error('Contact form API is not configured.');
  }

  const res = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
      website: payload.website ?? '',
    }),
  });

  if (!res.ok) {
    let serverMsg = `Request failed with status ${res.status}.`;
    try {
      const body = (await res.json()) as { message?: string };
      if (body?.message) serverMsg = body.message;
    } catch {
      // ignore non-json error body
    }
    throw new Error(serverMsg);
  }
}
