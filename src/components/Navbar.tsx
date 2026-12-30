'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  FiSun,
  FiMoon,
  FiCommand,
  FiX,
  FiBriefcase,
} from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import {
  DockRocket,
  FLIGHT_STOPS,
  FlightPlanet,
} from '@/lib/flightPath';

const HOME_HINTS_SESSION_KEY = 'pg_home_button_hints_seen';
const HOME_HINTS_DURATION_MS = 11500;

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onSwitchToMinimal?: () => void;
  homeHintsReady?: boolean;
}

/**
 * Flight Path Navigation Chrome:
 * - Minimal Top Corners: name + Minimal switch icon (left); Recruiter mode, Command Palette, Theme toggle (right).
 * - Orbit Dock: floating bottom bar on desktop & mobile (fits >=360px) with 6 ringed planets,
 *   always-visible canonical labels, and a small rocket flying to the clicked planet (<400ms).
 */
export function Navbar({
  onOpenCommandPalette,
  onSwitchToMinimal,
  homeHintsReady = true,
}: NavbarProps) {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme, recruiterMode, toggleRecruiterMode, setRecruiterMode } = useTheme();
  const [minimalHintOpen, setMinimalHintOpen] = useState(false);
  const [themeHintOpen, setThemeHintOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<string | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    setPendingTarget(null);
  }, [pathname]);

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

  const effectivePath = pendingTarget ?? pathname ?? '/';

  return (
    <>
      {/* Minimal Open-Sky Top Bar: Name + Minimal Icon (Left); Recruiter + Palette + Theme (Right) */}
      <header className="pointer-events-none sticky top-2.5 z-40 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-2.5 sm:top-4 sm:px-6">
        {/* Top-Left: Name + Minimal Icon */}
        <div className="pointer-events-auto relative rounded-full bg-gradient-to-r from-coral/40 via-accent/35 to-sky/40 p-[1px] shadow-[0_8px_24px_-10px_rgba(91,75,255,0.22)] dark:from-sunny/35 dark:via-berry/35 dark:to-sky/40 dark:shadow-[0_10px_28px_-10px_rgba(0,0,0,0.75)]">
          <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 sm:gap-2 sm:px-3 dark:bg-[#0c0a1d]/90">
            <Link
              href="/"
              onClick={() => setRecruiterMode(false)}
              className="group relative inline-flex items-center px-2 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {/* Orbital ring swoop, tiny planetoid & twinkling star sparkles around wordmark */}
              <svg
                viewBox="0 0 184 42"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-1 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+8px)] opacity-85 transition-transform duration-300 group-hover:scale-105"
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

              <span className="hero-glyph-fill relative z-10 font-script text-[19px] leading-none font-bold tracking-tight whitespace-nowrap sm:text-[24px]">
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
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full border bg-white/95 text-black/65 transition-all hover:border-sky hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-7 sm:w-7 dark:bg-white/10 dark:text-white/70 dark:hover:border-sky dark:hover:text-chalk ${
                    minimalHintOpen
                      ? 'border-sky/85 ring-2 ring-sky/60 shadow-[0_0_14px_rgba(56,189,248,0.45)] dark:border-sunny/80 dark:ring-sunny/55'
                      : 'border-black/12 dark:border-white/18'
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
                      className="absolute top-[calc(100%+12px)] left-1/2 z-50 w-[162px] -translate-x-[76%] sm:w-[228px] sm:-translate-x-1/2"
                    >
                      <div className="relative rounded-2xl bg-gradient-to-br from-sky/75 via-accent/65 to-berry/65 p-[1.5px] shadow-[0_14px_30px_-8px_rgba(15,14,23,0.45)]">
                        <span
                          aria-hidden="true"
                          className="absolute -top-[5.5px] left-[76%] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-t border-l border-sky/80 bg-white sm:left-1/2 dark:border-accent-bright/80 dark:bg-[#13102b]"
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
                              className="-mr-1 -mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-black/45 hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-white/50 dark:hover:text-sunny"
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
        </div>

        {/* Top-Right: Recruiter Mode, Command Palette, Theme Toggle */}
        <div className="pointer-events-auto relative rounded-full bg-gradient-to-r from-accent/35 via-berry/35 to-sunny/40 p-[1px] shadow-[0_8px_24px_-10px_rgba(91,75,255,0.22)] dark:from-sky/35 dark:via-accent/35 dark:to-sunny/40 dark:shadow-[0_10px_28px_-10px_rgba(0,0,0,0.75)]">
          <div className="flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-1.5 sm:gap-1.5 sm:px-2 dark:bg-[#0c0a1d]/90">
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-pressed={recruiterMode}
              className={`inline-flex h-6 items-center gap-1 rounded-full border px-2 font-mono text-[10.5px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-7 sm:gap-1.5 sm:px-3 sm:text-[11px] ${
                recruiterMode
                  ? 'border-transparent bg-gradient-to-r from-coral via-berry to-accent text-white shadow-sm'
                  : 'border-black/10 bg-white/95 text-ink hover:border-coral/60 dark:border-white/15 dark:bg-white/10 dark:text-chalk'
              }`}
            >
              <FiBriefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Recruiter Mode</span>
              <span className="sm:hidden">Recruiter</span>
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              title="Command Palette (Ctrl/Cmd+K)"
              className="inline-flex h-6 items-center gap-1 rounded-full border border-black/10 bg-white/95 px-2 font-mono text-[10.5px] text-black/75 transition-colors hover:border-sky hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-7 sm:px-2.5 sm:text-[11px] dark:border-white/15 dark:bg-white/10 dark:text-white/75 dark:hover:text-chalk"
            >
              <FiCommand className="h-3 w-3 text-accent dark:text-sky" aria-hidden="true" />
              <span className="hidden sm:inline">K</span>
            </button>

            <div className="relative inline-flex shrink-0 items-center">
              <button
                type="button"
                onClick={(e) => {
                  dismissHints();
                  toggleTheme(e);
                }}
                aria-label={mounted && theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border bg-white/95 text-ink transition-all hover:border-sunny focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-7 sm:w-7 dark:bg-white/10 dark:text-chalk ${
                  themeHintOpen
                    ? 'border-coral/85 ring-2 ring-coral/55 shadow-[0_0_16px_rgba(251,191,36,0.45)] dark:border-sunny/85 dark:ring-sunny/60'
                    : 'border-black/10 dark:border-white/15'
                }`}
              >
                {mounted && theme === 'light' ? (
                  <FiMoon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                ) : (
                  <FiSun className="h-3.5 w-3.5 text-sunny" aria-hidden="true" />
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
                    className="absolute top-[calc(100%+12px)] right-[-6px] z-50 w-[162px] sm:right-0 sm:w-[244px]"
                  >
                    <div className="relative rounded-2xl bg-gradient-to-br from-sunny/80 via-coral/70 to-accent/70 p-[1.5px] shadow-[0_14px_30px_-8px_rgba(15,14,23,0.45)]">
                      <span
                        aria-hidden="true"
                        className="absolute -top-[5.5px] right-[13px] h-2.5 w-2.5 rotate-45 border-t border-l border-coral/75 bg-white sm:right-[9px] dark:border-sunny/75 dark:bg-[#13102b]"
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
                            className="-mr-1 -mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-black/45 hover:text-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-white/50 dark:hover:text-sunny"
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
          </div>
        </div>
      </header>

      {/* Bottom Floating Orbit Dock: 6 Ringed Planets + Always-Visible Labels + Flying Rocket (<400ms) */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-2.5 left-1/2 z-40 w-[calc(100vw-12px)] max-w-[356px] -translate-x-1/2 sm:bottom-4 sm:w-auto sm:max-w-[calc(100vw-32px)]"
      >
        <div className="relative rounded-[24px] bg-gradient-to-r from-coral/55 via-accent/55 to-sky/55 p-[1.5px] shadow-[0_14px_38px_-10px_rgba(91,75,255,0.34)] dark:from-sunny/45 dark:via-berry/45 dark:to-sky/50 dark:shadow-[0_18px_42px_-10px_rgba(0,0,0,0.82)]">
          {/* Subtle Top Horizon Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/85 to-transparent dark:via-white/45"
          />

          <div className="grid grid-cols-6 items-stretch gap-0.5 rounded-[22.5px] bg-white/94 px-1.5 py-1.5 sm:flex sm:items-center sm:gap-1.5 sm:px-3 sm:py-2 dark:bg-[#0d0a1f]/94">
            {FLIGHT_STOPS.map((stop) => {
              const isCurrentRoute =
                stop.to === '/' ? pathname === '/' : Boolean(pathname?.startsWith(stop.to));
              const isRocketHere =
                stop.to === '/'
                  ? effectivePath === '/'
                  : effectivePath.startsWith(stop.to);

              return (
                <Link
                  key={stop.id}
                  href={stop.to}
                  onClick={() => {
                    setRecruiterMode(false);
                    setPendingTarget(stop.to);
                  }}
                  aria-current={isCurrentRoute ? 'page' : undefined}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl px-0.5 py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 sm:min-w-[74px] sm:px-2.5 sm:py-1.5 dark:focus-visible:ring-offset-[#0d0a1f] ${
                    isCurrentRoute
                      ? 'bg-black/[0.045] dark:bg-white/[0.08]'
                      : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  {/* Planet Icon + Flying Rocket Container */}
                  <span className="relative flex h-6 w-6 items-center justify-center sm:h-7 sm:w-7">
                    <FlightPlanet
                      stop={stop}
                      ringed={isCurrentRoute || isRocketHere}
                      className={`transition-transform duration-150 ${
                        isCurrentRoute || isRocketHere
                          ? 'h-6 w-6 scale-105 sm:h-7 sm:w-7'
                          : 'h-5 w-5 group-hover:scale-110 sm:h-6 sm:w-6'
                      }`}
                    />

                    {/* Small Rocket perched on current planet and flying smoothly (<400ms) on transition */}
                    {isRocketHere && (
                      <motion.span
                        layoutId="orbit-dock-rocket"
                        aria-hidden="true"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 460, damping: 32, mass: 0.7 }
                        }
                        className="pointer-events-none absolute -top-2.5 -right-2 z-20 flex h-4 w-4 items-center justify-center drop-shadow-[0_2px_4px_rgba(91,75,255,0.45)]"
                      >
                        <DockRocket className="h-3.5 w-3.5" />
                      </motion.span>
                    )}
                  </span>

                  {/* Always-Visible Canonical Single-Word Page Name */}
                  <span
                    className={`mt-0.5 max-w-full truncate font-sans text-[9.5px] leading-tight font-semibold tracking-tight sm:font-mono sm:text-[10.5px] ${
                      isCurrentRoute
                        ? stop.planet.textAccent
                        : 'text-black/65 group-hover:text-ink dark:text-white/70 dark:group-hover:text-chalk'
                    }`}
                  >
                    {stop.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
