'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  FiSun,
  FiMoon,
  FiCommand,
  FiMenu,
  FiX,
  FiBriefcase,
} from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';

const HOME_HINTS_SESSION_KEY = 'pg_home_button_hints_seen';
const HOME_HINTS_DURATION_MS = 11500;

const NAV_ITEMS = [
  { to: '/', label: 'Home', pill: 'from-coral/20 to-sunny/25 text-ink dark:text-chalk' },
  { to: '/explore', label: 'Galaxy Wall', pill: 'from-sunny/25 via-coral/20 to-berry/25 text-ink dark:text-chalk' },
  { to: '/skills', label: 'Skills', pill: 'from-accent/20 to-sky/25 text-ink dark:text-chalk' },
  { to: '/experience', label: 'Experience', pill: 'from-mint/20 to-sky/25 text-ink dark:text-chalk' },
  { to: '/projects', label: 'Projects', pill: 'from-berry/20 to-coral/25 text-ink dark:text-chalk' },
  { to: '/about', label: 'About', pill: 'from-sunny/25 to-mint/25 text-ink dark:text-chalk' },
  { to: '/contact', label: 'Contact', pill: 'from-sky/25 to-accent/25 text-ink dark:text-chalk' },
] as const;

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onSwitchToMinimal?: () => void;
  homeHintsReady?: boolean;
}

export function Navbar({
  onOpenCommandPalette,
  onSwitchToMinimal,
  homeHintsReady = true,
}: NavbarProps) {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme, recruiterMode, toggleRecruiterMode, setRecruiterMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [minimalHintOpen, setMinimalHintOpen] = useState(false);
  const [themeHintOpen, setThemeHintOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname !== '/' || !homeHintsReady) {
      setMinimalHintOpen(false);
      setThemeHintOpen(false);
      return;
    }

    try {
      if (window.sessionStorage.getItem(HOME_HINTS_SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    setMinimalHintOpen(true);
    setThemeHintOpen(true);

    const timer = window.setTimeout(() => {
      setMinimalHintOpen(false);
      setThemeHintOpen(false);
      try {
        window.sessionStorage.setItem(HOME_HINTS_SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }, HOME_HINTS_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pathname, homeHintsReady]);

  const dismissHints = () => {
    setMinimalHintOpen(false);
    setThemeHintOpen(false);
    try {
      window.sessionStorage.setItem(HOME_HINTS_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header className="liquid-glass-header sticky top-0 z-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-coral/40 via-sky/45 to-berry/40"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setRecruiterMode(false);
            }}
            className="group relative inline-flex items-center px-1.5 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {/* Orbital ring swoop, tiny planetoid & twinkling star sparkles around wordmark */}
            <svg
              viewBox="0 0 184 42"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] opacity-85 transition-transform duration-300 group-hover:scale-105"
            >
              <defs>
                <linearGradient id="nav-wordmark-orbit" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#ff6b4a" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#5b4bff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.75" />
                </linearGradient>
              </defs>
              {/* Angled galaxy orbit trace */}
              <ellipse
                cx="92"
                cy="21"
                rx="86"
                ry="12"
                transform="rotate(-4.5 92 21)"
                stroke="url(#nav-wordmark-orbit)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              {/* Orbiting mini exoplanet at top-right */}
              <circle cx="169" cy="11" r="2.8" fill="#38bdf8" />
              <ellipse
                cx="169"
                cy="11"
                rx="5.5"
                ry="1.8"
                transform="rotate(-24 169 11)"
                stroke="#fbbf24"
                strokeWidth="1"
              />
              {/* Tiny golden crescent dot bottom-left */}
              <circle cx="12" cy="29" r="2" fill="#ff6b4a" fillOpacity="0.85" />
            </svg>

            {/* 4-point pulsar star accents */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -top-0.5 left-0 text-[10px] leading-none text-amber-500 dark:text-sunny ${
                reduced ? '' : 'kpi-twinkle'
              }`}
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-0.5 -bottom-0.5 text-[9px] leading-none text-sky-500 dark:text-sky ${
                reduced ? '' : 'kpi-twinkle'
              }`}
              style={{ animationDelay: '1.1s' }}
            >
              ✦
            </span>

            <span className="relative z-10 bg-gradient-to-r from-[#ff5e3a] via-[#5b4bff] to-[#0ea5e9] bg-clip-text font-script text-[22px] font-bold tracking-tight whitespace-nowrap text-transparent sm:text-[26px] dark:from-[#fbbf24] dark:via-[#ec4899] dark:to-[#38bdf8]">
              {PROFILE.name}
            </span>
          </Link>

          {onSwitchToMinimal && (
            <div className="relative inline-flex shrink-0 items-center">
              <button
                type="button"
                onClick={() => {
                  dismissHints();
                  onSwitchToMinimal();
                }}
                title="Switch to minimal version"
                aria-label="Switch to minimal version"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border bg-white/75 text-black/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all hover:border-black/25 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-white/10 dark:text-white/65 dark:hover:border-white/35 dark:hover:text-chalk ${
                  minimalHintOpen
                    ? 'border-sky/80 ring-2 ring-sky/60 shadow-[0_0_14px_rgba(56,189,248,0.45)] dark:border-sunny/80 dark:ring-sunny/55'
                    : 'border-white/60 dark:border-white/20'
                }`}
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
                  <line x1="5" y1="6" x2="11" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  <line x1="5" y1="9.5" x2="9" y2="9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>

              <AnimatePresence>
                {minimalHintOpen && (
                  <motion.div
                    role="status"
                    aria-label="Minimal mode button hint"
                    initial={reduced ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-[calc(100%+12px)] left-1/2 z-50 w-[166px] -translate-x-[76%] sm:w-[228px] sm:-translate-x-1/2"
                  >
                    <div className="relative rounded-2xl bg-gradient-to-br from-sky/75 via-accent/65 to-berry/65 p-[1.5px] shadow-[0_14px_30px_-8px_rgba(15,14,23,0.45)]">
                      {/* Upward pointer arrow aiming straight at Minimal button */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-[5.5px] left-[76%] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-t border-l border-sky/80 bg-white dark:border-accent-bright/80 dark:bg-[#13102b] sm:left-1/2"
                      />
                      <div className="relative overflow-hidden rounded-[14.5px] bg-white px-3 py-2.5 text-ink dark:bg-[#13102b] dark:text-chalk">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent dark:text-sky">
                            Minimal Mode
                          </span>
                          <button
                            type="button"
                            onClick={dismissHints}
                            aria-label="Dismiss minimal mode tip"
                            className="-mr-1 -mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-black/45 hover:text-coral dark:text-white/50 dark:hover:text-sunny"
                          >
                            <FiX className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-black/75 dark:text-slate-200/90">
                          Click here anytime to switch to the clean Minimal portfolio.
                        </p>
                        {!reduced && (
                          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                            <div className="hint-timer-bar h-full w-full bg-gradient-to-r from-sky via-accent to-berry" />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                onClick={() => setRecruiterMode(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'text-ink dark:text-chalk'
                    : 'text-black/60 hover:text-ink dark:text-white/65 dark:hover:text-chalk'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 560, damping: 36 }
                    }
                    className={`absolute inset-0 -z-10 rounded-full border border-white/60 bg-gradient-to-r ${item.pill} shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-white/20 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]`}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleRecruiterMode}
            aria-pressed={recruiterMode}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              recruiterMode
                ? 'border-transparent bg-gradient-to-r from-coral via-berry to-accent text-white shadow-sm'
                : 'border-white/60 bg-white/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] hover:border-coral/60 dark:border-white/20 dark:bg-white/10 dark:text-chalk'
            }`}
          >
            <FiBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Recruiter Mode</span>
            <span className="sm:hidden">Recruiter</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-full border border-white/60 bg-white/75 px-2.5 py-1.5 font-mono text-xs text-black/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-colors hover:border-sky hover:text-ink sm:inline-flex dark:border-white/20 dark:bg-white/10 dark:text-white/75 dark:hover:text-chalk"
          >
            <FiCommand className="h-3.5 w-3.5 text-accent dark:text-sky" aria-hidden="true" />
            <span>K</span>
          </button>

          <div className="relative inline-flex shrink-0 items-center">
            <button
              type="button"
              onClick={(e) => {
                dismissHints();
                toggleTheme(e);
              }}
              aria-label={mounted && theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border bg-white/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-all hover:border-sunny dark:bg-white/10 dark:text-chalk ${
                themeHintOpen
                  ? 'border-coral/80 ring-2 ring-coral/55 shadow-[0_0_16px_rgba(251,191,36,0.45)] dark:border-sunny/80 dark:ring-sunny/60'
                  : 'border-white/60 dark:border-white/20'
              }`}
            >
              {mounted && theme === 'light' ? (
                <FiMoon className="h-4 w-4 text-accent" aria-hidden="true" />
              ) : (
                <FiSun className="h-4 w-4 text-sunny" aria-hidden="true" />
              )}
            </button>

            <AnimatePresence>
              {themeHintOpen && (
                <motion.div
                  role="status"
                  aria-label="Universe theme toggle hint"
                  initial={reduced ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
                  transition={{ duration: 0.22, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-[calc(100%+12px)] right-[-44px] z-50 w-[168px] sm:right-0 sm:w-[244px]"
                >
                  <div className="relative rounded-2xl bg-gradient-to-br from-sunny/80 via-coral/70 to-accent/70 p-[1.5px] shadow-[0_14px_30px_-8px_rgba(15,14,23,0.45)]">
                    {/* Upward pointer arrow aiming straight at Dark/Light theme button */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-[5.5px] right-[56px] h-2.5 w-2.5 rotate-45 border-t border-l border-coral/75 bg-white dark:border-sunny/75 dark:bg-[#13102b] sm:right-[12px]"
                    />
                    <div className="relative overflow-hidden rounded-[14.5px] bg-white px-3 py-2.5 text-ink dark:bg-[#13102b] dark:text-chalk">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-coral dark:text-sunny">
                          Universe Theme
                        </span>
                        <button
                          type="button"
                          onClick={dismissHints}
                          aria-label="Dismiss universe theme tip"
                          className="-mr-1 -mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-black/45 hover:text-coral dark:text-white/50 dark:hover:text-sunny"
                        >
                          <FiX className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-black/75 dark:text-slate-200/90">
                        Switch Dark Space or Light Nebula anytime to match the universe mood.
                      </p>
                      {!reduced && (
                        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                          <div className="hint-timer-bar h-full w-full bg-gradient-to-r from-sunny via-coral to-accent" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] md:hidden dark:border-white/20 dark:bg-white/10 dark:text-chalk"
          >
            {mobileOpen ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/40 bg-white/65 px-4 pb-4 pt-2 backdrop-blur-xl backdrop-saturate-150 md:hidden dark:border-white/15 dark:bg-obsidian/65"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = item.to === '/' ? pathname === '/' : pathname?.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    onClick={() => {
                      setMobileOpen(false);
                      setRecruiterMode(false);
                    }}
                    className={`rounded-xl px-3 py-2 font-mono text-xs font-medium transition-colors ${
                      isActive
                        ? `bg-gradient-to-r ${item.pill}`
                        : 'text-black/75 hover:bg-black/5 dark:text-white/75 dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 py-2 font-mono text-xs text-black/70 dark:border-white/10 dark:text-white/70"
            >
              <FiCommand className="h-3.5 w-3.5" />
              Command Palette (Ctrl/Cmd + K)
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
