'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { QUOTES } from '@/data/quotes';

const LAST_QUOTE_KEY = 'pg_last_quote_idx';

const QUOTE_STARS = [
  { x: '7%', y: '24%', size: 2, delay: '0.2s' },
  { x: '16%', y: '72%', size: 2.5, delay: '1.4s' },
  { x: '27%', y: '18%', size: 2, delay: '0.7s' },
  { x: '38%', y: '80%', size: 2, delay: '2.1s' },
  { x: '49%', y: '22%', size: 2.5, delay: '0.4s' },
  { x: '61%', y: '76%', size: 2, delay: '1.1s' },
  { x: '73%', y: '19%', size: 2.5, delay: '1.8s' },
  { x: '84%', y: '68%', size: 2, delay: '0.5s' },
  { x: '92%', y: '28%', size: 2, delay: '1.5s' },
] as const;

/**
 * Picks a random quote index guaranteed not to repeat the previous visit's quote,
 * renders over a compact adaptive space starfield with an occasional shooting star.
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
      className={`mx-auto max-w-[1100px] px-4 pb-16 pt-2 sm:px-6 ${className}`}
    >
      <div className="rounded-3xl bg-gradient-to-r from-indigo-500/45 via-fuchsia-500/40 to-cyan-400/45 p-[1.5px] shadow-md">
        <div className="relative overflow-hidden rounded-[22.5px] bg-gradient-to-r from-indigo-50/95 via-white to-sky-50/95 px-6 py-8 text-center sm:px-10 sm:py-10 dark:from-[#0c0a24] dark:via-[#151238] dark:to-[#0a1329]">
          {/* Soft radial nebula accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              background:
                'radial-gradient(circle at 18% 30%, rgba(91, 75, 255, 0.14), transparent 55%), radial-gradient(circle at 82% 70%, rgba(56, 189, 248, 0.16), transparent 55%)',
            }}
          />

          {/* Small twinkling starfield behind the quote */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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
                className={`absolute rounded-full bg-indigo-500/50 dark:bg-white/85 ${
                  reduced ? '' : 'kpi-twinkle'
                }`}
              />
            ))}

            {/* Occasional diagonal shooting star */}
            {!reduced && (
              <span className="quote-shooting-star absolute top-4 right-10 h-[2px] w-16 rounded-full bg-gradient-to-r from-indigo-500 via-pink-400 to-transparent opacity-0 dark:from-white dark:via-sky-300" />
            )}
          </div>

          <p
            data-testid="home-cosmic-quote"
            className={`relative z-10 mx-auto max-w-2xl font-quote text-lg leading-relaxed tracking-wide text-ink transition-opacity duration-700 sm:text-xl dark:text-slate-100 ${
              quote ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {quote ? `“${quote}”` : '\u00A0'}
          </p>
        </div>
      </div>
    </section>
  );
}
