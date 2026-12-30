'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { QUOTES } from '@/data/quotes';

const LAST_QUOTE_KEY = 'pg_last_quote_idx';

const QUOTE_STARS = [
  { x: '10%', y: '26%', size: 2, delay: '0.2s' },
  { x: '22%', y: '74%', size: 2.5, delay: '1.4s' },
  { x: '34%', y: '18%', size: 2, delay: '0.7s' },
  { x: '50%', y: '20%', size: 2.5, delay: '0.4s' },
  { x: '66%', y: '78%', size: 2, delay: '1.1s' },
  { x: '78%', y: '22%', size: 2.5, delay: '1.8s' },
  { x: '90%', y: '66%', size: 2, delay: '0.5s' },
] as const;

/**
 * Boxless drifting cosmic quote at the bottom of Home Story Mode.
 * Picks a non-repeating quote across page loads via localStorage.
 */
export function QuoteSection({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  const [quote, setQuote] = useState<string | null>(null);

  useEffect(() => {
    const count = QUOTES.length;
    if (count === 0) return;

    let prevIdx = -1;
    try {
      const raw = window.localStorage.getItem(LAST_QUOTE_KEY);
      if (raw !== null) {
        const parsed = Number.parseInt(raw, 10);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed < count) {
          prevIdx = parsed;
        }
      }
    } catch {
      // ignore storage errors
    }

    let nextIdx = Math.floor(Math.random() * count);
    if (count > 1 && nextIdx === prevIdx) {
      const offset = 1 + Math.floor(Math.random() * (count - 1));
      nextIdx = (prevIdx + offset) % count;
    }

    try {
      window.localStorage.setItem(LAST_QUOTE_KEY, String(nextIdx));
    } catch {
      // ignore storage errors
    }

    setQuote(QUOTES[nextIdx]);
  }, []);

  return (
    <section
      aria-label="Cosmic reflection quote"
      className={`mx-auto max-w-[1100px] px-4 py-12 text-center sm:px-6 sm:py-16 ${className}`}
    >
      <div className="space-text-scrim relative mx-auto max-w-2xl px-6 py-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {QUOTE_STARS.map((st, idx) => (
            <span
              key={idx}
              style={{
                left: st.x,
                top: st.y,
                width: `${st.size}px`,
                height: `${st.size}px`,
                animationDelay: st.delay,
              }}
              className={`absolute rounded-full bg-indigo-500/45 dark:bg-white/80 ${
                reduced ? '' : 'kpi-twinkle'
              }`}
            />
          ))}

          {!reduced && (
            <span className="quote-shooting-star absolute top-3 right-8 h-[2px] w-16 rounded-full bg-gradient-to-r from-indigo-500 via-pink-400 to-transparent opacity-0 dark:from-white dark:via-sky-300" />
          )}
        </div>

        <p
          data-testid="home-cosmic-quote"
          className={`relative z-10 mx-auto max-w-[54ch] font-quote text-2xl font-medium italic leading-relaxed text-ink transition-opacity duration-700 sm:text-3xl dark:text-slate-100 ${
            quote ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {quote ? `“${quote}”` : '\u00A0'}
        </p>
      </div>
    </section>
  );
}
